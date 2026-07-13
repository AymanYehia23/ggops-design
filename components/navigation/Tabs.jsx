import React from "react";

export function Tabs({ tabs, active, onChange }) {
  return (
    <div className="ggops-tabs" role="tablist">
      {tabs.map((t) => (
        <button
          key={t.value}
          role="tab"
          type="button"
          aria-selected={t.value === active}
          className={`ggops-tabs__tab ${t.value === active ? "ggops-tabs__tab--active" : ""}`}
          onClick={() => onChange(t.value)}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}
