import { useNavigation } from "@react-navigation/native";
import { Pressable, StyleSheet, Text } from "react-native";

const ChatCard = ({ openConversation, item }) => {
  const navigation = useNavigation();

  const onPressHandler = async (id: number) => {
    // const conv = await openConversation('e9a5d1fc-e7dd-4326-a8f3-08953c5ae089');
    // console.log(conv.id);
    navigation.navigate('chatDetailScreen', { conversationId: id });
  }

  return (
    <Pressable style={styles.card} onPress={() => onPressHandler(item.id)}>
      <Text>{item.peer.fullName}</Text>
    </Pressable>
  );
};

export default ChatCard;

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    padding: 8,
  }
});
