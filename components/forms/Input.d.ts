import { ChangeEventHandler } from "react";

export interface InputProps {
  label?: string;
  hint?: string;
  /** Validation message; when set, the field renders in the error state. */
  error?: string;
  id?: string;
  type?: string;
  placeholder?: string;
  value?: string;
  disabled?: boolean;
  onChange?: ChangeEventHandler<HTMLInputElement>;
}
