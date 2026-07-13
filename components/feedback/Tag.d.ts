import { ReactNode, MouseEventHandler } from "react";

export interface TagProps {
  children: ReactNode;
  /** Shows a remove (×) button when provided. */
  onRemove?: MouseEventHandler<HTMLButtonElement>;
}
