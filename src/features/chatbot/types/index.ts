export type Role = 'user' | 'assistant' | 'model';

export interface MessagePart {
  text: string;
}

export interface ConversationTurn {
  role: 'user' | 'model';
  parts: MessagePart[];
}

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
