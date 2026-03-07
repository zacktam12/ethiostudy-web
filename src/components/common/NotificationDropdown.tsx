"use client";

import { Bell, Loader2, Trash2 } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useNotifications } from "@/features/notifications/hooks/useNotifications";
import { useState } from "react";
import { formatNotificationDate, getNotificationActionUrl, getNotificationIcon } from "@/utils/notification.utils";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Notification } from "@/features/notifications/types/notification.types";

export function NotificationDropdown() {
  const { notifications, unreadCount, isLoading, markAsRead, markAllAsRead, deleteNotification } = useNotifications();
  const [isOpen, setIsOpen] = useState(false);
  const { role } = useAuth();

  const isInstructorRole = role === "INSTRUCTOR" || role === "TEACHER";
  const isAdminRole = role === "ADMIN";

  const isInstructorNotification = (n: Notification) =>
    n.type === "PAYMENT" ||
    n.type === "VERIFICATION" ||
    (n.type === "COURSE" && n.data?.rating);

  const studentNotifications = notifications.filter((n) => !isInstructorNotification(n));
  const instructorNotifications = notifications.filter((n) => isInstructorNotification(n));

  const studentUnreadCount = studentNotifications.filter((n) => !n.isRead).length;
  const instructorUnreadCount = instructorNotifications.filter((n) => !n.isRead).length;

  const handleNotificationClick = (id: string, isRead: boolean) => {
    if (!isRead) markAsRead(id);
  };

  const renderNotificationList = (list: Notification[], emptyMsg: string) => {
    if (isLoading) {
      return (
        <div className="flex justify-center py-6">
          <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
        </div>
      );
    }

    if (list.length === 0) {
      return (
        <div className="py-8 text-center text-sm text-muted-foreground">
          {emptyMsg}
        </div>
      );
    }

    return (
      <div>
        {list.slice(0, 5).map((notification) => (
          <Link
            key={notification.id}
            href={getNotificationActionUrl(notification.type, notification.data)}
            onClick={() => handleNotificationClick(notification.id, notification.isRead)}
            className={`group block px-4 py-3 border-b last:border-0 hover:bg-muted/40 transition relative ${
              !notification.isRead ? "bg-muted/20" : ""
            }`}
          >
            <div className="flex gap-3 pr-6">
              
              {/* Unread Dot */}
              {!notification.isRead && (
                <div className="mt-2 h-2 w-2 rounded-full bg-blue-600 shrink-0" />
              )}

              <div className="flex-1">
                <p className="text-sm font-medium text-foreground line-clamp-1 flex items-center gap-2">
                  <span className="shrink-0">{getNotificationIcon(notification.type)}</span>
                  {notification.title}
                </p>

                <p className="text-xs text-muted-foreground line-clamp-2 mt-1">
                  {notification.message}
                </p>

                <p className="text-[11px] text-muted-foreground mt-1">
                  {formatNotificationDate(notification.createdAt)}
                </p>
              </div>
            </div>

            {/* Delete button shown on hover */}
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-2 top-1/2 -translate-y-1/2 h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                deleteNotification(notification.id);
              }}
            >
              <Trash2 className="h-4 w-4 text-muted-foreground hover:text-destructive" />
            </Button>
          </Link>
        ))}
      </div>
    );
  };

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      {/* Bell Button */}
      <Button variant="ghost" size="icon" asChild className="relative">
        <Link href={isAdminRole ? "/admin/notifications" : "/notifications"}>
          <Bell className="h-5 w-5" />

          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 flex items-center justify-center min-w-[18px] h-[18px] rounded-full bg-blue-600 text-[10px] text-white font-semibold">
              {unreadCount > 9 ? "9+" : unreadCount}
            </span>
          )}
        </Link>
      </Button>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-80 z-50">
          <div className="rounded-xl border bg-popover shadow-xl overflow-hidden">

            {/* Header */}
            <div className="px-4 py-3 border-b flex items-center justify-between">
              <h3 className="text-sm font-semibold">Notifications</h3>
              {unreadCount > 0 && (
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="h-auto p-0 text-xs font-semibold text-primary hover:bg-transparent hover:underline"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    markAllAsRead();
                  }}
                >
                  Mark all as read
                </Button>
              )}
            </div>

            {/* Content */}
            {isAdminRole ? (
              <div className="max-h-[320px] overflow-y-auto">
                {renderNotificationList(notifications, "No notifications")}
              </div>
            ) : (
              <Tabs
                defaultValue={isInstructorRole ? "instructor" : "student"}
                className="w-full"
              >
                {isInstructorRole && (
                  <TabsList className="grid grid-cols-2 rounded-none border-b bg-transparent">
                    <TabsTrigger value="instructor" className="text-xs">
                      Instructor
                      {instructorUnreadCount > 0 && ` (${instructorUnreadCount})`}
                    </TabsTrigger>

                    <TabsTrigger value="student" className="text-xs">
                      Student
                      {studentUnreadCount > 0 && ` (${studentUnreadCount})`}
                    </TabsTrigger>
                  </TabsList>
                )}

                <div className="max-h-[320px] overflow-y-auto">
                  {isInstructorRole ? (
                    <>
                      <TabsContent value="instructor" className="m-0">
                        {renderNotificationList(
                          instructorNotifications,
                          "No instructor notifications"
                        )}
                      </TabsContent>

                      <TabsContent value="student" className="m-0">
                        {renderNotificationList(
                          studentNotifications,
                          "No student notifications"
                        )}
                      </TabsContent>
                    </>
                  ) : (
                    renderNotificationList(studentNotifications, "No notifications")
                  )}
                </div>
              </Tabs>
            )}

            {/* Footer */}
            <div className="border-t p-2">
              <Button
                variant="ghost"
                size="sm"
                className="w-full font-medium"
                asChild
              >
                <Link href={isAdminRole ? "/admin/notifications" : "/notifications"}>View all notifications</Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}