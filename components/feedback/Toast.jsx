import React from "react";

export function Toast({ variant = "success", title, message, icon = null, onClose }) {
  return (
    <div className={`ggops-toast ggops-toast--${variant}`} role="status">
      {icon && <span className="ggops-toast__icon">{icon}</span>}
      <div>
        <p className="ggops-toast__title">{title}</p>
        {message && <p className="ggops-toast__message">{message}</p>}
      </div>
      {onClose && (
        <button type="button" className="ggops-toast__close" aria-label="Dismiss" onClick={onClose}>
          &#10005;
        </button>
      )}
    </div>
  );
}
