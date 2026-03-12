import { Bot, User, Check, Clock } from 'lucide-react';
import { Message } from '../types';
import { useAuth } from '@/features/auth/hooks/useAuth';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { motion } from 'framer-motion';

export const ChatMessage = ({ message }: { message: Message }) => {
  const isUser = message.role === 'user';
  const { user } = useAuth();
  
  const formattedTime = message.timestamp.toLocaleTimeString([], { 
    hour: '2-digit', 
    minute: '2-digit',
    hour12: true 
  });

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex w-full ${isUser ? 'justify-end' : 'justify-start'}`}
    >
      <div className={`flex gap-3 max-w-[85%] ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
        {/* Avatar - Modern design */}
        <div className="flex-shrink-0 mt-auto mb-6">
          {isUser ? (
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-gray-700 to-gray-900 dark:from-gray-600 dark:to-gray-800 text-white text-xs font-semibold shadow-md ring-2 ring-white dark:ring-gray-800">
              {user?.firstName?.[0]?.toUpperCase() || user?.email?.[0]?.toUpperCase() || 'U'}
            </div>
          ) : (
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-md">
              <Bot className="h-4 w-4 text-white" />
            </div>
          )}
        </div>

        {/* Bubble - Clean, modern design */}
        <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
          <div
            className={`px-5 py-3.5 text-sm shadow-sm transition-all ${
              isUser
                ? 'bg-gradient-to-br from-blue-600 to-indigo-600 text-white rounded-2xl rounded-br-none'
                : 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 rounded-2xl rounded-tl-none'
            }`}
          >
            {isUser ? (
              <div className="whitespace-pre-wrap leading-relaxed">{message.content}</div>
            ) : (
              <div className="prose prose-sm dark:prose-invert max-w-none prose-p:leading-relaxed prose-p:mb-2 prose-p:last:mb-0 prose-ul:my-1 prose-li:my-0.5 prose-strong:text-blue-600 dark:prose-strong:text-blue-400 prose-a:text-blue-600 dark:prose-a:text-blue-400 prose-a:no-underline hover:prose-a:underline">
                <ReactMarkdown 
                  remarkPlugins={[remarkGfm]}
                  components={{
                    p: ({ node, ...props }) => <p className="mb-2 last:mb-0 leading-relaxed" {...props} />,
                    ul: ({ node, ...props }) => <ul className="list-disc ml-4 mb-2 space-y-1" {...props} />,
                    ol: ({ node, ...props }) => <ol className="list-decimal ml-4 mb-2 space-y-1" {...props} />,
                    li: ({ node, ...props }) => <li className="mb-0.5" {...props} />,
                    strong: ({ node, ...props }) => <strong className="font-semibold" {...props} />,
                    a: ({ node, ...props }) => (
                      <a 
                        className="text-blue-600 dark:text-blue-400 underline decoration-1 underline-offset-2 hover:text-blue-700 dark:hover:text-blue-300 transition-colors" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        {...props} 
                      />
                    ),
                  }}
                >
                  {message.content}
                </ReactMarkdown>
              </div>
            )}
          </div>
          
          {/* Timestamp with status */}
          <div className="flex items-center gap-1.5 mt-1.5 px-1">
            <span className="text-[10px] text-gray-500 dark:text-gray-400 font-medium">
              {formattedTime}
            </span>
            {isUser && (
              <span className="text-[10px] text-gray-400 dark:text-gray-500 flex items-center">
                <Check className="h-3 w-3" />
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};