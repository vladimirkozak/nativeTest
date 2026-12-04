import { request } from "../../../shared/api/client";

export const chatApi = {
  openConversation: (targetUserId: string) => request('/conversations', {
    method: 'POST',
    body: { userId: targetUserId },
    auth: true,
  }),
  getConversations: () => request('/conversations', {
    auth: true,
  }),
  getMessages: (conversationId: string) => request(`/conversations/${conversationId}/messages`, {
    auth: true,
  }),
};
