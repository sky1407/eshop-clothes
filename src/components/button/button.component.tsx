import type { ButtonHTMLAttributes } from "react";

import {
  BaseButton,
  ButtonSpinner,
  GoogleSignInButton,
  InvertedButton,
} from "./button.styles";
import { BUTTON_TYPE_CLASSES, type ButtonType } from "./button.types";

const BUTTON_COMPONENTS = {
  [BUTTON_TYPE_CLASSES.base]: BaseButton,
  [BUTTON_TYPE_CLASSES.google]: GoogleSignInButton,
  [BUTTON_TYPE_CLASSES.inverted]: InvertedButton,
} as const;

export type ButtonProps = {
  buttonType?: ButtonType;
  isLoading?: boolean;
} & ButtonHTMLAttributes<HTMLButtonElement>;

const Button = ({
  children,
  buttonType = BUTTON_TYPE_CLASSES.base,
  isLoading = false,
  disabled,
  ...otherProps
}: ButtonProps) => {
  const CustomButton = BUTTON_COMPONENTS[buttonType];

  return (
    <CustomButton
      disabled={disabled || isLoading}
      aria-busy={isLoading}
      {...otherProps}
    >
      {isLoading ? <ButtonSpinner data-testid="button-spinner" /> : children}
    </CustomButton>
  );
};

export default Button;
