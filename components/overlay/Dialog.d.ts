import { ReactNode, MouseEventHandler } from "react";

export interface DialogProps {
  open: boolean;
  title?: string;
  children: ReactNode;
  /** Render Button elements here (e.g. Cancel + Confirm). */
  actions?: ReactNode;
  onClose: MouseEventHandler;
}
