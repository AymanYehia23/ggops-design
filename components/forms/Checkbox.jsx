import React from "react";

export function Checkbox({ label, checked, onChange, disabled = false, id, ...rest }) {
  const inputId = id || React.useId();
  return (
    <label className="ggops-check-row" htmlFor={inputId} style={disabled ? { cursor: "not-allowed" } : undefined}>
      <input id={inputId} type="checkbox" checked={checked} onChange={onChange} disabled={disabled} {...rest} />
      <span className="ggops-checkbox__box" />
      {label}
    </label>
  );
}
