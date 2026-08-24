import type { Maturity, Horizon, DashboardResponse, DashboardDomain } from "@bcm/shared";

export type { DashboardResponse } from "@bcm/shared";

export interface RatingRecord {
  domainId: string;
  capabilityId: string;
  maturity: Maturity | null;
  updatedBy: string | null;
  updatedAt: string | null;
}

export interface HorizonRecord {
  domainId: string;
  horizon: Horizon | null;
  updatedBy: string | null;
  updatedAt: string | null;
}

/**
 * Storage abstraction so route/business logic is decoupled from DynamoDB specifics.
 * Production uses DynamoRatingsStore; local dev defaults to InMemoryRatingsStore
 * (no Docker/DynamoDB Local dependency required to iterate on API logic — see README).
 *
 * Every user has their own full survey (keyed by userEmail); getDashboard() aggregates
 * responses across all users, grouped by domain, as counts per maturity/horizon value —
 * see plan decision "dashboard aggregates as distribution counts, not an average".
 */
export interface RatingsStore {
  getAssessment(userEmail: string): Promise<{ ratings: RatingRecord[]; horizons: HorizonRecord[] }>;
  putMaturity(
    userEmail: string,
    domainId: string,
    capabilityId: string,
    maturity: Maturity | null,
    updatedBy: string | null
  ): Promise<RatingRecord>;
  putHorizon(
    userEmail: string,
    domainId: string,
    horizon: Horizon | null,
    updatedBy: string | null
  ): Promise<HorizonRecord>;
  getDashboard(): Promise<DashboardResponse>;
}

export class InMemoryRatingsStore implements RatingsStore {
  // key: `${userEmail}#${domainId}#${capabilityId}`
  private ratings = new Map<string, RatingRecord>();
  // key: `${userEmail}#${domainId}`
  private horizons = new Map<string, HorizonRecord>();

  async getAssessment(userEmail: string) {
    const prefix = `${userEmail}#`;
    const ratings = Array.from(this.ratings.entries())
      .filter(([key]) => key.startsWith(prefix))
      .map(([, record]) => record);
    const horizons = Array.from(this.horizons.entries())
      .filter(([key]) => key.startsWith(prefix))
      .map(([, record]) => record);
    return { ratings, horizons };
  }

  async putMaturity(
    userEmail: string,
    domainId: string,
    capabilityId: string,
    maturity: Maturity | null,
    updatedBy: string | null
  ) {
    const record: RatingRecord = {
      domainId,
      capabilityId,
      maturity,
      updatedBy,
      updatedAt: new Date().toISOString(),
    };
    this.ratings.set(`${userEmail}#${domainId}#${capabilityId}`, record);
    return record;
  }

  async putHorizon(userEmail: string, domainId: string, horizon: Horizon | null, updatedBy: string | null) {
    const record: HorizonRecord = { domainId, horizon, updatedBy, updatedAt: new Date().toISOString() };
    this.horizons.set(`${userEmail}#${domainId}`, record);
    return record;
  }

  async getDashboard(): Promise<DashboardResponse> {
    const domains = new Map<string, DashboardDomain>();

    const getDomain = (domainId: string) => {
      let d = domains.get(domainId);
      if (!d) {
        d = { domainId, horizonCounts: {}, capabilities: {} };
        domains.set(domainId, d);
      }
      return d;
    };

    for (const record of this.horizons.values()) {
      if (!record.horizon) continue;
      const d = getDomain(record.domainId);
      d.horizonCounts[record.horizon] = (d.horizonCounts[record.horizon] ?? 0) + 1;
    }

    for (const record of this.ratings.values()) {
      if (!record.maturity) continue;
      const d = getDomain(record.domainId);
      d.capabilities[record.capabilityId] ??= {};
      d.capabilities[record.capabilityId][record.maturity] =
        (d.capabilities[record.capabilityId][record.maturity] ?? 0) + 1;
    }

    return { domains: Array.from(domains.values()) };
  }
}
