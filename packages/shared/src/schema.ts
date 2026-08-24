import { z } from "zod";
import { MATURITY_VALUES, HORIZON_VALUES } from "./seed";

export const maturitySchema = z.enum(MATURITY_VALUES).nullable();
export const horizonSchema = z.enum(HORIZON_VALUES).nullable();

export const patchMaturityBodySchema = z.object({
  maturity: maturitySchema,
});

export const putHorizonBodySchema = z.object({
  horizon: horizonSchema,
});

export const capabilityRatingSchema = z.object({
  domainId: z.string(),
  capabilityId: z.string(),
  maturity: maturitySchema,
  updatedBy: z.string().nullable(),
  updatedAt: z.string().nullable(),
});

export const domainHorizonSchema = z.object({
  domainId: z.string(),
  horizon: horizonSchema,
  updatedBy: z.string().nullable(),
  updatedAt: z.string().nullable(),
});

export const assessmentResponseSchema = z.object({
  ratings: z.array(capabilityRatingSchema),
  horizons: z.array(domainHorizonSchema),
});

export type PatchMaturityBody = z.infer<typeof patchMaturityBodySchema>;
export type PutHorizonBody = z.infer<typeof putHorizonBodySchema>;
export type CapabilityRating = z.infer<typeof capabilityRatingSchema>;
export type DomainHorizon = z.infer<typeof domainHorizonSchema>;
export type AssessmentResponse = z.infer<typeof assessmentResponseSchema>;

/** Aggregate dashboard view — per domain, counts of users per maturity/horizon value
 *  (distribution, not an average — see plan decision). Not request-validated, so plain
 *  interfaces rather than a zod schema; server only ever produces this shape. */
export interface DashboardDomain {
  domainId: string;
  horizonCounts: Record<string, number>;
  capabilities: Record<string, Record<string, number>>; // capabilityId -> maturity value -> count of users
}

export interface DashboardResponse {
  domains: DashboardDomain[];
}
