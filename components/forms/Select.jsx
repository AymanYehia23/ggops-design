import React from "react";

export function Select({ label, hint, error, options = [], id, ...rest }) {
  const selectId = id || React.useId();
  const cls = ["ggops-field", error ? "ggops-field--error" : ""].filter(Boolean).join(" ");
  return (
    <div className={cls}>
      {label && <label className="ggops-field__label" htmlFor={selectId}>{label}</label>}
      <select id={selectId} className="ggops-field__control" {...rest}>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
      {(hint || error) && <span className="ggops-field__hint">{error || hint}</span>}
    </div>
  );
}
