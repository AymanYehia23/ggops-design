import { ReactNode } from "react";

export interface CardProps {
  title?: string;
  children: ReactNode;
  /** Set true when placing on a Paper/light background instead of the dark console. */
  onLight?: boolean;
}
