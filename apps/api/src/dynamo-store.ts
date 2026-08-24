import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, PutCommand } from "@aws-sdk/lib-dynamodb";
import type { Maturity, Horizon } from "@bcm/shared";
import type { RatingsStore, RatingRecord, HorizonRecord } from "./store";

const ASSESSMENT_ID = "default"; // single shared assessment — see plan decision 2 (no multi-tenant scope yet)

function pk(domainId: string) {
  return `ASSESSMENT#${ASSESSMENT_ID}#DOMAIN#${domainId}`;
}

/**
 * Single-table DynamoDB design (see infra/lib/api-stack.ts for table definition):
 *   PK = ASSESSMENT#default#DOMAIN#<domainId>, SK = CAPABILITY#<capabilityId>  -> maturity rating
 *   PK = ASSESSMENT#default#DOMAIN#<domainId>, SK = META                       -> domain horizon
 */
export class DynamoRatingsStore implements RatingsStore {
  private client: DynamoDBDocumentClient;
  private tableName: string;

  constructor(tableName: string, client = new DynamoDBClient({})) {
    this.tableName = tableName;
    this.client = DynamoDBDocumentClient.from(client);
  }

  async getAssessment() {
    // Domain-partitioned data means a full-table scan is required to assemble the whole
    // assessment payload. Table stays small (~12 partitions, ~115 items total) so this is
    // cheap; if it grows, switch to per-domain parallel Query calls instead of Scan.
    const { ScanCommand } = await import("@aws-sdk/lib-dynamodb");
    const result = await this.client.send(new ScanCommand({ TableName: this.tableName }));
    const ratings: RatingRecord[] = [];
    const horizons: HorizonRecord[] = [];
    for (const item of result.Items ?? []) {
      const domainId = String(item.PK).split("#DOMAIN#")[1];
      if (item.SK === "META") {
        horizons.push({
          domainId,
          horizon: item.horizon ?? null,
          updatedBy: item.updatedBy ?? null,
          updatedAt: item.updatedAt ?? null,
        });
      } else if (typeof item.SK === "string" && item.SK.startsWith("CAPABILITY#")) {
        ratings.push({
          domainId,
          capabilityId: item.SK.slice("CAPABILITY#".length),
          maturity: item.maturity ?? null,
          updatedBy: item.updatedBy ?? null,
          updatedAt: item.updatedAt ?? null,
        });
      }
    }
    return { ratings, horizons };
  }

  async putMaturity(domainId: string, capabilityId: string, maturity: Maturity | null, updatedBy: string | null) {
    const record: RatingRecord = { domainId, capabilityId, maturity, updatedBy, updatedAt: new Date().toISOString() };
    await this.client.send(
      new PutCommand({
        TableName: this.tableName,
        Item: { PK: pk(domainId), SK: `CAPABILITY#${capabilityId}`, ...record },
      })
    );
    return record;
  }

  async putHorizon(domainId: string, horizon: Horizon | null, updatedBy: string | null) {
    const record: HorizonRecord = { domainId, horizon, updatedBy, updatedAt: new Date().toISOString() };
    await this.client.send(
      new PutCommand({
        TableName: this.tableName,
        Item: { PK: pk(domainId), SK: "META", ...record },
      })
    );
    return record;
  }
}
