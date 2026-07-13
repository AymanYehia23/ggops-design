import React from "react";

export function Button({
  children,
  variant = "primary",
  size = "md",
  onLight = false,
  iconLeft = null,
  iconRight = null,
  disabled = false,
  type = "button",
  onClick,
  ...rest
}) {
  const cls = [
    "ggops-btn",
    `ggops-btn--${variant}`,
    `ggops-btn--${size}`,
    onLight ? "ggops-btn--on-light" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button type={type} className={cls} disabled={disabled} onClick={onClick} {...rest}>
      {iconLeft}
      {children}
      {iconRight}
    </button>
  );
}
