import React from "react";

export function IconButton({ icon, label, variant = "ghost", size = "md", disabled = false, onClick, ...rest }) {
  const cls = ["ggops-icon-btn", `ggops-icon-btn--${variant}`, `ggops-icon-btn--${size}`].join(" ");
  return (
    <button type="button" className={cls} aria-label={label} title={label} disabled={disabled} onClick={onClick} {...rest}>
      {icon}
    </button>
  );
}
