import { describe, it, expect, beforeEach } from "vitest";
import request from "supertest";
import { createApp } from "./app";
import { InMemoryRatingsStore } from "./store";

process.env.SKIP_AUTH = "true";

describe("api routes", () => {
  let app: ReturnType<typeof createApp>;

  beforeEach(() => {
    app = createApp(new InMemoryRatingsStore());
  });

  it("GET /assessment returns empty ratings/horizons initially", async () => {
    const res = await request(app).get("/assessment");
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ ratings: [], horizons: [] });
  });

  it("PATCH maturity on a known capability succeeds and round-trips", async () => {
    const patch = await request(app)
      .patch("/domains/retail/capabilities/customer-onboarding-and-kyc/maturity")
      .send({ maturity: "High" });
    expect(patch.status).toBe(200);
    expect(patch.body.maturity).toBe("High");
    expect(patch.body.updatedBy).toBe("dev@localhost");

    const get = await request(app).get("/assessment");
    expect(get.body.ratings).toHaveLength(1);
    expect(get.body.ratings[0]).toMatchObject({
      domainId: "retail",
      capabilityId: "customer-onboarding-and-kyc",
      maturity: "High",
    });
  });

  it("PATCH maturity on an unknown capability returns 400", async () => {
    const res = await request(app)
      .patch("/domains/retail/capabilities/does-not-exist/maturity")
      .send({ maturity: "High" });
    expect(res.status).toBe(400);
  });

  it("PATCH maturity with an invalid value returns 400", async () => {
    const res = await request(app)
      .patch("/domains/retail/capabilities/customer-onboarding-and-kyc/maturity")
      .send({ maturity: "Extreme" });
    expect(res.status).toBe(400);
  });

  it("PUT horizon on a known domain succeeds", async () => {
    const res = await request(app).put("/domains/retail/horizon").send({ horizon: "Near-term" });
    expect(res.status).toBe(200);
    expect(res.body.horizon).toBe("Near-term");
  });

  it("PUT horizon on an unknown domain returns 400", async () => {
    const res = await request(app).put("/domains/not-a-domain/horizon").send({ horizon: "Near-term" });
    expect(res.status).toBe(400);
  });

  it("clearing a maturity rating (null) is accepted", async () => {
    await request(app)
      .patch("/domains/retail/capabilities/customer-onboarding-and-kyc/maturity")
      .send({ maturity: "High" });
    const res = await request(app)
      .patch("/domains/retail/capabilities/customer-onboarding-and-kyc/maturity")
      .send({ maturity: null });
    expect(res.status).toBe(200);
    expect(res.body.maturity).toBeNull();
  });

  it("GET /dashboard aggregates ratings/horizons as per-value counts", async () => {
    await request(app)
      .patch("/domains/retail/capabilities/customer-onboarding-and-kyc/maturity")
      .send({ maturity: "High" });
    await request(app).put("/domains/retail/horizon").send({ horizon: "Near-term" });

    const res = await request(app).get("/dashboard");
    expect(res.status).toBe(200);
    const retail = res.body.domains.find((d: { domainId: string }) => d.domainId === "retail");
    expect(retail.horizonCounts).toEqual({ "Near-term": 1 });
    expect(retail.capabilities["customer-onboarding-and-kyc"]).toEqual({ High: 1 });
  });
});

describe("api auth", () => {
  it("rejects requests without Cognito claims when SKIP_AUTH is not set", async () => {
    process.env.SKIP_AUTH = "false";
    const app = createApp(new InMemoryRatingsStore());
    const res = await request(app).get("/assessment");
    expect(res.status).toBe(401);
    process.env.SKIP_AUTH = "true";
  });
});
