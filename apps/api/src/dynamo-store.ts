import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, PutCommand, QueryCommand, ScanCommand } from "@aws-sdk/lib-dynamodb";
import type { Maturity, Horizon } from "@bcm/shared";
import type { RatingsStore, RatingRecord, HorizonRecord, DashboardResponse } from "./store";

function pk(userEmail: string) {
  return `USER#${userEmail}`;
}

/**
 * Single-table DynamoDB design (see infra/lib/api-stack.ts for table definition):
 *   PK = USER#<email>, SK = DOMAIN#<domainId>#CAPABILITY#<capabilityId> -> maturity rating
 *   PK = USER#<email>, SK = DOMAIN#<domainId>#META                     -> domain horizon
 * Each user has their own full survey (repeated edits just overwrite their own item) —
 * see plan decision "survey tracked per user, not a single shared assessment".
 */
export class DynamoRatingsStore implements RatingsStore {
  private client: DynamoDBDocumentClient;
  private tableName: string;

  constructor(tableName: string, client = new DynamoDBClient({})) {
    this.tableName = tableName;
    this.client = DynamoDBDocumentClient.from(client);
  }

  async getAssessment(userEmail: string) {
    const result = await this.client.send(
      new QueryCommand({
        TableName: this.tableName,
        KeyConditionExpression: "PK = :pk",
        ExpressionAttributeValues: { ":pk": pk(userEmail) },
      })
    );
    const ratings: RatingRecord[] = [];
    const horizons: HorizonRecord[] = [];
    for (const item of result.Items ?? []) {
      const domainId = String(item.SK).split("#")[1];
      if (String(item.SK).endsWith("#META")) {
        horizons.push({
          domainId,
          horizon: item.horizon ?? null,
          updatedBy: item.updatedBy ?? null,
          updatedAt: item.updatedAt ?? null,
        });
      } else {
        const capabilityId = String(item.SK).split("#CAPABILITY#")[1];
        ratings.push({
          domainId,
          capabilityId,
          maturity: item.maturity ?? null,
          updatedBy: item.updatedBy ?? null,
          updatedAt: item.updatedAt ?? null,
        });
      }
    }
    return { ratings, horizons };
  }

  async putMaturity(
    userEmail: string,
    domainId: string,
    capabilityId: string,
    maturity: Maturity | null,
    updatedBy: string | null
  ) {
    const record: RatingRecord = { domainId, capabilityId, maturity, updatedBy, updatedAt: new Date().toISOString() };
    await this.client.send(
      new PutCommand({
        TableName: this.tableName,
        Item: { PK: pk(userEmail), SK: `DOMAIN#${domainId}#CAPABILITY#${capabilityId}`, ...record },
      })
    );
    return record;
  }

  async putHorizon(userEmail: string, domainId: string, horizon: Horizon | null, updatedBy: string | null) {
    const record: HorizonRecord = { domainId, horizon, updatedBy, updatedAt: new Date().toISOString() };
    await this.client.send(
      new PutCommand({
        TableName: this.tableName,
        Item: { PK: pk(userEmail), SK: `DOMAIN#${domainId}#META`, ...record },
      })
    );
    return record;
  }

  async getDashboard(): Promise<DashboardResponse> {
    // Aggregate view across every user — table stays small (see original scan-size note),
    // so a full scan is cheap; switch to a GSI if it grows past a few hundred users.
    const result = await this.client.send(new ScanCommand({ TableName: this.tableName }));
    const domains = new Map<string, { domainId: string; horizonCounts: Record<string, number>; capabilities: Record<string, Record<string, number>> }>();

    const getDomain = (domainId: string) => {
      let d = domains.get(domainId);
      if (!d) {
        d = { domainId, horizonCounts: {}, capabilities: {} };
        domains.set(domainId, d);
      }
      return d;
    };

    for (const item of result.Items ?? []) {
      const sk = String(item.SK);
      const domainId = sk.split("#")[1];
      if (sk.endsWith("#META")) {
        if (!item.horizon) continue;
        const d = getDomain(domainId);
        d.horizonCounts[item.horizon] = (d.horizonCounts[item.horizon] ?? 0) + 1;
      } else if (sk.includes("#CAPABILITY#")) {
        if (!item.maturity) continue;
        const capabilityId = sk.split("#CAPABILITY#")[1];
        const d = getDomain(domainId);
        d.capabilities[capabilityId] ??= {};
        d.capabilities[capabilityId][item.maturity] = (d.capabilities[capabilityId][item.maturity] ?? 0) + 1;
      }
    }

    return { domains: Array.from(domains.values()) };
  }
}
