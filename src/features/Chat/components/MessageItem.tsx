import { StyleSheet, Text, View } from "react-native";
import { Message } from "../types";

export const MessageItem = ({ item } : { item: Message }) => {
  // console.log(1, item);
  return (
    <View style={styles.container}>
      <Text>{item.text}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 8,
    borderWidth: 1,
    borderRadius: 8,
  },
});
