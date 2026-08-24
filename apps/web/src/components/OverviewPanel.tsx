import { useState } from "react";
import { DOMAINS, CAPABILITIES, type Horizon } from "@bcm/shared";
import type { RatingsState, HorizonsState } from "../types";
import { tlClass } from "../utils";

const HORIZON_COLS: { key: Horizon | "unset"; cls: string; label: string }[] = [
  { key: "Near-term", cls: "hz-near", label: "Near-term" },
  { key: "Mid-term", cls: "hz-mid", label: "Mid-term" },
  { key: "Long-term", cls: "hz-long", label: "Long-term" },
  { key: "unset", cls: "hz-unset", label: "Not yet prioritised" },
];

export function OverviewPanel({
  ratings,
  horizons,
  onGotoDomain,
}: {
  ratings: RatingsState;
  horizons: HorizonsState;
  onGotoDomain: (domainId: string) => void;
}) {
  const [expanded, setExpanded] = useState<Set<string>>(new Set());

  const totalCaps = Object.values(CAPABILITIES).reduce((sum, caps) => sum + caps.length, 0);
  let matSet = 0;
  for (const domainRatings of Object.values(ratings)) {
    for (const v of Object.values(domainRatings)) {
      if (v) matSet++;
    }
  }
  const hzSet = DOMAINS.filter((d) => horizons[d.id]).length;

  const buckets: Record<Horizon | "unset", string[]> = {
    "Near-term": [],
    "Mid-term": [],
    "Long-term": [],
    unset: [],
  };
  for (const d of DOMAINS) {
    const hz = horizons[d.id];
    if (hz) buckets[hz].push(d.label);
    else buckets.unset.push(d.label);
  }

  function toggle(domainId: string) {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(domainId)) next.delete(domainId);
      else next.add(domainId);
      return next;
    });
  }

  return (
    <>
      <div className="fact-grid">
        <div className="fact">
          <div className="num">{DOMAINS.length}/12</div>
          <div className="lbl">Domains researched</div>
        </div>
        <div className="fact">
          <div className="num">{totalCaps}</div>
          <div className="lbl">Total capabilities mapped</div>
        </div>
        <div className="fact">
          <div className="num">{matSet}</div>
          <div className="lbl">Maturity ratings set</div>
        </div>
        <div className="fact">
          <div className="num">{hzSet}</div>
          <div className="lbl">Domains with horizon set (of {DOMAINS.length})</div>
        </div>
      </div>

      <h2 className="section-h">Business Priority</h2>
      <p className="section-sub">
        Domains grouped by investment horizon — set once per domain, informed by your business survey.
      </p>
      <div className="timeline-row">
        {HORIZON_COLS.map((col) => (
          <div className="timeline-col" key={col.key}>
            <div className={`timeline-head ${col.cls}`}>{col.label}</div>
            <div className="timeline-domains">
              {buckets[col.key].length ? (
                buckets[col.key].map((label) => (
                  <div className="tl-chip" key={label}>
                    {label}
                  </div>
                ))
              ) : (
                <div className="tl-empty">No domains yet</div>
              )}
            </div>
          </div>
        ))}
      </div>

      <h2 className="section-h">Capability Maturity Heatmap — All Domains</h2>
      <p className="section-sub">
        One row per domain, one tile per capability — green (High), amber (Medium), red (Low), grey (not
        yet set). Hover a tile for the capability name.
      </p>
      <div>
        {DOMAINS.map((d) => {
          const caps = CAPABILITIES[d.id] ?? [];
          const domainRatings = ratings[d.id] ?? {};
          const isOpen = expanded.has(d.id);
          return (
            <div className="all-domain-row" key={d.id}>
              <button type="button" className="all-domain-header" onClick={() => toggle(d.id)}>
                <span className={`chevron ${isOpen ? "open" : ""}`}>▶</span>
                <div className="adname">{d.label}</div>
                <div className="mini-tile-row">
                  {caps.map((c) => {
                    const v = domainRatings[c.id];
                    return (
                      <div
                        key={c.id}
                        className={`mini-tile ${tlClass(v)}`}
                        title={`${c.name}: ${v || "Not set"}`}
                      />
                    );
                  })}
                </div>
              </button>
              {isOpen && (
                <div className="ad-expand">
                  {caps.map((c) => {
                    const v = domainRatings[c.id];
                    return (
                      <div className="ad-cap-line" key={c.id}>
                        <div className="ad-cap-name">{c.name}</div>
                        <div className={`ad-mat-chip ${v ? tlClass(v) : "tl-unset"}`}>{v || "Not set"}</div>
                      </div>
                    );
                  })}
                  <button
                    type="button"
                    className="ad-goto-link"
                    onClick={(e) => {
                      e.stopPropagation();
                      onGotoDomain(d.id);
                    }}
                  >
                    Edit maturity in {d.label} tab →
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}
