import { ChangeEventHandler } from "react";

export interface RadioProps {
  label?: string;
  name?: string;
  checked?: boolean;
  disabled?: boolean;
  id?: string;
  onChange?: ChangeEventHandler<HTMLInputElement>;
}
