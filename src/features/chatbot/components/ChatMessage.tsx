import { Bot } from 'lucide-react';
import { Message } from '../types';
import { useAuth } from '@/features/auth/hooks/useAuth';

export const ChatMessage = ({ message }: { message: Message }) => {
  const isUser = message.role === 'user';
  const { user } = useAuth();
  
  const formattedTime = message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <div className={`flex w-full ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`flex gap-2 max-w-[85%] ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
        {/* Avatar */}
        <div className="flex-shrink-0 mt-auto mb-5">
          {isUser ? (
             <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-[10px] font-bold">
               {user?.firstName?.[0] || 'U'}
             </div>
          ) : (
             <div className="flex h-8 w-8 items-center justify-center rounded-full bg-card border border-border shadow-sm">
               <Bot className="h-4 w-4 text-primary" />
             </div>
          )}
        </div>

        {/* Bubble */}
        <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
          <div
            className={`px-4 py-3 text-sm shadow-sm whitespace-pre-wrap ${
              isUser
                ? 'bg-primary text-primary-foreground rounded-2xl rounded-br-sm'
                : 'bg-card text-card-foreground border border-border rounded-2xl rounded-bl-sm'
            }`}
          >
            {message.content}
          </div>
          <span className="text-[10px] mt-1 text-muted-foreground px-1">
            {isUser ? `${user?.firstName || 'User'} • ${formattedTime}` : `AI Assistant • ${formattedTime}`}
          </span>
        </div>
      </div>
    </div>
  );
};
