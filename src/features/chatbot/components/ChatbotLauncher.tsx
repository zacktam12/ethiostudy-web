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
    // Determine if we should show the tooltip
    // For example, show it a few seconds after mounting if not opened
    const timer = setTimeout(() => {
      if (!isOpen) {
        setShowTooltip(true);
      }
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isOpen) {
      setShowTooltip(false);
    }
  }, [isOpen]);

  const handleDismissTooltip = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowTooltip(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-4">
      {/* Tooltip Message */}
      {showTooltip && (
        <div className="flex items-center gap-2 tw-animate-in tw-slide-in-from-right-10 tw-fade-in duration-500">
          <button 
            onClick={handleDismissTooltip}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-500 text-white hover:bg-slate-600 transition-colors shadow-md flex-shrink-0"
            aria-label="Dismiss message"
          >
            <X className="h-4 w-4" />
          </button>
          
          <div 
            className="bg-muted border border-border rounded-lg shadow-xl p-4 max-w-[260px] cursor-pointer hover:shadow-2xl transition-shadow"
            onClick={onClick}
          >
            <p className="text-sm text-foreground font-medium leading-relaxed">
              Hi, I'm the new and improved EthioStudy Assistant. Ask me something
            </p>
          </div>
        </div>
      )}

      {/* Launcher Button */}
      <Button
        onClick={onClick}
        size="icon"
        className="h-14 w-14 rounded-full shadow-xl transition-all hover:scale-105 bg-primary hover:bg-primary/90 text-primary-foreground border-0"
        aria-label="Toggle Chatbot"
      >
        {isOpen ? (
          <X className="h-6 w-6" />
        ) : (
          <div className="relative">
            <MessageSquare className="h-6 w-6" />
            {unreadCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white border-2 border-white dark:border-gray-900 pointer-events-none">
                {unreadCount}
              </span>
            )}
          </div>
        )}
      </Button>
    </div>
  );
};
