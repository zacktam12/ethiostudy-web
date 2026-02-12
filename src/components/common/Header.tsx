"use client";

import { Suspense } from 'react';
import Link from 'next/link';
import { Search, Loader2, Heart, Bell } from 'lucide-react';
import { usePathname } from 'next/navigation';
import Logo from './Logo';
import { SearchInput } from './SearchInput';
import { useAuth } from '@/features/auth/hooks/useAuth';
import ProfileMenu from './ProfileMenu';
import { useNotifications } from '@/features/notifications/hooks/useNotifications';
import { ModeToggle } from './ThemeToggle';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useViewMode } from '@/features/auth/context/ViewModeContext';


export default function Header() {
  const { user, isAuthenticated, isLoading, logout } = useAuth();
  const { viewMode, setViewMode, getHomeRoute } = useViewMode();
  const { unreadCount } = useNotifications();
  const pathname = usePathname();
  // isInstructorView logic now depends on path or viewMode, but let's keep path check for UI layout
  const isInstructorView = pathname?.startsWith('/instructor') || pathname?.startsWith('/admin'); 
  const userRole = (user?.role || '').toString().toUpperCase();
  const isAdmin = userRole === 'ADMIN';
  const isInstructor = userRole === 'INSTRUCTOR' || userRole === 'TEACHER' || isAdmin;

  const logoHref = getHomeRoute();


  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="w-full px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        
        {/* Left Section: Logo & Search */}
        <div className="flex items-center gap-8 md:gap-10 flex-1">
          <Link href={logoHref} className="flex items-center space-x-2 shrink-0 transition-opacity hover:opacity-90">
            {!isInstructorView && <Logo />}
          </Link>

          <div className={`hidden md:flex relative max-w-sm w-full ${isInstructorView ? 'invisible' : ''}`}>
             <Suspense fallback={<div className="w-full h-10 bg-muted/50 rounded-md animate-pulse" />}>
                <SearchInput />
             </Suspense>
          </div>
        </div>

        {/* Right Section: Navigation & Actions */}
        <div className="flex items-center gap-2 md:gap-4">
            {/* Desktop Navigation Links */}
            {!isInstructorView && (
                <div className="hidden md:flex items-center gap-1 mr-2">
                    <Button variant="ghost" asChild className="text-muted-foreground hover:text-foreground">
                        <Link href="/courses">Programs</Link>
                    </Button>
                    {!isLoading && !isAuthenticated && (
                        <Button variant="ghost" asChild className="text-muted-foreground hover:text-foreground">
                            <Link href="/teacher-apply">Teach on EthioStudy</Link>
                        </Button>
                    )}
                </div>
            )}

            {/* User Actions */}
            <div className="flex items-center gap-1">
                {isLoading ? (
                    <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
                ) : isAuthenticated && user ? (
                    <>
                        <div className="hidden md:flex items-center gap-1">
                             {!isAdmin && (
                                <>
                                   {isInstructorView ? (
                                      <Button variant="ghost" asChild className="text-muted-foreground hover:text-foreground" onClick={() => setViewMode('student')}>
                                        <Link href="/student">Student</Link>
                                      </Button>
                                   ) : (
                                      <Button variant="ghost" asChild className="text-muted-foreground hover:text-foreground" onClick={() => setViewMode('teacher')}>
                                        <Link href={isInstructor ? "/instructor" : "/teacher-apply"}>
                                            {isInstructor ? "Instructor" : "Become an Expert"}
                                        </Link>
                                      </Button>
                                   )}
                                   {!isInstructorView && (
                                     <Button variant="ghost" asChild className="text-muted-foreground hover:text-foreground">
                                        <Link href="/my-learning">My Learning</Link>
                                     </Button>
                                   )}
                                </>
                             )}
                             
                             <ModeToggle />

                             {!isInstructorView && !isAdmin && (
                                <Button variant="ghost" size="icon" asChild className="relative">
                                    <Link href="/wishlist">
                                        <Heart className="h-5 w-5" />
                                        <span className="sr-only">Wishlist</span>
                                    </Link>
                                </Button>
                             )}

                             <Button variant="ghost" size="icon" asChild className="relative">
                                <Link href="/notifications">
                                    <Bell className="h-5 w-5" />
                                    {unreadCount > 0 && (
                                        <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-blue-600 ring-2 ring-background animate-pulse" />
                                    )}
                                    <span className="sr-only">Notifications</span>
                                </Link>
                             </Button>
                        </div>
                        
                        {/* Mobile: Only show ModeToggle and Profile, hide others behind menu or separate implementation */}
                        <div className="md:hidden flex items-center gap-2">
                             <ModeToggle />
                        </div>

                        <div className="pl-2 border-l ml-1">
                            <ProfileMenu user={user} logout={logout} />
                        </div>
                    </>
                ) : (
                    <div className="flex items-center gap-2">
                        <ModeToggle />
                        <div className="hidden sm:flex items-center gap-2">
                            <Button variant="ghost" asChild>
                                <Link href="/auth/login">Sign In</Link>
                            </Button>
                            <Button asChild>
                                <Link href="/auth/register">Join Now</Link>
                            </Button>
                        </div>
                    </div>
                )}
            </div>
        </div>
      </div>
    </header>
  );
}
