"use client";

import { Suspense, useState } from 'react';
import Link from 'next/link';
import { Loader2, Heart, ShoppingCart, Menu, BookOpen, GraduationCap, MonitorPlay, LogIn, UserPlus, ChevronRight, ChevronLeft, LogOut } from 'lucide-react';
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
import { getAvatarUrl } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useCategories } from '@/features/categories/hooks/useCategories';

export default function Header() {
  const { user, isAuthenticated, isLoading, logout } = useAuth();
  const { viewMode, setViewMode, getHomeRoute } = useViewMode();
  const { unreadCount } = useNotifications();
  const { cartCount } = useCart();
  const { data: categories } = useCategories();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileMenuView, setMobileMenuView] = useState<'MAIN' | 'ACCOUNT' | 'CATEGORIES'>('MAIN');
  
  const isInstructorView = viewMode === 'teacher' || viewMode === 'admin'; 
  const userRole = (user?.role || '').toString().toUpperCase();
  const isAdmin = userRole === 'ADMIN';
  const isInstructor = userRole === 'INSTRUCTOR' || userRole === 'TEACHER' || isAdmin;

  const logoHref = getHomeRoute();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background shadow-sm">
      <div className="w-full px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3 md:gap-6">
        
        {/* Left Section: Logo & Explore (Desktop) */}
        <div className="hidden md:flex items-center gap-4 shrink-0">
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

        {/* Middle Section: Search (Desktop) */}
        <div className={`hidden md:block flex-1 max-w-2xl ${isInstructorView ? 'invisible' : ''}`} role="search">
           <Suspense fallback={<div className="w-full h-10 bg-muted/50 rounded-md animate-pulse" />}>
              <EnhancedSearchInput />
           </Suspense>
        </div>

        {/* Right Section: Navigation, Actions (Desktop) */}
        <div className="hidden md:flex items-center justify-end gap-2 md:gap-4 shrink-0">
            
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
        </div>

        {/* Mobile View Header: Hamburger, Logo, Search, Cart */}
        <div className="flex md:hidden items-center justify-between w-full gap-2">
            <div className="flex items-center gap-2">
                <Sheet open={mobileMenuOpen} onOpenChange={(open) => {
                  setMobileMenuOpen(open);
                  if (!open) setMobileMenuView('MAIN');
                }}>
                    <SheetTrigger asChild>
                        <Button variant="ghost" size="icon" className="-ml-2">
                            <Menu className="h-6 w-6" />
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="left" className="w-[280px] sm:w-[320px] p-0 flex flex-col bg-background border-r border-border">
                        <SheetHeader className="sr-only">
                            <SheetTitle>Navigation Menu</SheetTitle>
                        </SheetHeader>
                        {mobileMenuView === 'MAIN' ? (
                            <>
                                {/* User Profile Section / Logo */}
                                <div className="p-4 border-b bg-muted/20 flex items-center justify-between">
                                    {isAuthenticated && user ? (
                                        <button 
                                          onClick={() => setMobileMenuView('ACCOUNT')}
                                          className="flex items-center justify-between w-full text-left group"
                                        >
                                            <div className="flex items-center gap-3">
                                                <Avatar className="h-12 w-12 border-2 border-primary/20">
                                                    <AvatarImage src={getAvatarUrl(user.avatarUrl)} />
                                                    <AvatarFallback className="bg-primary text-primary-foreground text-lg">
                                                        {user.name?.charAt(0).toUpperCase()}
                                                    </AvatarFallback>
                                                </Avatar>
                                                <div className="flex flex-col">
                                                    <span className="font-bold text-base leading-tight">{user.name?.split(' ')[0]}</span>
                                                    <span className="text-xs text-muted-foreground mt-0.5">{user.email?.toLowerCase()}</span>
                                                </div>
                                            </div>
                                            <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                                        </button>
                                    ) : (
                                        <div className="flex items-center gap-2">
                                            <Logo />
                                        </div>
                                    )}
                                </div>

                                {/* Main Navigation */}
                                <div className="flex-1 overflow-y-auto">
                                    <div className="py-2">
                                        <div className="px-4 py-3 text-sm font-bold text-foreground">Explore</div>
                                        <Link href="/courses" onClick={() => setMobileMenuOpen(false)} className="flex items-center justify-between px-4 py-3 hover:bg-muted/50 transition-colors">
                                            <span className="text-[15px]">All Courses</span>
                                            <ChevronRight className="h-4 w-4 text-muted-foreground" />
                                        </Link>
                                        <button 
                                          onClick={() => setMobileMenuView('CATEGORIES')}
                                          className="flex items-center justify-between w-full px-4 py-3 hover:bg-muted/50 transition-colors text-left"
                                        >
                                            <span className="text-[15px]">Categories</span>
                                            <ChevronRight className="h-4 w-4 text-muted-foreground" />
                                        </button>
                                    </div>

                                    <div className="h-px bg-border my-2" />

                                    {isAuthenticated && (
                                        <>
                                            <div className="py-2">
                                                <div className="px-4 py-3 text-sm font-bold text-foreground">My Learning</div>
                                                <Link href="/my-learning" onClick={() => setMobileMenuOpen(false)} className="flex items-center justify-between px-4 py-3 hover:bg-muted/50 transition-colors">
                                                    <span className="text-[15px]">My learning</span>
                                                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                                                </Link>
                                                <Link href="/wishlist" onClick={() => setMobileMenuOpen(false)} className="flex items-center justify-between px-4 py-3 hover:bg-muted/50 transition-colors">
                                                    <span className="text-[15px]">Wishlist</span>
                                                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                                                </Link>
                                            </div>
                                            <div className="h-px bg-border my-2" />
                                        </>
                                    )}

                                    <div className="py-2">
                                        {isInstructor ? (
                                            <button 
                                                onClick={() => { setViewMode('teacher'); setMobileMenuOpen(false); }}
                                                className="flex items-center justify-between w-full px-4 py-3 hover:bg-muted/50 transition-colors text-left"
                                            >
                                                <Link href="/instructor" className="flex flex-col">
                                                    <span className="text-[15px] font-bold text-primary">Instructor View</span>
                                                    <span className="text-xs text-muted-foreground">Switch to your instructor dashboard</span>
                                                </Link>
                                                <ChevronRight className="h-4 w-4 text-muted-foreground" />
                                            </button>
                                        ) : (
                                            <Link href="/teacher-apply" onClick={() => setMobileMenuOpen(false)} className="flex items-center justify-between px-4 py-3 hover:bg-muted/50 transition-colors">
                                                <span className="text-[15px]">Teach on EthioStudy</span>
                                                <ChevronRight className="h-4 w-4 text-muted-foreground" />
                                            </Link>
                                        )}
                                    </div>


                                    {!isAuthenticated && (
                                        <div className="p-4 mt-auto border-t bg-muted/5">
                                            <div className="flex flex-col gap-3">
                                                <Button asChild variant="outline" className="w-full justify-center rounded-sm font-bold border-primary text-primary hover:bg-primary/5">
                                                    <Link href="/auth/login" onClick={() => setMobileMenuOpen(false)}>Log in</Link>
                                                </Button>
                                                <Button asChild className="w-full justify-center rounded-sm font-bold">
                                                    <Link href="/auth/register" onClick={() => setMobileMenuOpen(false)}>Sign up</Link>
                                                </Button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </>
                        ) : mobileMenuView === 'ACCOUNT' ? (
                            <>
                                <div className="p-4 border-b flex items-center gap-3">
                                    <Button variant="ghost" size="icon" onClick={() => setMobileMenuView('MAIN')} className="-ml-2">
                                        <ChevronLeft className="h-6 w-6" />
                                    </Button>
                                    <span className="font-bold text-lg">Account</span>
                                </div>
                                <div className="flex-1 overflow-y-auto py-2">
                                    <div className="px-4 py-3 text-xs font-bold text-muted-foreground uppercase tracking-wider">Alerts</div>
                                    <Link href="/notifications" onClick={() => setMobileMenuOpen(false)} className="flex items-center justify-between px-4 py-3 hover:bg-muted/50 transition-colors">
                                        <div className="flex items-center gap-3">
                                            <span>Notifications</span>
                                            {unreadCount > 0 && <Badge className="bg-primary hover:bg-primary">{unreadCount}</Badge>}
                                        </div>
                                        <ChevronRight className="h-4 w-4 text-muted-foreground" />
                                    </Link>
                                    {/* <Link href="/messages" onClick={() => setMobileMenuOpen(false)} className="flex items-center justify-between px-4 py-3 hover:bg-muted/50 transition-colors text-muted-foreground opacity-50 pointer-events-none">
                                        <span>Messages</span>
                                        <ChevronRight className="h-4 w-4 text-muted-foreground" />
                                    </Link> */}

                                    <div className="h-px bg-border my-4" />
                                    <div className="px-4 py-3 text-xs font-bold text-muted-foreground uppercase tracking-wider">Account Settings</div>
                                    <Link href="/profile" onClick={() => setMobileMenuOpen(false)} className="flex items-center justify-between px-4 py-3 hover:bg-muted/50 transition-colors">
                                        <span>Account settings</span>
                                        <ChevronRight className="h-4 w-4 text-muted-foreground" />
                                    </Link>
                                    

                                    
                                </div>
                            </>
                        ) : (
                            <>
                                <div className="p-4 border-b flex items-center gap-3">
                                    <Button variant="ghost" size="icon" onClick={() => setMobileMenuView('MAIN')} className="-ml-2">
                                        <ChevronLeft className="h-6 w-6" />
                                    </Button>
                                    <span className="font-bold text-lg">Categories</span>
                                </div>
                                <div className="flex-1 overflow-y-auto py-2">
                                    {categories?.map((cat) => (
                                        <Link 
                                            key={cat.id}
                                            href={`/courses?category=${cat.slug}`} 
                                            onClick={() => setMobileMenuOpen(false)} 
                                            className="flex items-center justify-between px-4 py-3 hover:bg-muted/50 transition-colors"
                                        >
                                            <span className="text-[15px]">{cat.name}</span>
                                            <ChevronRight className="h-4 w-4 text-muted-foreground" />
                                        </Link>
                                    ))}
                                    {(!categories || categories.length === 0) && (
                                        <div className="px-4 py-8 text-center text-muted-foreground">
                                            <p className="text-sm italic">No categories found</p>
                                        </div>
                                    )}
                                </div>
                            </>
                        )}

                        <div className="mt-auto">
                            {isAuthenticated && (
                                <div className="p-4 border-t bg-muted/5">
                                    <button 
                                      onClick={() => { logout(); setMobileMenuOpen(false); }}
                                      className="w-full text-left px-4 py-3 text-red-500 font-bold hover:bg-red-50 transition-colors flex items-center gap-2 rounded-sm"
                                    >
                                        <LogOut className="h-5 w-5" />
                                        Log out
                                    </button>
                                </div>
                            )}

                            {/* Appearance Toggle */}
                            <div className="p-4 border-t bg-muted/10 flex items-center justify-between">
                                <span className="text-sm font-medium text-muted-foreground">Appearance</span>
                                <ModeToggle />
                            </div>
                        </div>
                    </SheetContent>
                </Sheet>
                <Link href={logoHref} className="transition-opacity hover:opacity-90">
                    <Logo />
                </Link>
            </div>

            <div className="flex-1 px-1">
                <Suspense fallback={<div className="w-full h-9 bg-muted/50 rounded-full" />}>
                    {/* Search Input styled for mobile in header */}
                    <div className="relative group w-full">
                       <EnhancedSearchInput />
                    </div>
                </Suspense>
            </div>

            {isAuthenticated && (
                <div className="flex items-center gap-1">
                    <Button variant="ghost" size="icon" asChild className="relative">
                        <Link href="/cart">
                            <ShoppingCart className="h-6 w-6" />
                            {cartCount > 0 && (
                                <Badge 
                                    className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-[11px] bg-primary border-none text-white rounded-full" 
                                >
                                    {cartCount}
                                </Badge>
                            )}
                        </Link>
                    </Button>
                </div>
            )}
        </div>
      </div>
    </header>
  );
}
