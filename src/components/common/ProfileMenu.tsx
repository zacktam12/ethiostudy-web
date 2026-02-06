"use client";

import { useState, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LogOut, User as UserIcon, BookOpen, ShoppingCart, Heart, LayoutDashboard, Settings, CreditCard, History, Globe, HelpCircle, FileText, Bell, MessageSquare } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuGroup,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { User } from '@/features/auth/types';

interface ProfileMenuProps {
  user: User;
  logout: () => void;
}

export default function ProfileMenu({ user, logout }: ProfileMenuProps) {
  const pathname = usePathname();
  
  // Determine if we are in "Instructor View". 
  // We assume Instructor View is when the user is an instructor AND on an instructor-specific path 
  // OR explicitly wants to see instructor controls. 
  // For the "switch" logic:
  // - If user is instructor:
  //   - If on /dashboard/teacher*: Show Instructor Menu (UI 2)
  //   - Else: Show Student Menu (UI 1) with "Instructor Dashboard" link
  // - If user is student:
  //   - Always show Student Menu (UI 1) without "Instructor Dashboard" link

  const userRole = (user.role || '').toString().toUpperCase();
  const isInstructor = userRole === 'INSTRUCTOR' || userRole === 'TEACHER' || userRole === 'ADMIN'; 
  const isInstructorView = isInstructor && (pathname?.startsWith('/instructor'));

  if (isInstructorView) {
    return <InstructorMenu user={user} logout={logout} />;
  }

  return <StudentMenu user={user} logout={logout} isInstructor={isInstructor} />;
}

function StudentMenu({ user, logout, isInstructor }: { user: User; logout: () => void; isInstructor: boolean }) {
  const [open, setOpen] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setOpen(false);
    }, 100);
  };

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
        <DropdownMenuTrigger asChild onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
            <Button variant="ghost" className="relative h-10 w-10 rounded-full ml-5 cursor-pointer">
            {user?.avatarUrl ? (
                <Avatar className="h-10 w-10">
                    <AvatarImage src={user.avatarUrl} alt={user.name} />
                    <AvatarFallback className='bg-primary text-primary-foreground'>{user.name?.charAt(0).toUpperCase()}</AvatarFallback>
                </Avatar>
            ) : (
                    <Avatar className="h-10 w-10">
                        <AvatarFallback className='bg-primary text-primary-foreground'>{user.name?.substring(0,2).toUpperCase()}</AvatarFallback>
                    </Avatar>
            )}
            </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-68" align="end" forceMount onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
            <DropdownMenuLabel className="font-normal bg-primary/10">
                <div className="flex items-center gap-3">
                    <Avatar className="h-12 w-12">
                         <AvatarImage src={user.avatarUrl} alt={user.name} />
                         <AvatarFallback className='bg-primary text-primary-foreground text-lg'>{user.name?.charAt(0).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium leading-none">{user.name}</p>
                        <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
                    </div>
                </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuGroup className='space-y-2'>
                <DropdownMenuItem asChild className="cursor-pointer hover:bg-muted focus:bg-muted">
                    <Link href="/my-learning">
                        <BookOpen className="mr-2 h-4 w-4" />
                        <span>My learning</span>
                    </Link>
                </DropdownMenuItem>
                
                <DropdownMenuItem asChild className="cursor-pointer hover:bg-muted focus:bg-muted">
                    <Link href="/wishlist">
                         <Heart className="mr-2 h-4 w-4" />
                        <span>Wishlist</span>
                    </Link>
                </DropdownMenuItem>
                {isInstructor && (
                    <DropdownMenuItem asChild className="cursor-pointer hover:bg-muted focus:bg-muted">
                        <Link href="/instructor">
                            <LayoutDashboard className="mr-2 h-4 w-4" />
                            <span>Instructor dashboard</span>
                        </Link>
                    </DropdownMenuItem>
                )}
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup  className='space-y-2'>
                 <DropdownMenuItem asChild className="flex justify-between cursor-pointer hover:bg-muted focus:bg-muted">
                    <Link href="/notifications">
                        <span className="flex items-center">
                            <Bell className="mr-2 h-4 w-4" />
                            Notifications
                        </span>
                        <span className="bg-primary text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">2</span>
                    </Link>
                </DropdownMenuItem>
                {/* <DropdownMenuItem asChild className="flex justify-between">
                    <Link href="/messages">
                        <span className="flex items-center">
                             <MessageSquare className="mr-2 h-4 w-4" />
                             Messages
                        </span>
                        <span className="bg-purple-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">1</span>
                    </Link>
                </DropdownMenuItem> */}
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
             <DropdownMenuGroup className='space-y-2'>
                <DropdownMenuItem asChild className="cursor-pointer hover:bg-muted focus:bg-muted">
                    <Link href="/profile">
                         <Settings className="mr-2 h-4 w-4" />
                        <span>Account settings</span>
                    </Link>
                </DropdownMenuItem>
                
               
           
            
             
            
                
                 <DropdownMenuItem asChild className="cursor-pointer hover:bg-muted focus:bg-muted">
                    <Link href="/profile/edit">
                        <Settings className="mr-2 h-4 w-4" />
                        <span>Edit profile</span>
                    </Link>
                </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
             <DropdownMenuGroup className='space-y-2'>
                <DropdownMenuItem asChild className="cursor-pointer hover:bg-muted focus:bg-muted">
                    <Link href="/help">
                        <HelpCircle className="mr-2 h-4 w-4" />
                        <span>Help and Support</span>
                    </Link>
                </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={logout} className="items-center cursor-pointer hover:bg-muted focus:bg-muted">
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
            </DropdownMenuItem>
        </DropdownMenuContent>
    </DropdownMenu>
  );
}

