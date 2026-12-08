import { StyleSheet } from "react-native";
import ChatList from "../components/ChatsList";
import { SafeAreaView } from "react-native-safe-area-context";
import Container from "../../../shared/components/Container/Container";

const ChatsScreen = () => {
  return (
    <SafeAreaView style={styles.screen}>
      <Container>
        <ChatList />
      </Container>
    </SafeAreaView>
  );
};

export default ChatsScreen;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
});
