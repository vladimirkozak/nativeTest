import { useState } from "react";
import { TextInput, TextInputProps } from "react-native";
import { palette } from "../../../theme/palette";
import { styles } from "./styles";

const Input = ({ style, onFocus, onBlur, ...rest }: TextInputProps) => {
  const [focused, setFocused] = useState(false);

  return (
    <TextInput
      placeholderTextColor={palette.gray500}
      style={[styles.base, focused && styles.focused, style]}
      onFocus={(e) => {
        setFocused(true);
        onFocus?.(e);
      }}
      onBlur={(e) => {
        setFocused(false);
        onBlur?.(e);
      }}
      {...rest}
    />
  );
};

export default Input;
