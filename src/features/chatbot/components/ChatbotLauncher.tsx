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
      {/* Tooltip Message - Professional card design */}
      {showTooltip && (
        <div className="flex items-center gap-3 animate-in slide-in-from-right-5 fade-in duration-300">
          <button 
            onClick={handleDismissTooltip}
            className="flex h-7 w-7 items-center justify-center rounded-full bg-white/90 dark:bg-gray-800/90 text-gray-500 dark:text-gray-400 hover:bg-white dark:hover:bg-gray-800 transition-all shadow-md flex-shrink-0 backdrop-blur-sm border border-gray-200 dark:border-gray-700"
            aria-label="Dismiss message"
          >
            <X className="h-3.5 w-3.5" />
          </button>
          
          <div 
            className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-xl p-4 max-w-[280px] cursor-pointer hover:shadow-2xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] backdrop-blur-sm bg-opacity-95 dark:bg-opacity-95"
            onClick={onClick}
          >
            <p className="text-sm text-gray-700 dark:text-gray-200 font-medium leading-relaxed">
              👋 Hi, I'm the new and improved EthioStudy Assistant. Ask me something
            </p>
          </div>
        </div>
      )}

      {/* Launcher Button - Modern floating action button */}
      <Button
        onClick={onClick}
        size="icon"
        className="h-14 w-14 rounded-full shadow-xl transition-all duration-300 hover:scale-110 active:scale-95 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white border-0 relative group"
        aria-label="Toggle Chatbot"
      >
        <div className="absolute inset-0 rounded-full bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
        {isOpen ? (
          <X className="h-6 w-6 relative z-10" />
        ) : (
          <div className="relative z-10">
            <MessageSquare className="h-6 w-6" />
            {unreadCount > 0 && (
              <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white ring-2 ring-white dark:ring-gray-900 animate-pulse">
                {unreadCount}
              </span>
            )}
          </div>
        )}
      </Button>
    </div>
  );
};