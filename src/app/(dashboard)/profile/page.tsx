"use client";

import { useCurrentUser } from "@/features/auth/hooks/useCurrentUser";
import { ProfileSkeleton } from "@/components/profile/ProfileSkeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { GeneralTab } from "@/components/profile/GeneralTab";
import { SecurityTab } from "@/components/profile/SecurityTab";
import { PublicProfileTab } from "@/components/profile/PublicProfileTab";
import { ProfileHero } from "@/components/profile/ProfileHero";
import { Medal, User as UserIcon, Shield, Globe } from "lucide-react";

export default function ProfilePage() {
  const { data: user, isLoading } = useCurrentUser();

  if (isLoading) {
    return <ProfileSkeleton />;
  }

  if (!user) {
    return <div>User not found. Please log in.</div>;
  }

  return (
    <div className="space-y-6">
      <ProfileHero user={user} />
      
      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="flex w-full items-center justify-start gap-8 rounded-none border-b bg-transparent p-0 overflow-x-auto h-12">
          <TabsTrigger 
            value="profile"
            className="flex items-center gap-2 rounded-none border-b-2 border-transparent bg-transparent pb-4 pt-2 font-medium text-muted-foreground shadow-none transition-none data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:shadow-none"
          >
            <UserIcon className="h-4 w-4" />
            Profile
          </TabsTrigger>
          <TabsTrigger 
            value="public-profile"
            className="flex items-center gap-2 rounded-none border-b-2 border-transparent bg-transparent pb-4 pt-2 font-medium text-muted-foreground shadow-none transition-none data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:shadow-none"
          >
            <Globe className="h-4 w-4" />
            Public Profile
          </TabsTrigger>
          <TabsTrigger 
            value="security"
            className="flex items-center gap-2 rounded-none border-b-2 border-transparent bg-transparent pb-4 pt-2 font-medium text-muted-foreground shadow-none transition-none data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:shadow-none"
          >
            <Shield className="h-4 w-4" />
            Account Security
          </TabsTrigger>
          <TabsTrigger 
            value="badges"
            className="flex items-center gap-2 rounded-none border-b-2 border-transparent bg-transparent pb-4 pt-2 font-medium text-muted-foreground shadow-none transition-none data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:shadow-none"
          >
            <Medal className="h-4 w-4" />
            Badges & Certificates
          </TabsTrigger>
        </TabsList>
        <TabsContent value="profile" className="space-y-4">
           <GeneralTab user={user} />
        </TabsContent>
        <TabsContent value="public-profile" className="space-y-4">
          <PublicProfileTab />
        </TabsContent>
        <TabsContent value="security" className="space-y-4">
          <SecurityTab />
        </TabsContent>
        <TabsContent value="badges" className="min-h-[200px] p-4 text-center text-muted-foreground">
          Badges & Certificates Content
        </TabsContent>
      </Tabs>
    </div>
  );
}
