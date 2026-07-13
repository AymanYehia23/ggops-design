import React from "react";

export function Input({ label, hint, error, id, ...rest }) {
  const inputId = id || React.useId();
  const cls = ["ggops-field", error ? "ggops-field--error" : ""].filter(Boolean).join(" ");
  return (
    <div className={cls}>
      {label && <label className="ggops-field__label" htmlFor={inputId}>{label}</label>}
      <input id={inputId} className="ggops-field__control" {...rest} />
      {(hint || error) && <span className="ggops-field__hint">{error || hint}</span>}
    </div>
  );
}
