"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { User } from "../types";
import { useAuth } from "../hooks/useAuth";
import { useRouter, usePathname } from "next/navigation";

export type ViewMode = 'student' | 'teacher' | 'admin';

interface ViewModeContextType {
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  getHomeRoute: () => string;
}

const ViewModeContext = createContext<ViewModeContextType | undefined>(undefined);

export function ViewModeProvider({ children }: { children: React.ReactNode }) {
  const { user, isAuthenticated } = useAuth();
  const [viewMode, setViewModeState] = useState<ViewMode>('student');
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedMode = localStorage.getItem('viewMode') as ViewMode;
      let newMode: ViewMode = 'student';

      if (pathname?.startsWith('/admin')) {
        newMode = 'admin';
      } else if (pathname?.startsWith('/instructor')) {
        newMode = 'teacher';
      } else if (pathname?.startsWith('/student')) {
        newMode = 'student';
      } else if (storedMode && ['student', 'teacher', 'admin'].includes(storedMode)) {
        if (storedMode === 'admin' && user?.role !== 'ADMIN') {
          newMode = 'student';
        } else if (storedMode === 'teacher' && !['TEACHER', 'INSTRUCTOR', 'ADMIN'].includes(user?.role || '')) {
          newMode = 'student';
        } else {
          newMode = storedMode;
        }
      }

      setViewModeState(newMode);
    }
  }, [user, pathname]);

  const setViewMode = (mode: ViewMode) => {
    setViewModeState(mode);
    if (typeof window !== 'undefined') {
      localStorage.setItem('viewMode', mode);
    }
  };

  const getHomeRoute = () => {
    if (!isAuthenticated || !user) return "/";
    
    if (viewMode === 'admin' && user.role === 'ADMIN') return "/admin";
    
    if (viewMode === 'teacher' && ['TEACHER', 'INSTRUCTOR', 'ADMIN'].includes(user.role)) {
        return "/instructor";
    }

    // Default to student dashboard
    return "/student";
  };

  return (
    <ViewModeContext.Provider value={{ viewMode, setViewMode, getHomeRoute }}>
      {children}
    </ViewModeContext.Provider>
  );
}

export function useViewMode() {
  const context = useContext(ViewModeContext);
  if (context === undefined) {
    throw new Error("useViewMode must be used within a ViewModeProvider");
  }
  return context;
}
