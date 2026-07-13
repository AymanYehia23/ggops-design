import React from "react";

export function Tag({ children, onRemove }) {
  return (
    <span className="ggops-tag">
      {children}
      {onRemove && (
        <button type="button" className="ggops-tag__remove" aria-label="Remove" onClick={onRemove}>
          &#10005;
        </button>
      )}
    </span>
  );
}
