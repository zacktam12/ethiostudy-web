import { api } from "@/lib/api";
import { ConversationTurn } from "@/features/chatbot/types";

export interface ChatRequest {
  message: string;
  history?: ConversationTurn[];
}

export interface ChatResponse {
  success: boolean;
  message: string;
}

const ChatbotService = {
  sendMessage: async (message: string, history?: ConversationTurn[]): Promise<ChatResponse> => {
    const response = await api.post<ChatResponse>("/ai/chat", {
      message,
      history: history && history.length > 0 ? history : undefined,
    });
    return response.data;
  },
};

export default ChatbotService;
