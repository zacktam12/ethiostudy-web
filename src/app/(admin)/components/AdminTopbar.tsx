"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
    Menu, 
    LayoutDashboard, 
    Users, 
    UserCheck, 
    ShieldCheck, 
    Book, 
    Activity, 
    DollarSign, 
    Bell, 
    User, 
    Settings, 
    LogOut, 
    ChevronRight, 
    ChevronLeft,
    UserCircle
} from "lucide-react";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { ModeToggle } from "@/components/common/ThemeToggle";
import { NotificationDropdown } from "@/components/common/NotificationDropdown";
import AdminProfileMenu from "./AdminProfileMenu";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import Logo from "@/components/common/Logo";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getAvatarUrl } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { useAdminCourses } from "@/features/admin/hooks/useAdminCourses";
import { useAdminVerifications } from "@/features/admin/hooks/useAdminVerifications";
import { useAllPayoutRequests } from "@/features/payouts/hooks/useAdminPayouts";
import { useNotifications } from "@/features/notifications/hooks/useNotifications";

export default function AdminTopBar() {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const { unreadCount } = useNotifications();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileMenuView, setMobileMenuView] = useState<'MAIN' | 'ACCOUNT'>('MAIN');

  const { data: pendingCoursesData } = useAdminCourses({ status: 'PENDING_REVIEW', limit: 1 });
  const { data: verifications } = useAdminVerifications({ limit: 1 });
  const { data: payoutRequests } = useAllPayoutRequests();

  const pendingCoursesCount = pendingCoursesData?.pagination.total || 0;
  const pendingVerificationsCount = verifications?.pagination?.total || 0;
  const pendingPayoutsCount = payoutRequests?.filter(p => p.status === 'PENDING').length || 0;

  if (!user) return null;

  const adminLinks = [
    { title: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
    { title: "User Management", href: "/admin/users", icon: Users },
    { title: "Teacher Verification", href: "/admin/teacher-verification", icon: UserCheck, badge: pendingVerificationsCount },
    { title: "Course Moderation", href: "/admin/course-moderation", icon: ShieldCheck, badge: pendingCoursesCount },
    { title: "Categories", href: "/admin/categories", icon: Book },
    { title: "Analytics", href: "/admin/analytics", icon: Activity },
    { title: "Payouts", href: "/admin/payouts", icon: DollarSign, badge: pendingPayoutsCount },
  ];

  return (
    <div className="flex items-center justify-between md:justify-end gap-4 px-4 md:px-10 py-4 bg-transparent sticky top-0 z-30 relative">        
        {/* Mobile Hamburger */}
        <div className="flex items-center md:hidden z-10">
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
                        <SheetTitle>Admin Menu</SheetTitle>
                    </SheetHeader>
                    
                    {mobileMenuView === 'MAIN' ? (
                        <>
                            {/* Admin Profile Header */}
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
                                <div className="px-4 py-2 text-xs font-bold text-muted-foreground uppercase tracking-wider">Administration</div>
                                {adminLinks.map((link) => (
                                    <Link 
                                        key={link.href}
                                        href={link.href}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className={`flex items-center justify-between px-4 py-3 hover:bg-muted/50 transition-colors ${
                                            pathname?.startsWith(link.href) ? "bg-primary/5 text-primary font-medium" : "text-foreground"
                                        }`}
                                    >
                                        <div className="flex items-center gap-3">
                                            <link.icon className={`h-5 w-5 ${pathname?.startsWith(link.href) ? "text-primary" : "text-muted-foreground"}`} />
                                            <span>{link.title}</span>
                                            {(link.badge ?? 0) > 0 && (
                                                <Badge className="bg-primary text-primary-foreground text-[10px] h-4 px-1.5 min-w-[18px] justify-center">
                                                    {link.badge}
                                                </Badge>
                                            )}
                                        </div>
                                        <ChevronRight className="h-4 w-4 text-muted-foreground" />
                                    </Link>
                                ))}
                            </div>
                        </>
                    ) : (
                        <>
                            {/* Account Settings View */}
                            <div className="p-4 border-b flex items-center gap-3">
                                <Button variant="ghost" size="icon" onClick={() => setMobileMenuView('MAIN')} className="-ml-2">
                                    <ChevronLeft className="h-6 w-6" />
                                </Button>
                                <span className="font-bold text-lg">Account</span>
                            </div>
                            <div className="flex-1 overflow-y-auto py-2">
                                <div className="px-4 py-3 text-xs font-bold text-muted-foreground uppercase tracking-wider">Alerts</div>
                                <Link href="/admin/notifications" onClick={() => setMobileMenuOpen(false)} className="flex items-center justify-between px-4 py-3 hover:bg-muted/50 transition-colors">
                                    <div className="flex items-center gap-3">
                                        <Bell className="h-5 w-5 text-muted-foreground" />
                                        <span>Notifications</span>
                                        {unreadCount > 0 && <Badge className="bg-primary hover:bg-primary">{unreadCount}</Badge>}
                                    </div>
                                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                                </Link>

                                <div className="h-px bg-border my-4" />
                                <div className="px-4 py-3 text-xs font-bold text-muted-foreground uppercase tracking-wider">Admin Settings</div>
                                <Link href="/admin/profile" onClick={() => setMobileMenuOpen(false)} className="flex items-center justify-between px-4 py-3 hover:bg-muted/50 transition-colors">
                                    <div className="flex items-center gap-3">
                                        <UserCircle className="h-5 w-5 text-muted-foreground" />
                                        <span>Public profile</span>
                                    </div>
                                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                                </Link>
                                <Link href="/admin/settings" onClick={() => setMobileMenuOpen(false)} className="flex items-center justify-between px-4 py-3 hover:bg-muted/50 transition-colors">
                                    <div className="flex items-center gap-3">
                                        <Settings className="h-5 w-5 text-muted-foreground" />
                                        <span>System settings</span>
                                    </div>
                                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                                </Link>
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

        {/* Logo - Centered on mobile */}
        <div className="absolute left-1/2 -translate-x-1/2 md:hidden flex items-center">
            <Logo showTextOnMobile={true} />
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 md:gap-4 z-10">
            <div className="hidden md:flex items-center gap-4">
                <ModeToggle />
                <NotificationDropdown />
                <AdminProfileMenu user={user} logout={logout} />
            </div>
        </div>
    </div>
  );
}
