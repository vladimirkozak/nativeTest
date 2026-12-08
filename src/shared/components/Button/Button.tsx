import { Pressable, PressableProps, StyleProp, Text, ViewStyle } from "react-native";
import {
  ButtonSize,
  ButtonVariant,
  sizeStyles,
  sizeTextStyles,
  styles,
  variantStyles,
  variantTextStyles,
} from "./styles";

type ButtonProps = Omit<PressableProps, 'style'> & {
  title: string,
  variant?: ButtonVariant,
  size?: ButtonSize,
  style?: StyleProp<ViewStyle>,
};

const Button = ({
  title,
  variant = 'default',
  size = 'md',
  style,
  ...rest
}: ButtonProps) => {
  return (
    <Pressable
      style={[styles.base, sizeStyles[size], variantStyles[variant], style]}
      {...rest}
    >
      <Text style={[styles.text, sizeTextStyles[size], variantTextStyles[variant]]}>
        {title}
      </Text>
    </Pressable>
  );
};

export default Button;
