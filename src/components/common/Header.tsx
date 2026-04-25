"use client";

import { Suspense } from 'react';
import Link from 'next/link';
import { Loader2, Heart, Bell, ShoppingCart } from 'lucide-react';
import { usePathname } from 'next/navigation';
import Logo from './Logo';
import { EnhancedSearchInput } from './EnhancedSearchInput';
import { ExploreDropdown } from './ExploreDropdown';
import { TeachDropdown } from './TeachDropdown';
import { ProgramsDropdown } from './ProgramsDropdown';
import { MyLearningDropdown } from './MyLearningDropdown';
import { useAuth } from '@/features/auth/hooks/useAuth';
import ProfileMenu from './ProfileMenu';
import { useNotifications } from '@/features/notifications/hooks/useNotifications';
import { ModeToggle } from './ThemeToggle';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useViewMode } from '@/features/auth/context/ViewModeContext';
import { NotificationDropdown } from './NotificationDropdown';
import { useCart } from '@/features/cart/hooks/useCart';


export default function Header() {
  const { user, isAuthenticated, isLoading, logout } = useAuth();
  const { viewMode, setViewMode, getHomeRoute } = useViewMode();
  const { unreadCount } = useNotifications();
  const { cartCount } = useCart();
  const pathname = usePathname();
  // isInstructorView logic uses viewMode context to persist mode across pages
  const isInstructorView = viewMode === 'teacher' || viewMode === 'admin'; 
  const userRole = (user?.role || '').toString().toUpperCase();
  const isAdmin = userRole === 'ADMIN';
  const isInstructor = userRole === 'INSTRUCTOR' || userRole === 'TEACHER' || isAdmin;

  const logoHref = getHomeRoute();


  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background shadow-sm">
      <div className="w-full px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        
        {/* Left Section: Logo, Explore & Search */}
        <div className="flex items-center gap-4 md:gap-6 flex-1">
          <Link 
            href={logoHref} 
            className="flex items-center space-x-2 shrink-0 transition-opacity hover:opacity-90"
            aria-label="EthioStudy Home"
          >
            {!isInstructorView && <Logo />}
          </Link>

          {!isInstructorView && (
            <nav className="hidden lg:block" aria-label="Main navigation">
              <ExploreDropdown />
            </nav>
          )}

          <div 
            className={`hidden md:flex relative max-w-md w-full ${isInstructorView ? 'invisible' : ''}`}
            role="search"
          >
             <Suspense fallback={<div className="w-full h-10 bg-muted/50 rounded-md animate-pulse" />}>
                <EnhancedSearchInput />
             </Suspense>
          </div>
        </div>

        {/* Right Section: Navigation & Actions */}
        <div className="flex items-center gap-2 md:gap-4">
            {/* Desktop Navigation Links */}
            {!isInstructorView && (
                <nav className="hidden md:flex items-center gap-1 mr-2" aria-label="Secondary navigation">
                    <ProgramsDropdown />
                    {!isLoading && !isAuthenticated && (
                        <TeachDropdown />
                    )}
                </nav>
            )}

            {/* User Actions */}
            <div className="flex items-center gap-1">
                {isLoading ? (
                    <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" aria-hidden="true" />
                ) : isAuthenticated && user ? (
                    <nav className="flex items-center gap-1" aria-label="User navigation">
                        <div className="hidden md:flex items-center gap-1">
                             {!isAdmin && (
                                <>
                                   {isInstructorView ? (
                                      <Button variant="ghost" asChild className="text-muted-foreground hover:text-foreground" onClick={() => setViewMode('student')}>
                                        <Link href="/student" aria-label="Switch to Student View">Student</Link>
                                      </Button>
                                   ) : (
                                      isInstructor ? (
                                        <Button variant="ghost" asChild className="text-muted-foreground hover:text-foreground" onClick={() => setViewMode('teacher')}>
                                          <Link href="/instructor" aria-label="Switch to Instructor View">Instructor</Link>
                                        </Button>
                                      ) : (
                                        <TeachDropdown label="Become an Expert" />
                                      )
                                   )}
                                   {!isInstructorView && (
                                     <MyLearningDropdown />
                                   )}
                                </>
                             )}
                             
                             <ModeToggle />

                             {!isInstructorView && !isAdmin && (
                                <div className="flex items-center gap-1">
                                    <Button variant="ghost" size="icon" asChild className="relative">
                                        <Link href="/wishlist">
                                            <Heart className="h-5 w-5" aria-hidden="true" />
                                            <span className="sr-only">Wishlist</span>
                                        </Link>
                                    </Button>

                                    <Button variant="ghost" size="icon" asChild className="relative">
                                        <Link href="/cart">
                                            <ShoppingCart className="h-5 w-5" aria-hidden="true" />
                                            {cartCount > 0 && (
                                                <Badge 
                                                    className="absolute -top-1 -right-1 h-4 w-4 flex items-center justify-center p-0 text-[10px]" 
                                                    variant="destructive"
                                                    aria-label={`${cartCount} items in cart`}
                                                >
                                                    {cartCount}
                                                </Badge>
                                            )}
                                            <span className="sr-only">Shopping Cart</span>
                                        </Link>
                                    </Button>
                                </div>
                             )}

                             <NotificationDropdown />
                        </div>
                        
                        {/* Mobile: Only show ModeToggle and Profile, hide others behind menu or separate implementation */}
                        <div className="md:hidden flex items-center gap-2">
                             <ModeToggle />
                        </div>

                        <div className="pl-2 border-l ml-1">
                            <ProfileMenu user={user} logout={logout} />
                        </div>
                    </nav>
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
