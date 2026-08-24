import { describe, it, expect } from "vitest";
import { DOMAINS, CAPABILITIES } from "./seed";

describe("seed integrity", () => {
  it("has a capability array for every domain", () => {
    for (const d of DOMAINS) {
      expect(CAPABILITIES[d.id], `missing CAPABILITIES for domain ${d.id}`).toBeDefined();
      expect(CAPABILITIES[d.id].length).toBeGreaterThan(0);
    }
  });

  it("has unique capability ids within each domain", () => {
    for (const [domainId, caps] of Object.entries(CAPABILITIES)) {
      const ids = caps.map((c) => c.id);
      const uniq = new Set(ids);
      expect(uniq.size, `duplicate capability id in domain ${domainId}`).toBe(ids.length);
    }
  });

  it("has unique domain ids", () => {
    const ids = DOMAINS.map((d) => d.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("every CAPABILITIES key maps to a declared domain", () => {
    const domainIds = new Set(DOMAINS.map((d) => d.id));
    for (const key of Object.keys(CAPABILITIES)) {
      expect(domainIds.has(key), `CAPABILITIES key ${key} has no matching DOMAINS entry`).toBe(true);
    }
  });
});
