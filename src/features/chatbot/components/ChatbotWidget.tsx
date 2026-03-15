"use client";

import { useChatbot } from '../hooks/useChatbot';
import { ChatbotLauncher } from './ChatbotLauncher';
import { ChatWindow } from './ChatWindow';
import { useEffect, useState } from 'react';
import { useAuth } from '@/features/auth/hooks/useAuth';

export const ChatbotWidget = () => {
  const { isOpen, toggleChat, clearChat, messages, isTyping, sendMessage, messagesEndRef } = useChatbot();
  const { user } = useAuth();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Avoid hydration mismatch or show only for authenticated users
  if (!mounted || !user) return null;

  // Calculate unread count (if any)
  // For now, let's just show 1 if not opened yet
  const unreadCount = isOpen ? 0 : 1;

  return (
    <>
      <ChatWindow
        isOpen={isOpen}
        onClose={toggleChat}
        onClearChat={clearChat}
        messages={messages}
        isTyping={isTyping}
        onSendMessage={sendMessage}
        messagesEndRef={messagesEndRef}
      />
      <ChatbotLauncher
        isOpen={isOpen}
        onClick={toggleChat}
        unreadCount={unreadCount}
      />
    </>
  );
};
