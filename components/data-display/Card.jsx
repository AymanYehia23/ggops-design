import React from "react";

export function Card({ title, children, onLight = false }) {
  const cls = ["ggops-card", onLight ? "ggops-card--on-light" : ""].filter(Boolean).join(" ");
  return (
    <div className={cls}>
      {title && <h3 className="ggops-card__title">{title}</h3>}
      {children}
    </div>
  );
}
