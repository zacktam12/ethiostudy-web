import { useState, useCallback, useRef, useEffect } from 'react';
import { Message, Role } from '../types';
import { v4 as uuidv4 } from 'uuid';

const INITIAL_MESSAGE: Message = {
  id: 'init-1',
  role: 'assistant',
  content: 'Hello \uD83D\uDC4B I\'m your EthioStudy guide. How can I help you navigate the platform today?',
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

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen, isTyping]);

  const sendMessage = useCallback((content: string) => {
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

    // Mock API call to get assistant response
    setTimeout(() => {
      let aiResponseContent = "I'm sorry, I couldn't process that right now.";
      
      // Some simple mock logic based on User input
      const msgLower = content.toLowerCase();
      if (msgLower.includes('course') || msgLower.includes('enroll')) {
        aiResponseContent = "To enroll in a course, simply navigate to the **Catalog** tab on the left menu, select the course you're interested in, and click the 'Enroll Now' button.";
      } else if (msgLower.includes('password') || msgLower.includes('reset')) {
        aiResponseContent = "You can reset your password by going to your Profile settings (top right dropdown) and selecting the 'Security' tab.";
      } else if (msgLower.includes('hello') || msgLower.includes('hi')) {
        aiResponseContent = "Hello! How can I assist you in navigating EthioStudy today?";
      } else if (msgLower.includes('teach') || msgLower.includes('instructor')) {
        aiResponseContent = "Interested in teaching? Head over to the 'Apply as Instructor' link in your profile dropdown to submit your application!";
      } else {
        aiResponseContent = "That's a great question! For detailed platform guides, please check out our FAQ section or contact our support team.";
      }

      const aiMessage: Message = {
        id: uuidv4(),
        role: 'assistant',
        content: aiResponseContent,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1500); // 1.5 second delay to simulate typing
  }, []);

  return {
    isOpen,
    toggleChat,
    messages,
    isTyping,
    sendMessage,
    messagesEndRef,
  };
};
