import { RouteProp, useRoute } from "@react-navigation/native";
import { useEffect, useState } from "react";
import { FlatList, StyleSheet, TextInput, View } from "react-native";
import { useChat } from "../hooks/useChat";
import { MessageItem } from "./MessageItem";
import { Message } from "../types";
import { RootStackParamList } from "../../../app/navigation/types";
import Button from "../../../shared/components/Button/Button";
import { useSocket } from "../../auth/context/SocketContext";

const ChatDetail = () => {
  const route = useRoute<RouteProp<RootStackParamList, 'chatDetailScreen'>>();
  const { getMessages } = useChat();
  const { conversationId } = route.params;
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState('');
  const { send, subscribe } = useSocket();

  useEffect(() => {
    const load = async () => {
      const mess = await getMessages(conversationId);
      setMessages(mess);
    };

    load();

    const unsubscribe = subscribe((packet) => {
      if (packet.event !== 'message') {
        return;
      }

      const incoming = packet.data;

      if (incoming.conversationId !== conversationId) {
        return;
      }

      setMessages((prev) => {
        if (incoming.clientId) {
          const tempIndex = prev.findIndex((m: any) => m.clientId === incoming.clientId);

          if (tempIndex !== -1) {
            const updated = [...prev];
            updated[tempIndex] = incoming;
            return updated;
          }
        }

        if (prev.some((m) => m.id === incoming.id)) {
          return prev;
        }

        return [incoming, ...prev];
      });
    });

    return unsubscribe;
  }, [conversationId, getMessages, subscribe]);

  const sendMessage = () => {
    const clientId = `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

    if (text) {
      send({event:"message", data: { conversationId: conversationId, text: text, clientId: clientId}});
      setText('');
    }
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={messages}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <MessageItem item={item} />}
        inverted
      />
      <View>
        <TextInput
          placeholder='enter a message ...'
          value={text}
          onChangeText={setText}
          style={styles.textInput}
        />
        <Button title='send' onPress={sendMessage} />
      </View>
    </View>
  );
};

export default ChatDetail;

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  textInput: {
    fontSize: 20,
  }
});