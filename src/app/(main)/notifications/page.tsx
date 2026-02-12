"use client";

import { useNotifications } from "@/features/notifications/hooks/useNotifications";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  CheckCheck, 
  Trash2, 
  Bell, 
  Info,
  CheckCircle2,
  AlertCircle,
  XCircle,
  BookOpen,
  MoreVertical
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { AuthGuard } from "@/features/auth/components/AuthGuard";

export default function NotificationsPage() {
  return (
    <AuthGuard>
      <NotificationsContent />
    </AuthGuard>
  );
}

function NotificationsContent() {
  const { 
    notifications, 
    unreadCount, 
    isLoading, 
    markAsRead, 
    markAllAsRead, 
    clearAll 
  } = useNotifications();

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <div className="animate-pulse space-y-4">
          <div className="h-8 w-48 bg-muted rounded mb-6" />
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-24 bg-muted rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  const getIcon = (type: string) => {
    switch (type) {
      case 'success': return <CheckCircle2 className="h-5 w-5 text-green-600" />;
      case 'warning': return <AlertCircle className="h-5 w-5 text-amber-600" />;
      case 'error': return <XCircle className="h-5 w-5 text-red-600" />;
      case 'course_update': return <BookOpen className="h-5 w-5 text-blue-600" />;
      default: return <Info className="h-5 w-5 text-primary" />;
    }
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    
    // Less than 1 hour
    if (diff < 3600000) {
      const mins = Math.floor(diff / 60000);
      return `${mins}m ago`;
    }
    // Less than 24 hours
    if (diff < 86400000) {
      const hours = Math.floor(diff / 3600000);
      return `${hours}h ago`;
    }
    // Less than 7 days
    if (diff < 604800000) {
      const days = Math.floor(diff / 86400000);
      return `${days}d ago`;
    }
    return date.toLocaleDateString();
  };

  const unreadNotifications = notifications.filter(n => !n.isRead);
  const readNotifications = notifications.filter(n => n.isRead);

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl min-h-[80vh]">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight">Notifications</h1>
          <p className="text-sm text-muted-foreground">
            Stay updated with your learning journey
          </p>
        </div>
        
        <div className="flex items-center gap-2">
           {notifications.length > 0 && (
             <DropdownMenu>
               <DropdownMenuTrigger asChild>
                 <Button variant="ghost" size="icon" className="h-8 w-8">
                   <MoreVertical className="h-4 w-4" />
                 </Button>
               </DropdownMenuTrigger>
               <DropdownMenuContent align="end">
                 <DropdownMenuItem onClick={markAllAsRead} disabled={unreadCount === 0}>
                   <CheckCheck className="mr-2 h-4 w-4" />
                   Mark all as read
                 </DropdownMenuItem>
                 <DropdownMenuItem onClick={clearAll} className="text-red-600 focus:text-red-600">
                   <Trash2 className="mr-2 h-4 w-4" />
                   Clear all
                 </DropdownMenuItem>
               </DropdownMenuContent>
             </DropdownMenu>
           )}
        </div>
      </div>

      {notifications.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center border rounded-xl border-dashed bg-muted/20">
          <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mb-4">
            <Bell className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold">No notifications</h3>
          <p className="text-muted-foreground text-sm max-w-xs mt-2">
            You're all visible! We'll notify you when there's something new.
          </p>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Unread Section */}
          {unreadNotifications.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 px-1">
                <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                  New
                </h2>
                <Badge variant="secondary" className="h-5 px-1.5 min-w-[1.25rem]">
                  {unreadNotifications.length}
                </Badge>
              </div>
              <div className="grid gap-3">
                {unreadNotifications.map((notification) => (
                  <NotificationItem 
                    key={notification.id} 
                    notification={notification} 
                    getIcon={getIcon}
                    formatTime={formatTime}
                    markAsRead={markAsRead}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Read Section */}
          {readNotifications.length > 0 && (
            <div className="space-y-3">
              <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider px-1">
                Earlier
              </h2>
              <div className="grid gap-3">
                {readNotifications.map((notification) => (
                  <NotificationItem 
                    key={notification.id} 
                    notification={notification} 
                    getIcon={getIcon}
                    formatTime={formatTime}
                    markAsRead={markAsRead}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function NotificationItem({ notification, getIcon, formatTime, markAsRead }: any) {
  return (
    <Card 
      className={cn(
        "group relative overflow-hidden transition-all hover:shadow-sm border-l-4",
        !notification.isRead 
          ? "border-l-primary bg-primary/5 dark:bg-primary/10" 
          : "border-l-transparent opacity-80 hover:opacity-100"
      )}
      onClick={() => !notification.isRead && markAsRead(notification.id)}
    >
      <div className="p-4 flex gap-4">
        {/* Icon */}
        <div className="shrink-0 mt-0.5">
          <div className={cn(
            "h-10 w-10 rounded-full flex items-center justify-center transition-colors",
            !notification.isRead ? "bg-background shadow-sm" : "bg-muted"
          )}>
            {getIcon(notification.type)}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0 space-y-1">
          <div className="flex items-center justify-between gap-2">
            <h3 className={cn(
              "text-sm font-medium leading-none truncate pr-4",
              !notification.isRead ? "text-foreground" : "text-muted-foreground"
            )}>
              {notification.title}
            </h3>
            <span className="text-xs text-muted-foreground whitespace-nowrap shrink-0">
              {formatTime(notification.createdAt)}
            </span>
          </div>
          
          <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
            {notification.message}
          </p>

          {notification.link && (
            <div className="pt-2">
              <Button asChild variant="link" size="sm" className="h-auto p-0 text-primary font-medium">
                <Link href={notification.link}>
                  {notification.actionLabel || "View Details"} &rarr;
                </Link>
              </Button>
            </div>
          )}
        </div>

        {/* Unread Indicator Object (Visual only) */}
        {!notification.isRead && (
           <span className="absolute top-4 right-4 h-2 w-2 rounded-full bg-primary" />
        )}
      </div>
    </Card>
  );
}
