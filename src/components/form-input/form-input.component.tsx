import { useId, type InputHTMLAttributes } from "react";

import { FormInputLabel, Group, Input } from "./form-input.styles";

type FormInputProps = {
  label: string;
} & InputHTMLAttributes<HTMLInputElement>;

const FormInput = ({ label, id, value, ...otherProps }: FormInputProps) => {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const shrink = typeof value === "string" && value.length > 0;

  return (
    <Group>
      <Input id={inputId} value={value} {...otherProps} />
      <FormInputLabel htmlFor={inputId} $shrink={shrink}>
        {label}
      </FormInputLabel>
    </Group>
  );
};

export default FormInput;
