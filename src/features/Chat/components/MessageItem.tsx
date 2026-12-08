import { StyleSheet, Text } from "react-native";
import Card from "../../../shared/components/Card/Card";
import { palette } from "../../../theme/palette";
import { Message } from "../types";

export const MessageItem = ({ item }: { item: Message }) => {
  return (
    <Card style={styles.bubble}>
      <Text style={styles.text}>{item.text}</Text>
    </Card>
  );
};

const styles = StyleSheet.create({
  bubble: {
    alignSelf: "flex-start",
    maxWidth: "80%",
  },
  text: {
    fontSize: 15,
    lineHeight: 20,
    color: palette.gray900,
  },
});
