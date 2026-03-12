import { useState, useCallback, useRef, useEffect } from 'react';
import { Message, ConversationTurn } from '../types';
import { v4 as uuidv4 } from 'uuid';
import ChatbotService from '@/services/chatbot.service';
import axios from 'axios';

const INITIAL_MESSAGE: Message = {
  id: 'init-1',
  role: 'model',
  content: 'Hello 👋 I\'m your EthioStudy guide. How can I help you navigate the platform today?',
  timestamp: new Date(),
};

export const useChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const toggleChat = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  const clearChat = useCallback(() => {
    setMessages([INITIAL_MESSAGE]);
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen, isTyping]);

  const sendMessage = useCallback(async (content: string) => {
    if (!content.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: uuidv4(),
      role: 'user',
      content,
      timestamp: new Date(),
    };
    
    setMessages((prev) => [...prev, userMessage]);
    setIsTyping(true);

    try {
      // Prepare history (excluding initial message if it's just a greeting)
      const history: ConversationTurn[] = messages
        .filter(m => m.id !== 'init-1')
        .map(m => ({
          role: m.role === 'user' ? 'user' : 'model',
          parts: [{ text: m.content }]
        }));

      const response = await ChatbotService.sendMessage(content, history);

      if (response.success) {
        const aiMessage: Message = {
          id: uuidv4(),
          role: 'model',
          content: response.message,
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, aiMessage]);
      }
    } catch (error) {
      console.error("Chatbot API error:", error);
      
      let errorMessageContent = "I'm sorry, I'm having trouble connecting to the server right now. Please try again later.";
      
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 429 || error.response?.status === 500) {
          errorMessageContent = "EthioStudy AI is currently undergoing maintenance or experiencing high traffic. Please try again later.";
        }
      }

      const errorMessage: Message = {
        id: uuidv4(),
        role: 'model',
        content: errorMessageContent,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  }, [messages]);

  return {
    isOpen,
    toggleChat,
    clearChat,
    messages,
    isTyping,
    sendMessage,
    messagesEndRef,
  };
};
