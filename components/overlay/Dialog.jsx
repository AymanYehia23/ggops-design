import React from "react";

export function Dialog({ open, title, children, actions, onClose }) {
  if (!open) return null;
  return (
    <div className="ggops-dialog-overlay" onClick={onClose}>
      <div className="ggops-dialog" role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()}>
        {title && <h2 className="ggops-dialog__title">{title}</h2>}
        <div className="ggops-dialog__body">{children}</div>
        {actions && <div className="ggops-dialog__actions">{actions}</div>}
      </div>
    </div>
  );
}
