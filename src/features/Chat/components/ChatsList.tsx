import { FlatList } from "react-native";
import ChatCard from "./ChatCard";
import { useChat } from "../hooks/useChat";
import { useEffect, useState } from "react";

const ChatList = () => {
  const [conversations, setConversations] = useState();
  const { openConversation, getConversations } = useChat();

  useEffect(() => {
    const get = async() => {
      const conv = await getConversations();
      setConversations(conv);
    }
    get();
  }, [getConversations]);

  return (
    <FlatList
      data={conversations}
      keyExtractor={(item) => item.id}
      renderItem={({ item} ) => <ChatCard item={item} openConversation={openConversation} />}
    />
  );
};

export default ChatList;
