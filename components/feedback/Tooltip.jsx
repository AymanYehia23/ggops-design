import React from "react";

export function Tooltip({ children, content }) {
  return (
    <span className="ggops-tooltip-wrap" tabIndex={0}>
      {children}
      <span className="ggops-tooltip" role="tooltip">{content}</span>
    </span>
  );
}
