"use client";

import React from "react";
import { useAnnouncer } from "./Announcer";

export const SkipToContent = () => {
  const { announce } = useAnnouncer();

  return (
    <a
      href="#main-content"
      onFocus={() => announce("Skip to main content link focused", "polite")}
      className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-md focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
    >
      Skip to content
    </a>
  );
};
