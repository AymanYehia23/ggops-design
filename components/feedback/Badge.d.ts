import { ReactNode } from "react";

export interface BadgeProps {
  children: ReactNode;
  variant?: "neutral" | "primary" | "success" | "warning" | "error";
}
