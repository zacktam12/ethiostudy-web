"use client";

import { useChatbot } from '../hooks/useChatbot';
import { ChatbotLauncher } from './ChatbotLauncher';
import { ChatWindow } from './ChatWindow';
import { useEffect, useState } from 'react';

export const ChatbotWidget = () => {
  const { isOpen, toggleChat, messages, isTyping, sendMessage, messagesEndRef } = useChatbot();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Avoid hydration mismatch
  if (!mounted) return null;

  // Calculate unread count (if any)
  // For now, let's just show 1 if not opened yet
  const unreadCount = isOpen ? 0 : 1;

  return (
    <>
      <ChatWindow
        isOpen={isOpen}
        onClose={toggleChat}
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
