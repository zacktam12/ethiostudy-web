"use client";

import { Suspense, useState } from 'react';
import Link from 'next/link';
import { Loader2, Heart, ShoppingCart, Menu, BookOpen, GraduationCap, MonitorPlay, LogIn, UserPlus } from 'lucide-react';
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
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';

export default function Header() {
  const { user, isAuthenticated, isLoading, logout } = useAuth();
  const { viewMode, setViewMode, getHomeRoute } = useViewMode();
  const { unreadCount } = useNotifications();
  const { cartCount } = useCart();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const isInstructorView = viewMode === 'teacher' || viewMode === 'admin'; 
  const userRole = (user?.role || '').toString().toUpperCase();
  const isAdmin = userRole === 'ADMIN';
  const isInstructor = userRole === 'INSTRUCTOR' || userRole === 'TEACHER' || isAdmin;

  const logoHref = getHomeRoute();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background shadow-sm">
      <div className="w-full px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3 md:gap-6">
        
        {/* Left Section: Logo & Explore */}
        <div className="flex items-center gap-4 shrink-0">
          <Link 
            href={logoHref} 
            className="flex items-center shrink-0 transition-opacity hover:opacity-90"
            aria-label="EthioStudy Home"
          >
            {!isInstructorView && <Logo />}
          </Link>

          {!isInstructorView && (
            <nav className="hidden lg:block" aria-label="Main navigation">
              <ExploreDropdown />
            </nav>
          )}
        </div>

        {/* Middle Section: Search (Now visible on mobile and takes up flexible space) */}
        <div className={`flex-1 max-w-2xl ${isInstructorView ? 'invisible' : ''}`} role="search">
           <Suspense fallback={<div className="w-full h-10 bg-muted/50 rounded-md animate-pulse" />}>
              <EnhancedSearchInput />
           </Suspense>
        </div>

        {/* Right Section: Navigation, Actions, and Hamburger */}
        <div className="flex items-center justify-end gap-2 md:gap-4 shrink-0">
            
            {/* Desktop Navigation Links */}
            {!isInstructorView && (
                <nav className="hidden md:flex items-center gap-1" aria-label="Secondary navigation">
                    <ProgramsDropdown />
                    {!isLoading && !isAuthenticated && (
                        <TeachDropdown />
                    )}
                </nav>
            )}

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center gap-2">
                {isLoading ? (
                    <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" aria-hidden="true" />
                ) : isAuthenticated && user ? (
                    <div className="flex items-center gap-1">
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
                            <div className="flex items-center gap-1 ml-1">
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
                                            >
                                                {cartCount}
                                            </Badge>
                                        )}
                                        <span className="sr-only">Shopping Cart</span>
                                    </Link>
                                </Button>
                            </div>
                         )}

                         <div className="ml-1">
                             <NotificationDropdown />
                         </div>

                         <div className="pl-3 border-l border-border ml-2">
                             <ProfileMenu user={user} logout={logout} />
                         </div>
                    </div>
                ) : (
                    <div className="flex items-center gap-2 pl-2 border-l border-border ml-2">
                        <ModeToggle />
                        <Button variant="ghost" size="sm" asChild>
                            <Link href="/auth/login">Sign In</Link>
                        </Button>
                        <Button size="sm" asChild>
                            <Link href="/auth/register">Join Now</Link>
                        </Button>
                    </div>
                )}
            </div>

            {/* Mobile Actions: Notification, Profile, Hamburger */}
            <div className="flex md:hidden items-center gap-1">
                {isAuthenticated && user && (
                    <div className="flex items-center">
                        <NotificationDropdown />
                        <div className="pl-2 border-l border-border ml-1 mr-1">
                            <ProfileMenu user={user} logout={logout} />
                        </div>
                    </div>
                )}

                {/* Right Aligned Hamburger Menu */}
                <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                  <SheetTrigger asChild>
                    <Button variant="ghost" size="icon" aria-label="Open Mobile Menu" className="-mr-2">
                      <Menu className="h-6 w-6" />
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="right" className="w-[300px] sm:w-[350px] p-0 flex flex-col bg-card border-l border-border">
                    <SheetHeader className="p-6 border-b border-border bg-background">
                      <SheetTitle className="text-left"><Logo /></SheetTitle>
                    </SheetHeader>
                    
                    <div className="flex-1 overflow-y-auto">
                        <nav className="flex flex-col p-4 gap-2">
                          <div className="px-3 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                              Discover
                          </div>
                          <Link href="/courses" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-muted text-foreground font-medium transition-colors">
                              <BookOpen className="w-5 h-5 text-primary" />
                              Explore Courses
                          </Link>
                          
                          
                          {!isInstructorView && !isAuthenticated && (
                            <>
                              <div className="h-[1px] bg-border my-2 mx-3" />
                              <Link href="/teacher-apply" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 px-3 pb-3 rounded-lg hover:bg-muted text-foreground font-medium transition-colors">
                                  <MonitorPlay className="w-5 h-5 text-primary" />
                                  Teach on EthioStudy
                              </Link>
                            </>
                          )}
                          
                          {isAuthenticated && user && !isAdmin && !isInstructorView && (
                            <>
                              <div className="h-[1px] bg-border my-2 mx-3" />
                              <div className="px-3 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                                  My Stuff
                              </div>
                              <Link href="/my-learning" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-muted text-foreground font-medium transition-colors">
                                <BookOpen className="w-5 h-5 text-primary" />
                                My Learning
                              </Link>
                              <Link href="/wishlist" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-muted text-foreground font-medium transition-colors">
                                <Heart className="w-5 h-5 text-primary" />
                                Wishlist
                              </Link>
                              <Link href="/cart" onClick={() => setMobileMenuOpen(false)} className="flex items-center justify-between px-3 py-3 rounded-lg hover:bg-muted text-foreground font-medium transition-colors">
                                <div className="flex items-center gap-3">
                                    <ShoppingCart className="w-5 h-5 text-primary" />
                                    Shopping Cart
                                </div>
                                {cartCount > 0 && (
                                  <Badge variant="destructive">{cartCount}</Badge>
                                )}
                              </Link>
                            </>
                          )}

                          {!isAuthenticated && (
                             <div className="mt-4 flex flex-col gap-3 px-3">
                                 <Button variant="outline" asChild className="w-full justify-start">
                                     <Link href="/auth/login" onClick={() => setMobileMenuOpen(false)}>
                                         <LogIn className="w-4 h-4 mr-2" />
                                         Sign In
                                     </Link>
                                 </Button>
                                 <Button asChild className="w-full justify-start">
                                     <Link href="/auth/register" onClick={() => setMobileMenuOpen(false)}>
                                         <UserPlus className="w-4 h-4 mr-2" />
                                         Join Now
                                     </Link>
                                 </Button>
                             </div>
                          )}
                        </nav>
                    </div>

                    {/* Footer of Sidebar */}
                    <div className="p-6 border-t border-border bg-background flex items-center justify-between">
                        <span className="text-sm font-medium text-muted-foreground">Appearance</span>
                        <ModeToggle />
                    </div>

                  </SheetContent>
                </Sheet>
            </div>
        </div>
      </div>
    </header>
  );
}
