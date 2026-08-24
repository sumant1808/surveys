import { describe, it, expect } from "vitest";
import { InMemoryRatingsStore } from "./store";

describe("InMemoryRatingsStore", () => {
  it("keeps each user's ratings/horizons isolated", async () => {
    const store = new InMemoryRatingsStore();
    await store.putMaturity("alice@gft.com", "retail", "customer-onboarding-and-kyc", "High", "alice@gft.com");
    await store.putMaturity("bob@gft.com", "retail", "customer-onboarding-and-kyc", "Low", "bob@gft.com");

    const alice = await store.getAssessment("alice@gft.com");
    const bob = await store.getAssessment("bob@gft.com");

    expect(alice.ratings).toHaveLength(1);
    expect(alice.ratings[0].maturity).toBe("High");
    expect(bob.ratings).toHaveLength(1);
    expect(bob.ratings[0].maturity).toBe("Low");
  });

  it("repeated updates from the same user overwrite their own record, not create duplicates", async () => {
    const store = new InMemoryRatingsStore();
    await store.putMaturity("alice@gft.com", "retail", "customer-onboarding-and-kyc", "Low", "alice@gft.com");
    await store.putMaturity("alice@gft.com", "retail", "customer-onboarding-and-kyc", "High", "alice@gft.com");

    const alice = await store.getAssessment("alice@gft.com");
    expect(alice.ratings).toHaveLength(1);
    expect(alice.ratings[0].maturity).toBe("High");
  });

  it("getDashboard counts distinct users per maturity/horizon value across all users", async () => {
    const store = new InMemoryRatingsStore();
    await store.putMaturity("alice@gft.com", "retail", "customer-onboarding-and-kyc", "High", "alice@gft.com");
    await store.putMaturity("bob@gft.com", "retail", "customer-onboarding-and-kyc", "High", "bob@gft.com");
    await store.putMaturity("carol@gft.com", "retail", "customer-onboarding-and-kyc", "Low", "carol@gft.com");
    await store.putHorizon("alice@gft.com", "retail", "Near-term", "alice@gft.com");
    await store.putHorizon("bob@gft.com", "retail", "Near-term", "bob@gft.com");

    const dashboard = await store.getDashboard();
    const retail = dashboard.domains.find((d) => d.domainId === "retail");

    expect(retail?.capabilities["customer-onboarding-and-kyc"]).toEqual({ High: 2, Low: 1 });
    expect(retail?.horizonCounts).toEqual({ "Near-term": 2 });
  });
});
