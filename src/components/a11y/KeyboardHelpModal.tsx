"use client";

import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

interface KeyboardHelpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const KeyboardHelpModal = ({ isOpen, onClose }: KeyboardHelpModalProps) => {
  const shortcutGroups = [
    {
      title: "Global Navigation",
      shortcuts: [
        { keys: ["Alt", "1"], description: "Go to Home" },
        { keys: ["Alt", "2"], description: "Go to My Learning" },
        { keys: ["Alt", "S"], description: "Skip to main content" },
        { keys: ["?"], description: "Show this help modal" },
      ],
    },
    {
      title: "General Interaction",
      shortcuts: [
        { keys: ["Tab"], description: "Next focusable element" },
        { keys: ["Shift", "Tab"], description: "Previous focusable element" },
        { keys: ["Enter"], description: "Activate link or button" },
        { keys: ["Space"], description: "Activate button or toggle" },
        { keys: ["Esc"], description: "Close modal or menu" },
      ],
    },
    {
      title: "Video Player (When Focused)",
      shortcuts: [
        { keys: ["Space"], description: "Play / Pause" },
        { keys: ["K"], description: "Play / Pause" },
        { keys: ["M"], description: "Mute / Unmute" },
        { keys: ["F"], description: "Toggle Fullscreen" },
        { keys: ["←", "→"], description: "Seek backward/forward 5s" },
        { keys: ["↑", "↓"], description: "Increase / Decrease volume" },
      ],
    },
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Keyboard Shortcuts</DialogTitle>
          <DialogDescription>
            Use these shortcuts to navigate EthioStudy quickly.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-6 max-h-[60vh] overflow-y-auto pr-2">
          {shortcutGroups.map((group) => (
            <div key={group.title} className="space-y-3">
              <h4 className="text-sm font-bold text-primary uppercase tracking-wider">
                {group.title}
              </h4>
              <div className="grid gap-3">
                {group.shortcuts.map((shortcut) => (
                  <div
                    key={shortcut.description}
                    className="flex items-center justify-between text-sm"
                  >
                    <span className="text-muted-foreground">
                      {shortcut.description}
                    </span>
                    <div className="flex gap-1">
                      {shortcut.keys.map((key) => (
                        <kbd
                          key={key}
                          className="px-2 py-1 text-xs font-semibold text-foreground bg-muted border border-border rounded shadow-sm"
                        >
                          {key}
                        </kbd>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
};
