import { StyleSheet } from "react-native";
import ChatList from "../components/ChatsList";
import { SafeAreaView } from "react-native-safe-area-context";

const ChatsScreen = () => {
  return (
    <SafeAreaView style={styles.screen}>
      <ChatList />
    </SafeAreaView>
  );
};

export default ChatsScreen;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
});
