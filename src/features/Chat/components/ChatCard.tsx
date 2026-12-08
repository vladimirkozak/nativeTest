import { useNavigation } from "@react-navigation/native";
import { StyleSheet, Text } from "react-native";
import Card from "../../../shared/components/Card/Card";
import { palette } from "../../../theme/palette";

const ChatCard = ({ item }: { item: any }) => {
  const navigation = useNavigation();

  const onPressHandler = (id: number) => {
    navigation.navigate('chatDetailScreen', { conversationId: id });
  };

  return (
    <Card onPress={() => onPressHandler(item.id)}>
      <Text style={styles.name}>{item.peer.fullName}</Text>
    </Card>
  );
};

export default ChatCard;

const styles = StyleSheet.create({
  name: {
    fontSize: 16,
    fontWeight: "600",
    color: palette.gray900,
  },
});
