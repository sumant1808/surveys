import { DOMAINS } from "@bcm/shared";

const TABS = [
  { id: "overview", label: "Overview" },
  ...DOMAINS.map((d) => ({ id: d.id, label: d.label })),
  { id: "dashboard", label: "Dashboard" },
];

export function TabBar({ activeTab, onSelect }: { activeTab: string; onSelect: (id: string) => void }) {
  return (
    <div className="tabs">
      {TABS.map((t) => (
        <button
          key={t.id}
          type="button"
          className={`tab ${activeTab === t.id ? "active" : ""}`}
          onClick={() => onSelect(t.id)}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}
