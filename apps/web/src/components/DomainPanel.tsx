import { CAPABILITIES, MATURITY_VALUES, HORIZON_VALUES, type Maturity, type Horizon } from "@bcm/shared";
import { matClass, hzClass, tlClass } from "../utils";

export function DomainPanel({
  domainId,
  domainLabel,
  maturities,
  horizon,
  onMaturityChange,
  onHorizonChange,
}: {
  domainId: string;
  domainLabel: string;
  maturities: Record<string, Maturity | null>;
  horizon: Horizon | null;
  onMaturityChange: (capabilityId: string, value: Maturity | null) => void;
  onHorizonChange: (value: Horizon | null) => void;
}) {
  const caps = CAPABILITIES[domainId] ?? [];
  const setCount = caps.filter((c) => maturities[c.id]).length;

  return (
    <>
      <div className="fact-grid">
        <div className="fact">
          <div className="num">{caps.length}</div>
          <div className="lbl">Capabilities mapped</div>
        </div>
        <div className="fact">
          <div className="num">{setCount}</div>
          <div className="lbl">Maturity set (of {caps.length})</div>
        </div>
        <div className="fact">
          <div className="num">Loop</div>
          <div className="lbl">Research loop</div>
        </div>
        <div className="fact">
          <div className="num">Done</div>
          <div className="lbl">Status</div>
        </div>
      </div>

      <div className="domain-horizon-bar">
        <label>Investment Horizon (this domain)</label>
        <select
          className={`horizon-select ${hzClass(horizon)}`}
          value={horizon ?? ""}
          onChange={(e) => onHorizonChange((e.target.value || null) as Horizon | null)}
        >
          <option value="">-- Set investment horizon --</option>
          {HORIZON_VALUES.map((h) => (
            <option key={h} value={h}>
              {h}
            </option>
          ))}
        </select>
      </div>

      <h2 className="section-h">{domainLabel} — Maturity Heatmap</h2>
      <p className="section-sub">
        Live view of each capability's maturity rating — set below, reflected here instantly.
      </p>
      <div className="mat-heatmap">
        {caps.map((c) => (
          <div key={c.id} className={`heat-tile ${tlClass(maturities[c.id])}`}>
            {c.name}
          </div>
        ))}
      </div>

      <div className="note">
        <b>How to use:</b> set the Investment Horizon once for this domain above (from your business
        survey), and the Maturity dropdown per capability below — the heatmap above updates live.
      </div>

      <h2 className="section-h">{domainLabel} — Capability Line Items</h2>
      <p className="section-sub">Name, description, and agentic AI disruption note per capability.</p>

      {caps.map((c, idx) => {
        const showGroupHeader = c.group && (idx === 0 || caps[idx - 1].group !== c.group);
        const value = maturities[c.id] ?? null;
        return (
          <div key={c.id}>
            {showGroupHeader && (
              <div
                style={{
                  margin: "18px 0 8px",
                  paddingBottom: "6px",
                  borderBottom: "2px solid var(--teal)",
                }}
              >
                <span
                  style={{
                    fontSize: "12px",
                    textTransform: "uppercase",
                    letterSpacing: ".8px",
                    fontWeight: 700,
                    color: "var(--teal)",
                  }}
                >
                  {c.group}
                </span>
              </div>
            )}
            <div className="cap-card">
              <div className="cap-head">
                <div style={{ flex: 1, minWidth: "260px" }}>
                  <p className="cap-name">{c.name}</p>
                  <p className="cap-desc">{c.desc}</p>
                </div>
                <select
                  className={`maturity-select ${matClass(value)}`}
                  value={value ?? ""}
                  onChange={(e) => onMaturityChange(c.id, (e.target.value || null) as Maturity | null)}
                >
                  <option value="">-- Set maturity --</option>
                  {MATURITY_VALUES.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>
              <div className="ai-note">
                <b>Agentic AI disruption:</b> {c.ai}
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
}
