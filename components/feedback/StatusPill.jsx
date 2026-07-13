import React from "react";

export function StatusPill({ status, label }) {
  return (
    <span className={`ggops-status ggops-status--${status}`}>
      <span className="ggops-status__dot" />
      {label}
    </span>
  );
}
