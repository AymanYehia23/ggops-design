import React from "react";

export function Switch({ label, checked, onChange, disabled = false, id, ...rest }) {
  const inputId = id || React.useId();
  return (
    <label className="ggops-check-row" htmlFor={inputId} style={disabled ? { cursor: "not-allowed" } : undefined}>
      <input id={inputId} type="checkbox" role="switch" checked={checked} onChange={onChange} disabled={disabled} {...rest} />
      <span className="ggops-switch"><span className="ggops-switch__thumb" /></span>
      {label}
    </label>
  );
}
