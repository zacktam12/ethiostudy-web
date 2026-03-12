import { Paperclip, Send } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

interface ChatInputProps {
  onSend: (msg: string) => void;
  disabled?: boolean;
}

export const ChatInput = ({ onSend, disabled }: ChatInputProps) => {
  const [input, setInput] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!disabled && inputRef.current) {
      inputRef.current.focus();
    }
  }, [disabled]);

  const handleSend = () => {
    if (input.trim() && !disabled) {
      onSend(input);
      setInput('');
    }
  };

  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 relative flex items-center">
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSend()}
          placeholder="Type your message..."
          disabled={disabled}
          className="w-full bg-muted/40 border border-border/40 rounded-2xl py-4 pl-5 pr-14 text-[14px] focus:outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary/20 focus:bg-background transition-all disabled:opacity-50 disabled:cursor-not-allowed placeholder:text-muted-foreground/50 tracking-tight"
        />
        <button 
          onClick={handleSend}
          disabled={disabled || !input.trim()}
          className="absolute right-2.5 flex h-9 w-9 items-center justify-center rounded-[14px] bg-primary text-primary-foreground disabled:opacity-0 disabled:scale-90 hover:bg-primary/90 transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg shadow-primary/20"
          aria-label="Send message"
        >
          <Send className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};