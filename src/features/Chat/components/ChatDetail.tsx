import { useRoute } from "@react-navigation/native";
import { useEffect, useState } from "react";
import { FlatList } from "react-native";
import { useChat } from "../hooks/useChat";
import { MessageItem } from "./MessageItem";
import { Message } from "../types";

const ChatDetail = () => {
  const route = useRoute();
  const { getMessages } = useChat();
  const { conversationId } = route.params;
  const [messages, setMessages] = useState<Message[]>([]);

  useEffect(() => {
    const load = async () => {
      const mess = await getMessages(conversationId);
      setMessages(mess);
    }
    load();
  }, [conversationId, getMessages]);

  return (
    <FlatList
      data={messages}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => <MessageItem item={item} />}
      inverted
    />
  );
};

export default ChatDetail;
