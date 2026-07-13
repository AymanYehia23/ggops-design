import { ChangeEventHandler } from "react";

export interface CheckboxProps {
  label?: string;
  checked?: boolean;
  disabled?: boolean;
  id?: string;
  onChange?: ChangeEventHandler<HTMLInputElement>;
}
