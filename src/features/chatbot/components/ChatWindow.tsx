import { Bot, X, PlusCircle, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ChatMessage } from './ChatMessage';
import { ChatInput } from './ChatInput';
import { Message } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

interface ChatWindowProps {
  isOpen: boolean;
  onClose: () => void;
  onClearChat: () => void;
  messages: Message[];
  isTyping: boolean;
  onSendMessage: (msg: string) => void;
  messagesEndRef: React.RefObject<HTMLDivElement | null>;
}

export const ChatWindow = ({
  isOpen,
  onClose,
  onClearChat,
  messages,
  isTyping,
  onSendMessage,
  messagesEndRef
}: ChatWindowProps) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.95 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 sm:inset-auto sm:bottom-6 sm:right-6 md:right-24 z-[60] w-full sm:w-[440px] h-full sm:h-[680px] md:h-[720px] sm:max-h-[calc(100vh-6rem)] flex flex-col bg-background sm:rounded-[24px] shadow-2xl overflow-hidden border-none sm:border sm:border-border/60"
      >
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 sm:py-5 bg-background border-b border-border/50">
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/5 border border-primary/10 shadow-sm">
              <Bot className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-bold text-[15px] sm:text-[16px] text-foreground flex items-center gap-2 tracking-tight">
                AI Assistant
              </h3>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500 animate-pulse"></span>
                </span>
                <p className="text-[11px] text-muted-foreground font-semibold uppercase tracking-wider">Online</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1 sm:gap-2">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={onClearChat} 
              title="Start fresh"
              className="text-muted-foreground hover:text-foreground hover:bg-muted rounded-xl h-10 w-10 sm:h-9 sm:w-9 transition-all"
            >
              <PlusCircle className="h-5 w-5 sm:h-[18px] sm:w-[18px]" />
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={onClose} 
              className="text-muted-foreground hover:text-foreground hover:bg-muted rounded-xl h-10 w-10 sm:h-9 sm:w-9 transition-all"
            >
              <X className="h-6 w-6 sm:h-5 sm:w-5" />
            </Button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto w-full p-6 space-y-6 bg-background scrollbar-none">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center shadow-sm mb-4">
                <Bot className="h-8 w-8 text-primary" />
              </div>
              <h4 className="text-lg font-semibold text-foreground mb-2">Welcome to EthioStudy AI</h4>
              <p className="text-sm text-muted-foreground max-w-[250px]">
                Ask me anything about your studies, and I'll help you learn better
              </p>
            </div>
          ) : (
            <div className="flex flex-col space-y-4">
              {messages.map((msg) => (
                <ChatMessage key={msg.id} message={msg} />
              ))}
              {isTyping && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-start gap-3 max-w-[85%]"
                >
                  <div className="flex-shrink-0 mt-auto mb-6">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary shadow-md">
                      <Bot className="h-4 w-4 text-primary-foreground" />
                    </div>
                  </div>
                  
                  <div className="bg-card text-card-foreground border border-border/50 rounded-2xl rounded-tl-sm px-5 py-4 shadow-sm">
                    <div className="flex gap-1.5 items-center">
                      {[0, 1, 2].map((i) => (
                        <motion.span
                          key={i}
                          animate={{ y: [0, -4, 0] }}
                          transition={{
                            duration: 1,
                            repeat: Infinity,
                            delay: i * 0.15,
                            ease: "easeInOut"
                          }}
                          className="w-1.5 h-1.5 bg-primary/40 rounded-full"
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        <div className="px-6 py-6 bg-background border-t border-border/40">
          <ChatInput onSend={onSendMessage} disabled={isTyping} />
          <p className="text-[10px] text-muted-foreground/60 text-center mt-4 font-medium tracking-wide">
            EthioStudy assistant can make mistakes. Check important info.
          </p>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};