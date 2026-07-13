import { ChangeEventHandler } from "react";

export interface SelectOption {
  value: string;
  label: string;
}
export interface SelectProps {
  label?: string;
  hint?: string;
  error?: string;
  options: SelectOption[];
  id?: string;
  value?: string;
  disabled?: boolean;
  onChange?: ChangeEventHandler<HTMLSelectElement>;
}
