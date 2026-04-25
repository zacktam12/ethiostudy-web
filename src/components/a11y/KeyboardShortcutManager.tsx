"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useKeyboardShortcut, GLOBAL_SHORTCUTS } from "@/lib/keyboard-shortcuts";
import { useAnnouncer } from "@/components/a11y/Announcer";
import { KeyboardHelpModal } from "./KeyboardHelpModal";

export const KeyboardShortcutManager = () => {
  const router = useRouter();
  const { announce } = useAnnouncer();
  const [isHelpOpen, setIsHelpOpen] = useState(false);

  const openHelp = useCallback(() => {
    setIsHelpOpen(true);
    announce("Keyboard shortcuts help opened", "polite");
  }, [announce]);

  // Welcome announcement on load
  useEffect(() => {
    announce("EthioStudy Accessibility System is active. Use Alt+S to skip to content, Alt+1 for home, Alt+2 for your courses, and Alt+3 for profile.", "polite");
  }, [announce]);

  useKeyboardShortcut(
    GLOBAL_SHORTCUTS.GO_TO_HOME.key,
    () => {
      router.push("/");
      announce("Navigating to home page", "polite");
    },
    { altKey: GLOBAL_SHORTCUTS.GO_TO_HOME.altKey }
  );

  useKeyboardShortcut(
    GLOBAL_SHORTCUTS.GO_TO_MY_COURSES.key,
    () => {
      router.push("/my-learning");
      announce("Navigating to my courses", "polite");
    },
    { altKey: GLOBAL_SHORTCUTS.GO_TO_MY_COURSES.altKey }
  );

  useKeyboardShortcut(
    "3",
    () => {
      router.push("/profile");
      announce("Navigating to profile page", "polite");
    },
    { altKey: true }
  );

  useKeyboardShortcut(
    GLOBAL_SHORTCUTS.SKIP_TO_CONTENT.key,
    () => {
      const mainContent = document.getElementById("main-content");
      if (mainContent) {
        mainContent.focus();
        announce("Skipped to main content", "polite");
      }
    },
    { altKey: GLOBAL_SHORTCUTS.SKIP_TO_CONTENT.altKey }
  );

  useKeyboardShortcut(
    "L",
    () => {
      const logoutBtn = document.querySelector('[aria-label*="Log out"]') as HTMLElement;
      if (logoutBtn) {
        logoutBtn.click();
      } else {
        announce("To log out, open the user menu and select Log Out", "polite");
      }
    },
    { altKey: true, shiftKey: true } // Alt + Shift + L
  );

  useKeyboardShortcut(
    "Slash",
    openHelp,
    { shiftKey: true, useCode: true }
  );

  useKeyboardShortcut(
    "Slash",
    openHelp,
    { shiftKey: false, useCode: true }
  );

  return <KeyboardHelpModal isOpen={isHelpOpen} onClose={() => setIsHelpOpen(false)} />;
};
