import { FlatList, StyleSheet } from "react-native";
import ChatCard from "./ChatCard";
import { useChat } from "../hooks/useChat";
import { useEffect, useState } from "react";

const ChatList = () => {
  const [conversations, setConversations] = useState();
  const { getConversations } = useChat();

  useEffect(() => {
    const get = async () => {
      const conv = await getConversations();
      setConversations(conv);
    };
    get();
  }, [getConversations]);

  return (
    <FlatList
      data={conversations}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.content}
      renderItem={({ item }) => <ChatCard item={item} />}
    />
  );
};

export default ChatList;

const styles = StyleSheet.create({
  content: {
    gap: 12,
  },
});
