"use client";

import { useCurrentUser } from "@/features/auth/hooks/useCurrentUser";
import { ProfileSkeleton } from "@/components/profile/ProfileSkeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { GeneralTab } from "@/components/profile/GeneralTab";
import { SecurityTab } from "@/components/profile/SecurityTab";
import { ProfileHero } from "@/components/profile/ProfileHero";
import { Shield, UserIcon } from "lucide-react";
import RoleGuard from "@/features/auth/components/RoleGuard";

export default function AdminProfilePage() {
  const { data: user, isLoading } = useCurrentUser();

  if (isLoading) {
    return <ProfileSkeleton />;
  }

  if (!user) {
    return <div>User not found. Please log in.</div>;
  }

  return (
    <RoleGuard allowedRoles={["ADMIN"]}>
      <div className="space-y-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-in fade-in duration-300">
        <ProfileHero user={user} />
        
        <Tabs defaultValue="profile" className="space-y-6 mt-8">
          <TabsList className="flex w-full items-center justify-start gap-8 rounded-none border-b bg-transparent p-0 overflow-x-auto h-12">
            <TabsTrigger 
              value="profile"
              className="flex items-center gap-2 rounded-none border-b-2 border-transparent bg-transparent pb-4 pt-2 font-medium text-muted-foreground shadow-none transition-none data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:shadow-none"
            >
              <UserIcon className="h-4 w-4" />
              General Profile
            </TabsTrigger>

            <TabsTrigger 
              value="security"
              className="flex items-center gap-2 rounded-none border-b-2 border-transparent bg-transparent pb-4 pt-2 font-medium text-muted-foreground shadow-none transition-none data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:shadow-none"
            >
              <Shield className="h-4 w-4" />
              Account Security
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="profile" className="space-y-4">
             <GeneralTab user={user} />
          </TabsContent>
          
          <TabsContent value="security" className="space-y-4">
            <SecurityTab />
          </TabsContent>
        </Tabs>
      </div>
    </RoleGuard>
  );
}
