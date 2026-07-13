import { ReactNode, MouseEventHandler } from "react";

export interface ButtonProps {
  children: ReactNode;
  /** Visual treatment. Cyan `primary` is the only general primary-action color — one per view. */
  variant?: "primary" | "secondary" | "ghost" | "destructive";
  size?: "sm" | "md" | "lg";
  /** Set true when placing on a Paper/light background instead of the dark console. */
  onLight?: boolean;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  onClick?: MouseEventHandler<HTMLButtonElement>;
}
