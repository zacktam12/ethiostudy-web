"use client";

import { Bell, Loader2, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNotifications } from "@/features/notifications/hooks/useNotifications";
import { getNotificationIcon, formatNotificationDate } from "@/utils/notification.utils";
import Link from "next/link";
import { getNotificationActionUrl } from "@/utils/notification.utils";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Notification } from "@/features/notifications/types/notification.types";

export default function NotificationsPage() {
  const { notifications, unreadCount, isLoading, markAsRead, markAllAsRead, deleteNotification } = useNotifications();
  const { role } = useAuth();
  
  const isInstructorRole = role === 'INSTRUCTOR' || role === 'TEACHER';
  const isInstructorNotification = (n: Notification) => 
    n.type === 'PAYMENT' || (n.type === 'COURSE' && n.data?.rating);

  const studentNotifications = notifications.filter(n => !isInstructorNotification(n));
  const instructorNotifications = notifications.filter(n => isInstructorNotification(n));

  const studentUnreadCount = studentNotifications.filter(n => !n.isRead).length;
  const instructorUnreadCount = instructorNotifications.filter(n => !n.isRead).length;

  const renderNotificationList = (list: Notification[], emptyMsg: string) => {
    if (isLoading) {
      return (
        <div className="p-12 text-center flex flex-col items-center justify-center">
          <Loader2 className="w-10 h-10 animate-spin text-muted-foreground" />
          <p className="mt-4 text-muted-foreground">Loading your notifications...</p>
        </div>
      );
    }

    if (list.length === 0) {
      return (
        <div className="p-12 text-center flex flex-col items-center justify-center">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
            <Bell className="w-8 h-8 text-muted-foreground/50" />
          </div>
          <h3 className="text-lg font-bold text-foreground mb-1">Catch up quickly!</h3>
          <p className="text-muted-foreground max-w-sm mx-auto">
            {emptyMsg}
          </p>
        </div>
      );
    }

    return (
      <div className="divide-y divide-border">
        {list.map((notification) => {
          return (
            <div 
              key={notification.id} 
              className={`p-5 sm:p-6 hover:bg-muted/50 transition-colors flex gap-4 ${!notification.isRead ? 'bg-primary/5' : ''}`}
            >
              <div className="flex-shrink-0 mt-1 relative">
                 {!notification.isRead && (
                   <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-blue-600 rounded-full border-2 border-card" />
                 )}
                 <div className={`w-10 h-10 rounded-full flex items-center justify-center
                    ${notification.type === 'COURSE' ? 'bg-green-100 dark:bg-green-900/30' : 
                      notification.type === 'PAYMENT' ? 'bg-amber-100 dark:bg-amber-900/30' :
                      notification.type === 'SYSTEM' ? 'bg-blue-100 dark:bg-blue-900/30' :
                      'bg-muted'}
                 `}>
                    {getNotificationIcon(notification.type)}
                 </div>
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4 mb-1">
                  <h3 className={`text-base font-semibold truncate ${!notification.isRead ? 'text-foreground' : 'text-muted-foreground'}`}>
                    {notification.title}
                  </h3>
                  <span className="text-xs text-muted-foreground whitespace-nowrap">
                    {formatNotificationDate(notification.createdAt)}
                  </span>
                </div>
                <p className={`text-sm leading-relaxed ${!notification.isRead ? 'text-foreground/90' : 'text-muted-foreground'}`}>
                  {notification.message}
                </p>
                
                <div className="mt-3 flex items-center gap-4">
                  {getNotificationActionUrl(notification.type, notification.data, false) && (
                    <Button variant="link" asChild className="h-auto p-0 text-primary font-semibold text-sm">
                      <Link href={getNotificationActionUrl(notification.type, notification.data, false)}>
                        View Details
                      </Link>
                    </Button>
                  )}
                  
                  {!notification.isRead && (
                     <Button 
                       variant="link" 
                       onClick={() => markAsRead(notification.id)}
                       className="h-auto p-0 text-muted-foreground hover:text-foreground font-medium text-sm"
                     >
                       Mark as read
                     </Button>
                  )}
                  <div className="flex-1" />
                  <Button 
                    variant="ghost" 
                    size="icon"
                    onClick={(e) => {
                      e.preventDefault();
                      deleteNotification(notification.id);
                    }}
                    className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                    title="Delete notification"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16 min-h-screen">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-border">
        <div>
          <h1 className="text-4xl font-extrabold text-foreground tracking-tight">Notifications</h1>
          <p className="text-muted-foreground mt-2 font-medium">
            You have {unreadCount} unread message{unreadCount !== 1 ? 's' : ''}.
          </p>
        </div>
        
        {unreadCount > 0 && (
          <Button variant="outline" className="text-sm font-bold rounded-xl border-border/50 h-11 px-6 hover:bg-muted/50 transition-all" onClick={() => markAllAsRead()}>
            Mark all as read
          </Button>
        )}
      </div>

      <Tabs defaultValue={isInstructorRole ? "instructor" : "student"} className="w-full">
          {isInstructorRole && (
            <TabsList className="mb-8 bg-muted/40 p-1 rounded-2xl border border-border/50 backdrop-blur-sm h-auto inline-flex overflow-hidden">
              <TabsTrigger 
                value="instructor" 
                className="rounded-xl data-[state=active]:bg-card data-[state=active]:shadow-md px-8 py-2.5 font-bold transition-all data-[state=active]:text-primary border border-transparent data-[state=active]:border-border/50"
              >
                Instructor {instructorUnreadCount > 0 && `(${instructorUnreadCount})`}
              </TabsTrigger>
              <TabsTrigger 
                value="student"
                className="rounded-xl data-[state=active]:bg-card data-[state=active]:shadow-md px-8 py-2.5 font-bold transition-all data-[state=active]:text-primary border border-transparent data-[state=active]:border-border/50"
              >
                Student {studentUnreadCount > 0 && `(${studentUnreadCount})`}
              </TabsTrigger>
            </TabsList>
          )}

          <div className="bg-card border border-border/50 rounded-3xl shadow-xl overflow-hidden mb-20">
            {isInstructorRole ? (
              <>
                <TabsContent value="instructor" className="m-0 border-0 outline-none">
                  {renderNotificationList(instructorNotifications, "No instructor notifications right now.")}
                </TabsContent>
                <TabsContent value="student" className="m-0 border-0 outline-none">
                  {renderNotificationList(studentNotifications, "No student notifications right now.")}
                </TabsContent>
              </>
            ) : (
              renderNotificationList(studentNotifications, "You are all caught up. No new notifications in your inbox right now.")
            )}
          </div>
      </Tabs>
      
    </div>
  );
}
