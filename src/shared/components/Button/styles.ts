import { StyleSheet, TextStyle, ViewStyle } from "react-native";
import { palette } from "../../../theme/palette";

export type ButtonVariant = 'default' | 'primary' | 'secondary';
export type ButtonSize = 'sm' | 'md' | 'lg';

export const variantStyles: Record<ButtonVariant, ViewStyle> = {
  default: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: palette.gray300,
  },
  primary: {
    backgroundColor: palette.blue600,
    borderWidth: 1,
    borderColor: palette.blue600,
  },
  secondary: {
    backgroundColor: palette.blue100,
    borderWidth: 1,
    borderColor: palette.blue100,
  },
};

export const variantTextStyles: Record<ButtonVariant, TextStyle> = {
  default: {
    color: palette.gray900,
  },
  primary: {
    color: palette.white,
  },
  secondary: {
    color: palette.blue600,
  },
};

export const sizeStyles: Record<ButtonSize, ViewStyle> = {
  sm: {
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  md: {
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  lg: {
    paddingVertical: 14,
    paddingHorizontal: 20,
  },
};

export const sizeTextStyles: Record<ButtonSize, TextStyle> = {
  sm: {
    fontSize: 14,
  },
  md: {
    fontSize: 16,
  },
  lg: {
    fontSize: 18,
  },
};

export const styles = StyleSheet.create({
  base: {
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontWeight: '600',
  },
});
