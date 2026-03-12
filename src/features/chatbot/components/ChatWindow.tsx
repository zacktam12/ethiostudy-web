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
        className="fixed bottom-5 right-24 z-50 w-[calc(100vw-3rem)] sm:w-[420px] h-[680px] max-h-[calc(100vh-4rem)] flex flex-col bg-white dark:bg-gray-900 rounded-2xl shadow-2xl overflow-hidden border border-gray-200 dark:border-gray-800"
      >
        {/* Header - Modern gradient design */}
        <div className="flex items-center justify-between px-5 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-700 dark:to-indigo-700 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
              <Bot className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-sm text-white flex items-center gap-2">
                EthioStudy AI
                <span className="flex items-center gap-1 text-[10px] bg-white/20 px-2 py-0.5 rounded-full">
                  <Sparkles className="h-3 w-3" />
                  Beta
                </span>
              </h3>
              <p className="text-[11px] text-white/80 mt-0.5 flex items-center gap-1">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                Online & Ready to help
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={onClearChat} 
              title="Start new chat"
              className="text-white/90 hover:text-white hover:bg-white/20 rounded-xl h-8 w-8 transition-all"
            >
              <PlusCircle className="h-4 w-4" />
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={onClose} 
              className="text-white/90 hover:text-white hover:bg-white/20 rounded-xl h-8 w-8 transition-all"
            >
              <X className="h-4.5 w-4.5" />
            </Button>
          </div>
        </div>

        {/* Messages Area - Clean, minimal design */}
        <div className="flex-1 overflow-y-auto w-full p-5 space-y-4 bg-gray-50 dark:bg-gray-900/50 scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-700">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg mb-4">
                <Bot className="h-8 w-8 text-white" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Welcome to EthioStudy AI</h4>
              <p className="text-sm text-gray-500 dark:text-gray-400 max-w-[250px]">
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
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-md">
                      <Bot className="h-4 w-4 text-white" />
                    </div>
                  </div>
                  
                  <div className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 rounded-2xl rounded-tl-sm px-5 py-4 shadow-sm">
                    <div className="flex gap-1.5 items-center">
                      {[0, 1, 2].map((i) => (
                        <motion.span
                          key={i}
                          animate={{ y: [0, -6, 0] }}
                          transition={{
                            duration: 0.8,
                            repeat: Infinity,
                            delay: i * 0.2,
                            ease: "easeInOut"
                          }}
                          className="w-2 h-2 bg-blue-500 dark:bg-blue-400 rounded-full"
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

        {/* Input Area - Clean border */}
        <div className="px-4 pt-3 pb-4 border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
          <ChatInput onSend={onSendMessage} disabled={isTyping} />
          <p className="text-[10px] text-gray-400 dark:text-gray-500 text-center mt-2">
            EthioStudy AI may make mistakes. Consider checking important information.
          </p>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};