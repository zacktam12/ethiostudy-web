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
      <div className={`flex gap-3 max-w-[95%] items-end ${isUser ? 'flex-row-reverse self-end' : 'flex-row self-start'}`}>
        {/* Avatar - Only for bot */}
        {!isUser && (
          <div className="flex-shrink-0 mb-6">
            <div className="flex h-8 w-8 items-center justify-center rounded-2xl bg-primary/5 border border-primary/10 shadow-sm transition-colors">
              <Bot className="h-4.5 w-4.5 text-primary" />
            </div>
          </div>
        )}

        {/* Bubble - Refined, minimalist design */}
        <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} ${isUser ? '' : 'max-w-[calc(100%-3rem)]'}`}>
          <div
            className={`px-5 py-3.5 text-[14px] shadow-sm transition-all duration-300 ${
              isUser
                ? 'bg-primary/10 text-foreground rounded-[20px] rounded-br-[4px] border border-primary/20'
                : 'bg-card text-card-foreground border border-border/60 rounded-[20px] rounded-tl-[4px]'
            }`}
          >
            {isUser ? (
              <div className="whitespace-pre-wrap leading-relaxed tracking-tight">{message.content}</div>
            ) : (
              <div className="prose prose-sm dark:prose-invert max-w-none prose-p:leading-relaxed prose-p:mb-2 prose-p:last:mb-0 prose-ul:my-2 prose-li:my-1 prose-strong:text-foreground prose-strong:font-bold prose-a:text-primary prose-a:underline prose-a:underline-offset-4 prose-a:decoration-primary/30 hover:prose-a:decoration-primary transition-all">
                <ReactMarkdown 
                  remarkPlugins={[remarkGfm]}
                  components={{
                    p: ({ node, ...props }) => <p className="mb-2 last:mb-0 leading-relaxed" {...props} />,
                    ul: ({ node, ...props }) => <ul className="list-disc ml-5 mb-2 space-y-1.5" {...props} />,
                    ol: ({ node, ...props }) => <ol className="list-decimal ml-5 mb-2 space-y-1.5" {...props} />,
                    li: ({ node, ...props }) => <li className="mb-0.5 pl-1" {...props} />,
                    strong: ({ node, ...props }) => <strong className="font-bold text-foreground" {...props} />,
                    a: ({ node, ...props }) => (
                      <a 
                        className="text-primary underline decoration-primary/20 underline-offset-4 hover:decoration-primary hover:text-primary/90 transition-all font-medium" 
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
          
          {/* Timestamp - Discrete */}
          <div className="flex items-center gap-2 mt-2 px-1">
            <span className="text-[10px] text-muted-foreground/50 font-medium tracking-wider uppercase">
              {formattedTime}
            </span>
            {isUser && (
              <span className="text-[10px] text-emerald-500/60 flex items-center">
                <Check className="h-3 w-3" />
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};