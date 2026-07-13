import React from "react";

export function Badge({ children, variant = "neutral" }) {
  return <span className={`ggops-badge ggops-badge--${variant}`}>{children}</span>;
}
