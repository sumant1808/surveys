import type { Maturity, Horizon } from "@bcm/shared";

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
 */
export interface RatingsStore {
  getAssessment(): Promise<{ ratings: RatingRecord[]; horizons: HorizonRecord[] }>;
  putMaturity(
    domainId: string,
    capabilityId: string,
    maturity: Maturity | null,
    updatedBy: string | null
  ): Promise<RatingRecord>;
  putHorizon(domainId: string, horizon: Horizon | null, updatedBy: string | null): Promise<HorizonRecord>;
}

export class InMemoryRatingsStore implements RatingsStore {
  private ratings = new Map<string, RatingRecord>(); // key: `${domainId}#${capabilityId}`
  private horizons = new Map<string, HorizonRecord>(); // key: domainId

  async getAssessment() {
    return {
      ratings: Array.from(this.ratings.values()),
      horizons: Array.from(this.horizons.values()),
    };
  }

  async putMaturity(domainId: string, capabilityId: string, maturity: Maturity | null, updatedBy: string | null) {
    const record: RatingRecord = {
      domainId,
      capabilityId,
      maturity,
      updatedBy,
      updatedAt: new Date().toISOString(),
    };
    this.ratings.set(`${domainId}#${capabilityId}`, record);
    return record;
  }

  async putHorizon(domainId: string, horizon: Horizon | null, updatedBy: string | null) {
    const record: HorizonRecord = { domainId, horizon, updatedBy, updatedAt: new Date().toISOString() };
    this.horizons.set(domainId, record);
    return record;
  }
}
