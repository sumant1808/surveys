import { DOMAINS } from "@bcm/shared";
import type { RatingsState } from "../types";

export function TopBar({
  ratings,
  email,
  onSignOut,
}: {
  ratings: RatingsState;
  email?: string | null;
  onSignOut?: () => void;
}) {
  const done = DOMAINS.length; // all 12 domains have hardcoded content in this build
  let ratingsSet = 0;
  for (const domainRatings of Object.values(ratings)) {
    for (const v of Object.values(domainRatings)) {
      if (v) ratingsSet++;
    }
  }

  return (
    <div className="topbar">
      <div className="eyebrow">Consulting Deliverable — Capability Assessment</div>
      <h1>Banking Sector Capability Map & Maturity Assessment</h1>
      <p>
        High-level capability model across 12 banking domains, with per-capability maturity scoring
        (client/consultant-assessed) and an agentic AI disruption lens for each capability.
      </p>
      <div className="pills">
        <div className="pill">
          <span className="dot teal" />
          {done} / {DOMAINS.length} domains researched
        </div>
        <div className="pill">
          <span className="dot amber" />
          {ratingsSet} maturity ratings set
        </div>
        {email && (
          <div className="pill">
            <span className="dot grey" />
            {email}
            {onSignOut && (
              <button type="button" onClick={onSignOut}>
                Sign out
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
