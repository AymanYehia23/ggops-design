import { ReactNode, MouseEventHandler } from "react";

export interface ToastProps {
  variant?: "success" | "warning" | "error";
  title: string;
  message?: string;
  icon?: ReactNode;
  onClose?: MouseEventHandler<HTMLButtonElement>;
}
