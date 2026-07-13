import { ReactNode, MouseEventHandler } from "react";

export interface IconButtonProps {
  /** A rendered icon element (e.g. a Lucide icon). Required. */
  icon: ReactNode;
  /** Accessible name — required, since the visible control has no text. */
  label: string;
  variant?: "primary" | "ghost";
  size?: "sm" | "md";
  disabled?: boolean;
  onClick?: MouseEventHandler<HTMLButtonElement>;
}
