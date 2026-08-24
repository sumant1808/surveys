import { useQuery } from "@tanstack/react-query";
import { DOMAINS, CAPABILITIES, MATURITY_VALUES, HORIZON_VALUES } from "@bcm/shared";
import { getDashboard } from "../api";

export function DashboardPanel() {
  const query = useQuery({ queryKey: ["dashboard"], queryFn: getDashboard, refetchInterval: 30_000 });

  if (query.isLoading) return <p className="section-sub">Loading responses…</p>;
  if (query.isError) return <p className="login-error">Could not load the dashboard.</p>;

  const byDomain = new Map(query.data!.domains.map((d) => [d.domainId, d]));

  return (
    <>
      <h2 className="section-h">Response Dashboard</h2>
      <p className="section-sub">
        How many users rated each capability at each maturity level, and each domain's horizon — across
        everyone who has submitted the survey.
      </p>
      {DOMAINS.map((domain) => {
        const agg = byDomain.get(domain.id);
        const totalResponses = agg
          ? Object.values(agg.horizonCounts).reduce((sum, n) => sum + n, 0)
          : 0;
        return (
          <div className="cap-card" key={domain.id}>
            <div className="cap-head">
              <p className="cap-name">{domain.label}</p>
            </div>
            <p className="cap-desc">
              Horizon: {HORIZON_VALUES.map((h) => `${h} ${agg?.horizonCounts[h] ?? 0}`).join(" · ")}
              {totalResponses === 0 && " (no responses yet)"}
            </p>
            {CAPABILITIES[domain.id]?.map((cap) => {
              const counts = agg?.capabilities[cap.id] ?? {};
              return (
                <p className="cap-desc" key={cap.id}>
                  {cap.name}: {MATURITY_VALUES.map((m) => `${m} ${counts[m] ?? 0}`).join(" · ")}
                </p>
              );
            })}
          </div>
        );
      })}
    </>
  );
}
