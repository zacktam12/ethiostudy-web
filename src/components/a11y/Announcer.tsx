"use client";

import React, { createContext, useContext, useState, useCallback, useEffect } from "react";

type AnnouncementMode = "polite" | "assertive";

interface AnnouncerContextType {
  announce: (message: string, mode?: AnnouncementMode) => void;
}

const AnnouncerContext = createContext<AnnouncerContextType | undefined>(undefined);

export const useAnnouncer = () => {
  const context = useContext(AnnouncerContext);
  if (!context) {
    throw new Error("useAnnouncer must be used within an AnnouncerProvider");
  }
  return context;
};

export const AnnouncerProvider = ({ children }: { children: React.ReactNode }) => {
  const [politeMessage, setPoliteMessage] = useState("");
  const [assertiveMessage, setAssertiveMessage] = useState("");

  const announce = useCallback((message: string, mode: AnnouncementMode = "polite") => {
    if (mode === "assertive") {
      setAssertiveMessage("");
      // Small timeout to ensure the change is detected if the same message is repeated
      setTimeout(() => setAssertiveMessage(message), 50);
    } else {
      setPoliteMessage("");
      setTimeout(() => setPoliteMessage(message), 50);
    }
  }, []);

  // Clear messages after a delay to keep the DOM clean
  useEffect(() => {
    if (politeMessage) {
      const timer = setTimeout(() => setPoliteMessage(""), 5000);
      return () => clearTimeout(timer);
    }
  }, [politeMessage]);

  useEffect(() => {
    if (assertiveMessage) {
      const timer = setTimeout(() => setAssertiveMessage(""), 5000);
      return () => clearTimeout(timer);
    }
  }, [assertiveMessage]);

  return (
    <AnnouncerContext.Provider value={{ announce }}>
      {children}
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
      >
        {politeMessage}
      </div>
      <div
        role="alert"
        aria-live="assertive"
        aria-atomic="true"
        className="sr-only"
      >
        {assertiveMessage}
      </div>
    </AnnouncerContext.Provider>
  );
};