function InstructorMenu({ user, logout }: { user: User; logout: () => void }) {
  const [open, setOpen] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setOpen(false);
    }, 100);
  };

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
        <DropdownMenuTrigger asChild onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
             <Button variant="ghost" className="relative h-10 w-10 rounded-full ml-5 cursor-pointer">
                {user?.avatarUrl ? (
                    <Avatar className="h-10 w-10">
                        <AvatarImage src={user.avatarUrl} alt={user.name} />
                         <AvatarFallback className='bg-primary text-primary-foreground'>{user.name?.charAt(0).toUpperCase()}</AvatarFallback>
                    </Avatar>
                ) : (
                    <Avatar className="h-10 w-10">
                        <AvatarFallback className='bg-primary text-primary-foreground'>{user.name?.substring(0,2).toUpperCase()}</AvatarFallback>
                    </Avatar>
                )}
            </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-64" align="end" forceMount onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
             <DropdownMenuLabel className="font-normal">
                <div className="flex items-center gap-3">
                    <Avatar className="h-12 w-12">
                         <AvatarImage src={user.avatarUrl} alt={user.name} />
                         <AvatarFallback className='bg-primary text-primary-foreground text-lg'>{user.name?.charAt(0).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium leading-none">{user.name}</p>
                        <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
                    </div>
                </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
                <DropdownMenuItem asChild className="cursor-pointer hover:bg-muted focus:bg-muted">
                    <Link href="/student">
                         <span className="flex-1">Student Dashboard</span>
                    </Link>
                </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
                 <DropdownMenuItem asChild className="flex justify-between cursor-pointer hover:bg-muted focus:bg-muted">
                    <Link href="/notifications">
                        <span className="flex items-center">
                             <Bell className="mr-2 h-4 w-4" />
                            Notifications
                        </span>
                         <span className="bg-primary text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">2</span>
                    </Link>
                </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
                <DropdownMenuItem asChild className="cursor-pointer hover:bg-muted focus:bg-muted">
                    <Link href="/profile">
                         <Settings className="mr-2 h-4 w-4" />
                        <span>Account settings</span>
                    </Link>
                </DropdownMenuItem>
                 
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
             <DropdownMenuGroup>
               
                 <DropdownMenuItem asChild className="cursor-pointer hover:bg-muted focus:bg-muted">
                    <Link href="/profile/edit">
                         <Settings className="mr-2 h-4 w-4" />
                        <span>Edit profile</span>
                    </Link>
                </DropdownMenuItem>
            </DropdownMenuGroup>
             <DropdownMenuSeparator />
            <DropdownMenuGroup>
                <DropdownMenuItem asChild className="cursor-pointer hover:bg-muted focus:bg-muted">
                    <Link href="/help">
                         <HelpCircle className="mr-2 h-4 w-4" />
                        <span>Help and Support</span>
                    </Link>
                </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={logout} className="cursor-pointer hover:bg-muted focus:bg-muted">
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
            </DropdownMenuItem>
             
            
        </DropdownMenuContent>
    </DropdownMenu>
  );
}
