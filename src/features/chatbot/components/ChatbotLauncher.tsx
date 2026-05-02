import { MessageSquare, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState, useEffect } from 'react';

interface ChatbotLauncherProps {
  isOpen: boolean;
  onClick: () => void;
  unreadCount?: number;
}

export const ChatbotLauncher = ({ isOpen, onClick, unreadCount = 0 }: ChatbotLauncherProps) => {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Check if user has already dismissed the tooltip in this session
    const hasSeenTooltip = localStorage.getItem('ethiostudy_chatbot_tooltip_seen');
    
    if (hasSeenTooltip) return;

    const timer = setTimeout(() => {
      if (!isOpen) {
        setShowTooltip(true);
      }
    }, 3000);
    return () => clearTimeout(timer);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      setShowTooltip(false);
      localStorage.setItem('ethiostudy_chatbot_tooltip_seen', 'true');
    }
  }, [isOpen]);

  const handleDismissTooltip = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowTooltip(false);
    localStorage.setItem('ethiostudy_chatbot_tooltip_seen', 'true');
  };

  return (
    <div className="fixed sm:bottom-6 sm:right-6 bottom-10 right-1 z-50 flex items-center gap-4">
      {showTooltip && (
        <div className="flex items-center gap-3 animate-in slide-in-from-right-5 fade-in duration-500">
          <button 
            onClick={handleDismissTooltip}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-background/80 text-muted-foreground hover:text-foreground transition-all shadow-sm border border-border backdrop-blur-md"
            aria-label="Dismiss message"
          >
            <X className="h-4 w-4" />
          </button>
          
          <div 
            className="bg-card/90 border border-border rounded-2xl shadow-2xl p-4 max-w-[280px] cursor-pointer hover:shadow-primary/5 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] backdrop-blur-md"
            onClick={onClick}
          >
            <p className="text-[13px] text-foreground font-medium leading-relaxed tracking-tight">
              Hi there! I'm the EthioStudy Assistant. How can I help you today?
            </p>
          </div>
        </div>
      )}

      <button
        onClick={onClick}
        className="h-14 w-14 rounded-full shadow-2xl transition-all duration-500 hover:scale-110 active:scale-95 bg-background border border-border flex items-center justify-center relative group overflow-hidden"
        aria-label="Toggle Chatbot"
      >
        <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        {isOpen ? (
          <X className="h-6 w-6 text-foreground relative z-10 transition-transform duration-500 rotate-0 group-hover:rotate-90" />
        ) : (
          <div className="relative z-10">
            <MessageSquare className="h-6 w-6 text-primary" />
            {unreadCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground ring-4 ring-background animate-pulse shadow-sm">
                {unreadCount}
              </span>
            )}
          </div>
        )}
      </button>
    </div>
  );
};
