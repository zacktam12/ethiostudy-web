"use client";

import { useEffect } from "react";

type ShortcutKey = string;

interface ShortcutOptions {
  altKey?: boolean;
  ctrlKey?: boolean;
  shiftKey?: boolean;
  metaKey?: boolean;
  preventDefault?: boolean;
  useCode?: boolean;
}

export function useKeyboardShortcut(
  key: ShortcutKey,
  callback: () => void,
  options: ShortcutOptions = {}
) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const {
        altKey = false,
        ctrlKey = false,
        shiftKey = false,
        metaKey = false,
        preventDefault = true,
        useCode = false,
      } = options;

      // Ignore shortcuts if the user is typing in an input, textarea, or contenteditable
      const target = event.target as HTMLElement;
      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable
      ) {
        return;
      }

      const keyMatch = useCode 
        ? event.code === key 
        : event.key.toLowerCase() === key.toLowerCase();

      if (
        keyMatch &&
        event.altKey === altKey &&
        event.ctrlKey === ctrlKey &&
        event.shiftKey === shiftKey &&
        event.metaKey === metaKey
      ) {
        if (preventDefault) {
          event.preventDefault();
        }
        callback();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [key, callback, options]);
}

// Global Shortcuts Configuration
export const GLOBAL_SHORTCUTS = {
  GO_TO_HOME: { key: "1", altKey: true },
  GO_TO_MY_COURSES: { key: "2", altKey: true },
  SKIP_TO_CONTENT: { key: "s", altKey: true },
};
