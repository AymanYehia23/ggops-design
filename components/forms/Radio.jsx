import React from "react";

export function Radio({ label, name, checked, onChange, disabled = false, id, ...rest }) {
  const inputId = id || React.useId();
  return (
    <label className="ggops-check-row" htmlFor={inputId} style={disabled ? { cursor: "not-allowed" } : undefined}>
      <input id={inputId} type="radio" name={name} checked={checked} onChange={onChange} disabled={disabled} {...rest} />
      <span className="ggops-radio__dot" />
      {label}
    </label>
  );
}
