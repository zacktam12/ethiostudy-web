"use client";

import Link from 'next/link';
import { LogOut, User as UserIcon, BookOpen, Heart, LayoutDashboard, Settings, HelpCircle, Bell } from 'lucide-react';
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
import { User } from '@/features/auth/types';
import { getAvatarUrl } from '@/lib/utils';
import { useViewMode } from '@/features/auth/context/ViewModeContext';
import { useAnnouncer } from '@/components/a11y/Announcer';
import { useState, useEffect } from 'react';


interface ProfileMenuProps {
  user: User;
  logout: () => void;
}

export default function ProfileMenu({ user, logout }: ProfileMenuProps) {
  const { viewMode, setViewMode } = useViewMode();
  
  const userRole = (user.role || '').toString().toUpperCase();
  const isInstructorRole = userRole === 'INSTRUCTOR' || userRole === 'TEACHER'; 

  if (viewMode === 'teacher' && isInstructorRole) {
    return <InstructorMenu user={user} logout={logout} setViewMode={setViewMode} />;
  }

  return <StudentMenu user={user} logout={logout} isInstructor={isInstructorRole} setViewMode={setViewMode} />;
}

function StudentMenu({ user, logout, isInstructor, setViewMode }: { user: User; logout: () => void; isInstructor: boolean; setViewMode: (mode: 'student' | 'teacher') => void }) {
  const [open, setOpen] = useState(false);
  const { announce } = useAnnouncer();

  useEffect(() => {
    if (open) {
      announce("User menu opened. Use arrow keys to navigate options.", "polite");
    }
  }, [open, announce]);

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
        <DropdownMenuTrigger asChild>
            <button 
              type="button"
              className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-lg p-1"
              aria-label={`User menu for ${user.name}. Role: ${user.role || 'Student'}. Press Enter to open.`}
            >
                <div className="hidden md:flex flex-col items-end">
                    <span className="text-sm font-bold leading-none">
                        {user.name && user.name.split(' ').length > 1 
                            ? `${user.name.split(' ')[0]} ${user.name.split(' ')[1].charAt(0).toUpperCase()}.`
                            : user.name}
                    </span>
                    <span className="text-xs text-muted-foreground font-medium">{user.role ? (user.role.charAt(0) + user.role.slice(1).toLowerCase()) : "Student"}</span>
                </div>
                <Avatar className="h-10 w-10 ring-2 ring-[#4ade80] ring-offset-2">
                    <AvatarImage src={getAvatarUrl(user.avatarUrl)} alt="" />
                    <AvatarFallback className='bg-primary text-primary-foreground'>{user.name?.charAt(0).toUpperCase()}</AvatarFallback>
                </Avatar>
            </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-68" align="end">
            <DropdownMenuLabel className="font-normal bg-primary/10">
                <div className="flex items-center gap-3">
                    <Avatar className="h-12 w-12">
                         <AvatarImage src={getAvatarUrl(user.avatarUrl)} alt={user.name} />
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
                    <DropdownMenuItem asChild className="cursor-pointer hover:bg-muted focus:bg-muted" onClick={() => setViewMode('teacher')}>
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
            <DropdownMenuItem 
              onSelect={logout} 
              className="items-center cursor-pointer hover:bg-muted focus:bg-muted"
              aria-label="Log out of EthioStudy"
            >
                <LogOut className="mr-2 h-4 w-4" aria-hidden="true" />
                <span>Log out</span>
            </DropdownMenuItem>
        </DropdownMenuContent>
    </DropdownMenu>
  );
}

function InstructorMenu({ user, logout, setViewMode }: { user: User; logout: () => void; setViewMode: (mode: 'student' | 'teacher') => void }) {
  const [open, setOpen] = useState(false);
  const { announce } = useAnnouncer();

  useEffect(() => {
    if (open) {
      announce("Instructor menu opened. Use arrow keys to navigate options.", "polite");
    }
  }, [open, announce]);

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
        <DropdownMenuTrigger asChild>
             <button 
               type="button"
               className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-lg p-1"
               aria-label={`Instructor menu for ${user.name}. Press Enter to open.`}
             >
                <div className="hidden md:flex flex-col items-end">
                    <span className="text-sm font-bold leading-none">
                        {user.name && user.name.split(' ').length > 1 
                            ? `${user.name.split(' ')[0]} ${user.name.split(' ')[1].charAt(0).toUpperCase()}.`
                            : user.name}
                    </span>
                    <span className="text-xs text-muted-foreground font-medium">{user.role ? (user.role.charAt(0) + user.role.slice(1).toLowerCase()) : "Instructor"}</span>
                </div>
                <Avatar className="h-10 w-10 ring-2 ring-[#4ade80] ring-offset-2">
                    <AvatarImage src={getAvatarUrl(user.avatarUrl)} alt="" />
                    <AvatarFallback className='bg-primary text-primary-foreground'>{user.name?.charAt(0).toUpperCase()}</AvatarFallback>
                </Avatar>
            </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-64" align="end">
             <DropdownMenuLabel className="font-normal">
                <div className="flex items-center gap-3">
                    <Avatar className="h-12 w-12">
                         <AvatarImage src={getAvatarUrl(user.avatarUrl)} alt={user.name} />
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
                <DropdownMenuItem asChild className="cursor-pointer hover:bg-muted focus:bg-muted" onClick={() => setViewMode('student')}>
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
                    <Link href="/instructor/profile">
                         <Settings className="mr-2 h-4 w-4" />
                        <span>Account settings</span>
                    </Link>
                </DropdownMenuItem>
                 
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
             <DropdownMenuGroup>
               
                 <DropdownMenuItem asChild className="cursor-pointer hover:bg-muted focus:bg-muted">
                    <Link href="/instructor/profile">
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
            <DropdownMenuItem 
              onSelect={logout} 
              className="cursor-pointer hover:bg-muted focus:bg-muted"
              aria-label="Log out of EthioStudy"
            >
                <LogOut className="mr-2 h-4 w-4" aria-hidden="true" />
                <span>Log out</span>
            </DropdownMenuItem>
             
            
        </DropdownMenuContent>
    </DropdownMenu>
  );
}
