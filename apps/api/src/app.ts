import express from "express";
import cors from "cors";
import {
  isValidDomain,
  isValidCapability,
  patchMaturityBodySchema,
  putHorizonBodySchema,
  type AssessmentResponse,
} from "@bcm/shared";
import type { RatingsStore } from "./store";
import { authMiddleware, type AuthedRequest } from "./auth";

export function createApp(store: RatingsStore) {
  const app = express();
  app.use(cors());
  app.use(express.json());
  app.use(authMiddleware);

  app.get("/assessment", async (_req, res) => {
    const data = await store.getAssessment();
    const body: AssessmentResponse = data;
    res.json(body);
  });

  app.patch("/domains/:domainId/capabilities/:capabilityId/maturity", async (req: AuthedRequest, res) => {
    const { domainId, capabilityId } = req.params;
    if (!isValidCapability(domainId, capabilityId)) {
      return res.status(400).json({ error: `Unknown capability ${domainId}/${capabilityId}` });
    }
    const parsed = patchMaturityBodySchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: "Invalid body", details: parsed.error.flatten() });
    }
    const record = await store.putMaturity(domainId, capabilityId, parsed.data.maturity, req.user?.sub ?? null);
    res.json(record);
  });

  app.put("/domains/:domainId/horizon", async (req: AuthedRequest, res) => {
    const { domainId } = req.params;
    if (!isValidDomain(domainId)) {
      return res.status(400).json({ error: `Unknown domain ${domainId}` });
    }
    const parsed = putHorizonBodySchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: "Invalid body", details: parsed.error.flatten() });
    }
    const record = await store.putHorizon(domainId, parsed.data.horizon, req.user?.sub ?? null);
    res.json(record);
  });

  app.get("/health", (_req, res) => res.json({ ok: true }));

  return app;
}
