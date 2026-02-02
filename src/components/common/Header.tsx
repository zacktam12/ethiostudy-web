"use client";

import Link from 'next/link';
import { Search, Loader2, Heart, Bell } from 'lucide-react';
import { usePathname } from 'next/navigation';
import Logo from './Logo';
import { useAuth } from '@/features/auth/hooks/useAuth';
import ProfileMenu from './ProfileMenu';

export default function Header() {
  const { user, isAuthenticated, isLoading, logout } = useAuth();
  const pathname = usePathname();
  const isInstructor = user?.role === 'instructor' || user?.role === 'admin';
  const isInstructorView = isInstructor && pathname?.startsWith('/dashboard/teacher');

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 text-secondary-foreground/80 text-md font-medium">
      <div className="mx-auto px-2 sm:px-4 lg:px-6">
        <div className="flex h-18 items-center justify-between gap-10">
          <div className="flex items-center gap-10 flex-1">
            <Link href="/" className="flex items-center space-x-2 shrink-0">
              {!isInstructorView && <Logo />}
            </Link>

            
            
            <div className={`hidden md:flex relative max-w-xl w-full ${isInstructorView ? 'invisible' : ''}`}>
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <input
                placeholder="Search for anything"
                className="h-10 w-90 rounded-full border border-input bg-transparent px-3 py-1 pl-10 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            {!isInstructorView && (
                <Link href="/programs" className="transition-colors hover:bg-muted px-3 py-2 rounded-md">
                  Programs
                </Link>
            )}
            {!isLoading && !isAuthenticated && (
              <nav className="hidden md:flex items-center gap-1 text-sm font-medium">
                
                <Link href="/teach" className="transition-colors hover:bg-muted px-3 py-2 rounded-md">
                  Become an Expert
                </Link>
              </nav>
            )}
            
            <div className="flex items-center gap-2">
              {isLoading ? (
                 <Loader2 className="h-4 w-4 animate-spin" />
              ) : isAuthenticated && user ? (
                <>
                  <nav className="hidden md:flex items-center">
                     {isInstructorView ? (
                        <Link href="/dashboard/student" className="transition-colors whitespace-nowrap hover:bg-muted px-3 py-2 rounded-md">
                          Student
                        </Link>
                     ) : (
                        <Link href="/teach" className="transition-colors whitespace-nowrap hover:bg-muted px-3 py-2 rounded-md">
                          Instructor
                        </Link>
                     )}
                     {!isInstructorView && (
                       <Link href="/dashboard/my-learning" className="transition-colors hover:bg-muted px-3 py-2 rounded-md whitespace-nowrap">
                         My learning
                       </Link>
                     )}
                  </nav>

                  <div className="hidden md:flex items-center gap-1 text-muted-foreground">
                      {!isInstructorView && (
                          <button className="hover:bg-muted px-3 py-2 rounded-md cursor-pointer">
                            <Heart className="h-5 w-5" />
                            <span className="sr-only">Wishlist</span>
                          </button>
                      )}
                      <button className="hover:bg-muted px-3 py-2 rounded-md relative cursor-pointer">
                        <Bell className="h-5 w-5" />
                         <span className="absolute top-1.5 right-2.5 h-2.5 w-2.5 rounded-full bg-blue-600" />
                        <span className="sr-only">Notifications</span>
                      </button>
                  </div>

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
