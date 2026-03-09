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
    // If we've just re-enabled the input (AI stopped typing), auto-focus it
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
    <div className="flex items-center gap-2 pb-2">
      <div className="flex-1 relative flex items-center">
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Type your message..."
          disabled={disabled}
          className="w-full bg-muted/40 border border-border rounded-sm py-3 pl-4 pr-12 text-sm focus:outline-none focus:ring-1 focus:ring-primary focus:bg-background transition-all disabled:opacity-50"
        />
        <button 
          onClick={handleSend}
          disabled={disabled || !input.trim()}
          className="absolute right-1 flex flex-shrink-0 h-8 w-8 items-center justify-center rounded-full bg-transparent text-primary disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary/10 transition-transform hover:scale-105 active:scale-95"
          aria-label="Send message"
        >
          <Send className="h-3.5 w-3.5 ml-0.5" />
        </button>
      </div>
    </div>
  );
};
