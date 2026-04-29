"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { useViewMode } from "@/features/auth/context/ViewModeContext";
import { ModeToggle } from "@/components/common/ThemeToggle";
import { NotificationDropdown } from "@/components/common/NotificationDropdown";
import ProfileMenu from "../common/ProfileMenu";
import { useNotifications } from "@/features/notifications/hooks/useNotifications";
import { Badge } from "@/components/ui/badge";
import { 
    Menu, 
    LayoutDashboard, 
    BookOpen, 
    BarChart, 
    Wallet, 
    User, 
    ChevronRight, 
    ChevronLeft, 
    LogOut,
    Bell,
    Settings,
    UserCircle,
    History
} from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import Logo from "../common/Logo";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getAvatarUrl } from "@/lib/utils";

export default function TeacherTopBar() {
  const { user, logout } = useAuth();
  const { setViewMode } = useViewMode();
  const { unreadCount } = useNotifications();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileMenuView, setMobileMenuView] = useState<'MAIN' | 'ACCOUNT'>('MAIN');

  if (!user) return null;

  const instructorLinks = [
    { href: "/instructor", label: "Dashboard", icon: LayoutDashboard },
    { href: "/instructor/courses", label: "Courses", icon: BookOpen },
    { href: "/instructor/analytics", label: "Performance", icon: BarChart },
    { href: "/instructor/wallet", label: "Wallet", icon: Wallet },
  ];

  return (
    <div className="flex items-center justify-between px-4 md:px-10 py-3 bg-background border-b border-border md:bg-transparent md:border-none sticky top-0 z-30">        
        {/* Mobile Hamburger & Logo */}
        <div className="flex items-center gap-2 md:hidden">
            <Sheet open={mobileMenuOpen} onOpenChange={(open) => {
                setMobileMenuOpen(open);
                if (!open) setMobileMenuView('MAIN');
            }}>
                <SheetTrigger asChild>
                    <Button variant="ghost" size="icon" className="-ml-2">
                        <Menu className="h-6 w-6" />
                    </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-[280px] p-0 flex flex-col bg-background border-r border-border">
                    <SheetHeader className="sr-only">
                        <SheetTitle>Instructor Menu</SheetTitle>
                    </SheetHeader>
                    
                    {mobileMenuView === 'MAIN' ? (
                        <>
                            {/* Instructor Profile Header */}
                            <div className="p-4 border-b bg-muted/20">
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
                            </div>

                            <div className="flex-1 overflow-y-auto py-2">
                                <div className="px-4 py-2 text-xs font-bold text-muted-foreground uppercase tracking-wider">Instructor Navigation</div>
                                {instructorLinks.map((link) => (
                                    <Link 
                                        key={link.href}
                                        href={link.href}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className={`flex items-center justify-between px-4 py-3 hover:bg-muted/50 transition-colors ${
                                            pathname === link.href ? "bg-primary/5 text-primary font-medium" : "text-foreground"
                                        }`}
                                    >
                                        <div className="flex items-center gap-3">
                                            <link.icon className={`h-5 w-5 ${pathname === link.href ? "text-primary" : "text-muted-foreground"}`} />
                                            <span>{link.label}</span>
                                        </div>
                                        <ChevronRight className="h-4 w-4 text-muted-foreground" />
                                    </Link>
                                ))}

                                <div className="h-px bg-border my-4" />
                                
                                <div className="px-4 py-2">
                                    <Button 
                                        variant="outline" 
                                        className="w-full justify-start gap-2 border-primary text-primary hover:bg-primary/5"
                                        onClick={() => {
                                            setViewMode('student');
                                            setMobileMenuOpen(false);
                                        }}
                                        asChild
                                    >
                                        <Link href="/student">
                                            Switch to Student View
                                        </Link>
                                    </Button>
                                </div>
                            </div>
                        </>
                    ) : (
                        <>
                            {/* Account/Profile Settings View */}
                            <div className="p-4 border-b flex items-center gap-3">
                                <Button variant="ghost" size="icon" onClick={() => setMobileMenuView('MAIN')} className="-ml-2">
                                    <ChevronLeft className="h-6 w-6" />
                                </Button>
                                <span className="font-bold text-lg">Account</span>
                            </div>
                            <div className="flex-1 overflow-y-auto py-2">
                                <div className="px-4 py-3 text-xs font-bold text-muted-foreground uppercase tracking-wider">Alerts</div>
                                <Link href="/instructor/notifications" onClick={() => setMobileMenuOpen(false)} className="flex items-center justify-between px-4 py-3 hover:bg-muted/50 transition-colors">
                                    <div className="flex items-center gap-3">
                                        <Bell className="h-5 w-5 text-muted-foreground" />
                                        <span>Notifications</span>
                                        {unreadCount > 0 && <Badge className="bg-primary hover:bg-primary">{unreadCount}</Badge>}
                                    </div>
                                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                                </Link>

                                <div className="h-px bg-border my-4" />
                                <div className="px-4 py-3 text-xs font-bold text-muted-foreground uppercase tracking-wider">Instructor Profile</div>
                                <Link href="/instructor/profile" onClick={() => setMobileMenuOpen(false)} className="flex items-center justify-between px-4 py-3 hover:bg-muted/50 transition-colors">
                                    <div className="flex items-center gap-3">
                                        <UserCircle className="h-5 w-5 text-muted-foreground" />
                                        <span>Public profile</span>
                                    </div>
                                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                                </Link>
                                <Link href="/instructor/profile" onClick={() => setMobileMenuOpen(false)} className="flex items-center justify-between px-4 py-3 hover:bg-muted/50 transition-colors">
                                    <div className="flex items-center gap-3">
                                        <Settings className="h-5 w-5 text-muted-foreground" />
                                        <span>Settings</span>
                                    </div>
                                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                                </Link>
                                
                                <div className="h-px bg-border my-4" />
                               
                            </div>
                        </>
                    )}

                    {/* Persistent Bottom Actions */}
                    <div className="mt-auto">
                        <div className="p-4 border-t bg-muted/5">
                            <button 
                                onClick={() => { logout(); setMobileMenuOpen(false); }}
                                className="w-full text-left px-4 py-3 text-red-500 font-bold hover:bg-red-50 transition-colors flex items-center gap-2 rounded-sm"
                            >
                                <LogOut className="h-5 w-5" />
                                Log out
                            </button>
                        </div>

                        <div className="p-4 border-t bg-muted/10 flex items-center justify-between">
                            <span className="text-sm font-medium text-muted-foreground">Appearance</span>
                            <ModeToggle />
                        </div>
                    </div>
                </SheetContent>
            </Sheet>
        </div>

        {/* Logo - Centered on mobile, Left on desktop */}
        <div className="absolute left-1/2 -translate-x-1/2 md:static md:translate-x-0 flex items-center">
            <Logo showTextOnMobile={true} />
        </div>

        {/* Right Actions / Desktop Switch */}
        <div className="flex items-center gap-2 md:gap-4 z-10">
            <div className="hidden md:flex items-center gap-4">
                <Link 
                    href="/student" 
                    className="text-sm font-bold text-primary transition-colors hover:underline px-4 py-2"
                    onClick={() => setViewMode('student')}
                >
                    Switch to Student View
                </Link>  
                <div className="h-6 w-px bg-border" />
                
                <ModeToggle />
                <NotificationDropdown />
                <ProfileMenu user={user} logout={logout} />
            </div>
        </div>
    </div>
  );
}
