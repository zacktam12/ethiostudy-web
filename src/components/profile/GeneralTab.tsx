"use client";

import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, User as UserIcon, Calendar, Shield, Phone, Edit } from "lucide-react";
import { User } from "@/features/auth/types";
import Link from "next/link";

interface GeneralTabProps {
  user: User;
}

export function GeneralTab({ user }: GeneralTabProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-6 md:items-start justify-between">
        <div className="flex flex-col md:flex-row gap-6 md:items-start">
          <div className="flex-shrink-0">
            <Avatar className="h-32 w-32 border-4 border-white shadow-lg">
              <AvatarImage src={user.avatarUrl || undefined} alt={user.name || "User"} />
              <AvatarFallback className="text-4xl bg-primary text-primary-foreground">
                {(user.name || user.firstName || "U").charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
          </div>
          <div className="flex-1 space-y-2 pt-2 text-center md:text-left">
            <h1 className="text-3xl font-bold">{user.name || `${user.firstName} ${user.lastName}`}</h1>
            <p className="text-muted-foreground">{user.email}</p>
            <div className="flex flex-wrap gap-2 justify-center md:justify-start pt-2">
              <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary ring-1 ring-inset ring-primary/20 capitalize">
                {user.role}
              </span>
            </div>
          </div>
        </div>
        <div className="pt-2">
           <Button asChild className="bg-primary text-primary-foreground">
            <Link href="profile/edit">
              <Edit className="mr-2 h-4 w-4" />
              Edit Profile
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="pt-6">
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
            <CardDescription>Your personal details and contact info.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="rounded-full bg-muted p-2">
                <UserIcon className="h-5 w-5 text-muted-foreground" />
              </div>
              <div>
                <p className="text-sm font-medium leading-none">Full Name</p>
                <p className="text-sm text-muted-foreground">{user.name || `${user.firstName} ${user.lastName}`}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="rounded-full bg-muted p-2">
                <Mail className="h-5 w-5 text-muted-foreground" />
              </div>
              <div>
                <p className="text-sm font-medium leading-none">Email Address</p>
                <p className="text-sm text-muted-foreground">{user.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="rounded-full bg-muted p-2">
                <Phone className="h-5 w-5 text-muted-foreground" />
              </div>
              <div>
                <p className="text-sm font-medium leading-none">Phone Number</p>
                <p className="text-sm text-muted-foreground">{user.phoneNumber || "Not provided"}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="pt-6">
          <CardHeader>
            <CardTitle>Account Details</CardTitle>
            <CardDescription>Information about your account type and status.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
             <div className="flex items-center gap-4">
              <div className="rounded-full bg-muted p-2">
                <Shield className="h-5 w-5 text-muted-foreground" />
              </div>
              <div>
                <p className="text-sm font-medium leading-none">Role</p>
                <p className="text-sm text-muted-foreground capitalize">{user.role}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="rounded-full bg-muted p-2">
                <Calendar className="h-5 w-5 text-muted-foreground" />
              </div>
              <div>
                <p className="text-sm font-medium leading-none">Joined</p>
                <p className="text-sm text-muted-foreground">
                   {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : "Member"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="rounded-full bg-muted p-2">
                <UserIcon className="h-5 w-5 text-muted-foreground" />
              </div>
              <div>
                <p className="text-sm font-medium leading-none">Enrollments</p>
                <p className="text-sm text-muted-foreground">
                   {user.enrollmentCount || 0} Courses
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
