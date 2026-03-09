export type Role = 'user' | 'assistant';

export interface Message {
  id: string;
  role: Role;
  content: string;
  timestamp: Date;
}

export interface ChatbotState {
  isOpen: boolean;
  isTyping: boolean;
  messages: Message[];
}
