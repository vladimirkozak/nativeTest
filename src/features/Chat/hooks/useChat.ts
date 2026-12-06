import { useCallback } from "react";
import { chatApi } from "../api/chatApi";

export const useChat = () => {
  const openConversation = useCallback(async (userId: string) => {
    return await chatApi.openConversation(userId);
  }, []);

  const getConversations = useCallback(async () => {
    return await chatApi.getConversations();
  }, []);

  const getMessages = useCallback(async (conversationId: number) => {
    return await chatApi.getMessages(conversationId);
  }, []);

  return {
    openConversation,
    getConversations,
    getMessages,
  }
};
