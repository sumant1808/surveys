import { useState } from "react";
import { DOMAINS } from "@bcm/shared";
import { TopBar } from "./components/TopBar";
import { TabBar } from "./components/TabBar";
import { OverviewPanel } from "./components/OverviewPanel";
import { DomainPanel } from "./components/DomainPanel";
import { DashboardPanel } from "./components/DashboardPanel";
import { LoginPage } from "./components/LoginPage";
import { useAssessment } from "./useAssessment";
import { useAuth } from "./AuthContext";

export default function App() {
  const { isAuthenticated, email, logout } = useAuth();

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  return <SurveyApp email={email} onSignOut={logout} />;
}

function SurveyApp({ email, onSignOut }: { email: string | null; onSignOut: () => void }) {
  const [activeTab, setActiveTab] = useState("overview");
  const { ratings, horizons, isLoading, isError, error, refetch, setMaturity, setHorizon } = useAssessment();

  if (isLoading) {
    return (
      <div className="center-wrap">
        <div className="badge">Loading</div>
        <p>Fetching the latest capability assessment…</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="center-wrap">
        <div className="badge">Error</div>
        <p>Could not load the assessment: {error instanceof Error ? error.message : "unknown error"}</p>
        <button type="button" onClick={() => refetch()}>
          Retry
        </button>
      </div>
    );
  }

  return (
    <>
      <TopBar ratings={ratings} email={email} onSignOut={onSignOut} />
      <TabBar activeTab={activeTab} onSelect={setActiveTab} />

      <div className={`panel ${activeTab === "overview" ? "active" : ""}`}>
        <OverviewPanel ratings={ratings} horizons={horizons} onGotoDomain={setActiveTab} />
      </div>

      {DOMAINS.map((d) => (
        <div key={d.id} className={`panel ${activeTab === d.id ? "active" : ""}`}>
          <DomainPanel
            domainId={d.id}
            domainLabel={d.label}
            maturities={ratings[d.id] ?? {}}
            horizon={horizons[d.id] ?? null}
            onMaturityChange={(capId, value) => setMaturity(d.id, capId, value)}
            onHorizonChange={(value) => setHorizon(d.id, value)}
          />
        </div>
      ))}

      <div className={`panel ${activeTab === "dashboard" ? "active" : ""}`}>
        <DashboardPanel />
      </div>

      <footer>Ratings persist server-side, per user · Dashboard aggregates every user's responses</footer>
    </>
  );
}
