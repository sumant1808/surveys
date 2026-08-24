import type { Maturity, Horizon } from "@bcm/shared";

/** domainId -> capabilityId -> maturity (or null/unset) */
export type RatingsState = Record<string, Record<string, Maturity | null>>;

/** domainId -> horizon (or null/unset) */
export type HorizonsState = Record<string, Horizon | null>;
