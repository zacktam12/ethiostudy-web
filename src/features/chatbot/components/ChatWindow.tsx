import { Bot, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ChatMessage } from './ChatMessage';
import { ChatInput } from './ChatInput';
import { Message } from '../types';

interface ChatWindowProps {
  isOpen: boolean;
  onClose: () => void;
  messages: Message[];
  isTyping: boolean;
  onSendMessage: (msg: string) => void;
  messagesEndRef: React.RefObject<HTMLDivElement | null>;
}

export const ChatWindow = ({
  isOpen,
  onClose,
  messages,
  isTyping,
  onSendMessage,
  messagesEndRef
}: ChatWindowProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed bottom-5 right-24 z-50 w-[calc(100vw-3rem)] sm:w-[430px] h-[700px] max-h-[calc(100vh-4rem)] flex flex-col bg-sidebar rounded-sm shadow-2xl overflow-hidden tw-animate-in tw-slide-in-from-bottom-5 tw-fade-in duration-300">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-4 bg-primary/20 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
            <Bot className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-sm leading-tight text-foreground">EthioStudy AI</h3>
            <p className="text-[11px] text-muted-foreground mt-0.5">Online & Ready to help</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" onClick={onClose} className="text-muted-foreground hover:bg-muted hover:text-foreground rounded-full h-8 w-8 transition-colors">
            <X className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto w-full p-4 space-y-4 bg-sidebar/10">
        <div className="flex flex-col space-y-4">
          {messages.map((msg) => (
            <ChatMessage key={msg.id} message={msg} />
          ))}
          {isTyping && (
            <div className="flex items-end gap-2">
             <div className="flex-shrink-0 mb-5">
               <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white border shadow-sm dark:bg-gray-800 dark:border-gray-700">
                 <Bot className="h-4 w-4 text-primary" />
               </div>
             </div>
             
             <div className="bg-card border border-border rounded-2xl rounded-bl-sm px-4 py-3 flex items-center justify-center h-10 shadow-sm mb-5">
               <div className="flex gap-1.5 items-center">
                 <span className="w-1.5 h-1.5 bg-foreground/50 rounded-full tw-animate-bounce [animation-delay:-0.3s]"></span>
                 <span className="w-1.5 h-1.5 bg-foreground/50 rounded-full tw-animate-bounce [animation-delay:-0.15s]"></span>
                 <span className="w-1.5 h-1.5 bg-foreground/50 rounded-full tw-animate-bounce"></span>
               </div>
             </div>
            </div>
          )}
          <div ref={messagesEndRef} className="h-1" />
        </div>
      </div>

      {/* Input Area */}
      <div className="px-3 pt-3 pb-2 border-t border-border bg-sidebar">
         <ChatInput onSend={onSendMessage} disabled={isTyping} />
      </div>
    </div>
  );
};
