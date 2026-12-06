import { SafeAreaView } from "react-native-safe-area-context";
import ChatDetail from "../components/ChatDetail";
import { StyleSheet } from "react-native";
import Container from "../../../shared/components/Container/Container";

const ChatDetailScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <Container>
        <ChatDetail />
      </Container>
    </SafeAreaView>
  );
};

export default ChatDetailScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
