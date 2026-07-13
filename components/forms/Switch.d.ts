import { ChangeEventHandler } from "react";

export interface SwitchProps {
  label?: string;
  checked?: boolean;
  disabled?: boolean;
  id?: string;
  onChange?: ChangeEventHandler<HTMLInputElement>;
}
