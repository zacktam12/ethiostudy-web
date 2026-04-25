import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { QueryProvider } from "@/components/providers/QueryProvider";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { Toaster } from "@/components/ui/sonner";
import { ChatbotWidget } from "@/features/chatbot/components/ChatbotWidget";
import { AnnouncerProvider } from "@/components/a11y/Announcer";
import { SkipToContent } from "@/components/a11y/SkipToContent";
import { KeyboardShortcutManager } from "@/components/a11y/KeyboardShortcutManager";

import { ViewModeProvider } from "@/features/auth/context/ViewModeContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "EthioStudy",
  description: "EthioStudy - The best online learning platform for in Ethiopia",
  icons: {
    icon: "/logo.png",
  },
};



export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <AnnouncerProvider>
          <QueryProvider>
            <ViewModeProvider>
              <ThemeProvider
                attribute="class"
                defaultTheme="system"
                enableSystem
                disableTransitionOnChange
                themes={["light", "dark", "emerald"]}
              >
                <SkipToContent />
                <KeyboardShortcutManager />
                <main 
                  id="main-content" 
                  className="flex-1 flex flex-col outline-none focus-visible:ring-4 focus-visible:ring-primary focus-visible:ring-inset" 
                  tabIndex={-1}
                  role="main"
                  aria-label="Main Content"
                >
                  {children}
                </main>
                <Toaster />
                <ChatbotWidget />
              </ThemeProvider>
            </ViewModeProvider>
          </QueryProvider>
        </AnnouncerProvider>
      </body>
    </html>
  );
}
