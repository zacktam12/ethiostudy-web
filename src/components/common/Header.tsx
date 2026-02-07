"use client";

import { Suspense } from 'react';

import Link from 'next/link';
import { Search, Loader2, Heart, Bell } from 'lucide-react';
import { usePathname } from 'next/navigation';
import Logo from './Logo';
import { SearchInput } from './SearchInput';
import { useAuth } from '@/features/auth/hooks/useAuth';
import ProfileMenu from './ProfileMenu';
import { ModeToggle } from './ThemeToggle';

export default function Header() {
  const { user, isAuthenticated, isLoading, logout } = useAuth();
  const pathname = usePathname();
  const isInstructorView = pathname?.startsWith('/instructor') || pathname?.startsWith('/admin');
  const userRole = (user?.role || '').toString().toUpperCase();
  const isAdmin = userRole === 'ADMIN';
  const isInstructor = userRole === 'INSTRUCTOR' || userRole === 'TEACHER' || isAdmin;
  const getLogoHref = () => {
    if (!isAuthenticated || !user) return "/";
    const role = (user.role || '').toUpperCase();
    if (role === 'ADMIN') return "/admin";
    if (role === 'INSTRUCTOR' || role === 'TEACHER') return "/instructor";
    if (role === 'STUDENT') return "/student";
    return "/";
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-muted/95 backdrop-blur supports-[backdrop-filter]:bg-muted/30 text-secondary-foreground/80 text-md font-medium">
      <div className="mx-auto px-2 sm:px-4 lg:px-6">
        <div className="flex h-18 items-center justify-between gap-10">
          <div className="flex items-center gap-10 flex-1">
            <Link href={getLogoHref()} className="flex items-center space-x-2 shrink-0">
              {!isInstructorView && <Logo />}
            </Link>

            
            
            <div className={`hidden md:flex relative max-w-xl w-full ${isInstructorView ? 'invisible' : ''}`}>
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Suspense fallback={<div className="w-full h-10" />}>
                <SearchInput />
              </Suspense>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <ModeToggle />
            {!isInstructorView && (
                <Link href="/courses" className="transition-colors hover:bg-muted px-3 py-2 rounded-md">
                  Programs
                </Link>
            )}
            {!isLoading && !isAuthenticated && (
              <nav className="hidden md:flex items-center gap-1 text-sm font-medium">
                
                <Link href="/teacher-apply" className="transition-colors hover:bg-muted px-3 py-2 rounded-md">
                  Teach on EthioStudy
                </Link>
              </nav>
            )}
            
            <div className="flex items-center gap-2">
              {isLoading ? (
                 <Loader2 className="h-4 w-4 animate-spin" />
              ) : isAuthenticated && user ? (
                <>
                  <nav className="hidden md:flex items-center">
                     {!isAdmin && (
                        <>
                           {isInstructorView ? (
                              <Link href="/student" className="transition-colors whitespace-nowrap hover:bg-muted px-3 py-2 rounded-md">
                                Student
                              </Link>
                           ) : (
                              <Link href={isInstructor ? "/instructor" : "/teacher-apply"} className="transition-colors whitespace-nowrap hover:bg-muted px-3 py-2 rounded-md">
                                {isInstructor ? "Instructor" : "Become an Expert"}
                              </Link>
                           )}
                           {!isInstructorView && (
                             <Link href="/my-learning" className="transition-colors hover:bg-muted px-3 py-2 rounded-md whitespace-nowrap">
                               My learning
                             </Link>
                           )}
                        </>
                     )}
                  </nav>

                  <div className="hidden md:flex items-center gap-1 text-muted-foreground">
                      {!isInstructorView && !isAdmin && (
                          <Link href="/wishlist" className="hover:bg-muted px-3 py-2 rounded-md cursor-pointer">
                            <Heart className="h-5 w-5" />
                            <span className="sr-only">Wishlist</span>
                          </Link>
                      )}
                      <Link href="/notifications" className="hover:bg-muted px-3 py-2 rounded-md relative cursor-pointer">
                        <Bell className="h-5 w-5" />
                         <span className="absolute top-1.5 right-2.5 h-2.5 w-2.5 rounded-full bg-blue-600" />
                        <span className="sr-only">Notifications</span>
                      </Link>
                  </div>

                  {/* Separator */}
                  <div className="hidden md:block h-8 w-px bg-border/60 mx-2" />

<ProfileMenu user={user} logout={logout} />
                </>
              ) : (
                <>
                  <Link 
                    href="/auth/login" 
                    className="text-sm font-medium hover:text-primary cursor-pointer hover:bg-muted px-5 py-2 rounded-md mr-3"
                  >
                    Sign In
                  </Link>
                  <Link 
                    href="/auth/register" 
                    className="rounded-md cursor-pointer bg-foreground px-4 py-2 text-sm font-medium text-background shadow hover:bg-foreground/90 whitespace-nowrap"
                  >
                    Join Now
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
