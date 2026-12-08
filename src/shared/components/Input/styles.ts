import { StyleSheet } from "react-native";
import { palette } from "../../../theme/palette";

export const styles = StyleSheet.create({
  base: {
    borderWidth: 1,
    borderColor: palette.gray300,
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    color: palette.gray900,
    backgroundColor: palette.white,
    marginBottom: 12,
  },
  focused: {
    borderColor: palette.blue600,
  },
});
