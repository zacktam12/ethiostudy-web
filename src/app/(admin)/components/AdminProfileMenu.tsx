"use client";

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
import { getAvatarUrl } from '@/lib/utils';
import { useViewMode } from '@/features/auth/context/ViewModeContext';


interface AdminProfileMenuProps {
  user: User;
  logout: () => void;
}

export default function AdminProfileMenu({ user, logout }: AdminProfileMenuProps) {
  return (
    <DropdownMenu>
        <DropdownMenuTrigger asChild>
             <div className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity">
                <div className="hidden md:flex flex-col items-end">
                    <span className="text-sm font-bold leading-none">
                        {user.name && user.name.split(' ').length > 1 
                            ? `${user.name.split(' ')[0]} ${user.name.split(' ')[1].charAt(0).toUpperCase()}.`
                            : user.name}
                    </span>
                    <span className="text-xs text-muted-foreground font-medium">Admin</span>
                </div>
                <Avatar className="h-10 w-10 ring-2 ring-[#4ade80] ring-offset-2">
                    <AvatarImage src={user.avatarUrl || undefined} alt={user.name} />
                    <AvatarFallback className='bg-primary text-primary-foreground'>{user.name?.charAt(0).toUpperCase()}</AvatarFallback>
                </Avatar>
            </div>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-64" align="end" forceMount>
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
