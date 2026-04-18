"use client";

import { useCurrentUser } from "@/features/auth/hooks/useCurrentUser";
import { ProfileSkeleton } from "@/components/profile/ProfileSkeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { GeneralTab } from "@/components/profile/GeneralTab";
import { SecurityTab } from "@/components/profile/SecurityTab";
import { PublicProfileTab } from "@/components/profile/PublicProfileTab";
import { ProfileHero } from "@/components/profile/ProfileHero";
import { ApplicationStatus } from "@/components/teach/ApplicationStatus";
import { BadgesTab } from "@/components/profile/BadgesTab";
import { Globe, GraduationCap, Medal, Shield, UserIcon } from "lucide-react";
import { AuthGuard } from "@/features/auth/components/AuthGuard";

export default function ProfilePage() {
  const { data: user, isLoading } = useCurrentUser();
  
  const teacherProfile = user?.teacherProfile;


  if (isLoading) {
    return <ProfileSkeleton />;
  }

  if (!user) {
    return <div>User not found. Please log in.</div>;
  }

  return (
    <AuthGuard>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <ProfileHero user={user} />
      
      <Tabs defaultValue="profile" className="space-y-10">
        <div className="overflow-x-auto pb-2">
            <TabsList className="inline-flex w-auto items-center justify-start gap-1 rounded-2xl bg-muted/40 p-1.5 border border-border/50 backdrop-blur-sm">
            <TabsTrigger 
                value="profile"
                className="flex items-center gap-2 rounded-xl px-6 py-2.5 font-bold transition-all data-[state=active]:bg-card data-[state=active]:text-primary data-[state=active]:shadow-md border border-transparent data-[state=active]:border-border/50"
            >
            <UserIcon className="h-4 w-4" />
            Profile
          </TabsTrigger>

          {/* Instructor Status */}
          {teacherProfile && (
            <>
              <TabsTrigger 
                value="application-status"
                className="flex items-center gap-2 rounded-xl px-6 py-2.5 font-bold transition-all data-[state=active]:bg-card data-[state=active]:text-primary data-[state=active]:shadow-md border border-transparent data-[state=active]:border-border/50"
              >
                <GraduationCap className="h-4 w-4" />
                Instructor Status
              </TabsTrigger>

              <TabsTrigger 
                value="public-profile"
                className="flex items-center gap-2 rounded-xl px-6 py-2.5 font-bold transition-all data-[state=active]:bg-card data-[state=active]:text-primary data-[state=active]:shadow-md border border-transparent data-[state=active]:border-border/50"
              >
                <Globe className="h-4 w-4" />
                Public Profile
              </TabsTrigger>
            </>
          )}

          <TabsTrigger 
            value="security"
            className="flex items-center gap-2 rounded-xl px-6 py-2.5 font-bold transition-all data-[state=active]:bg-card data-[state=active]:text-primary data-[state=active]:shadow-md border border-transparent data-[state=active]:border-border/50"
          >
            <Shield className="h-4 w-4" />
            Account Security
          </TabsTrigger>

          <TabsTrigger 
            value="badges"
            className="flex items-center gap-2 rounded-xl px-6 py-2.5 font-bold transition-all data-[state=active]:bg-card data-[state=active]:text-primary data-[state=active]:shadow-md border border-transparent data-[state=active]:border-border/50"
          >
            <Medal className="h-4 w-4" />
            Badges & Certificates
          </TabsTrigger>
        </TabsList>
        </div>
        
        <TabsContent value="profile" className="space-y-4">
           <GeneralTab user={user} />
        </TabsContent>
        
        {teacherProfile && (
            <>
                <TabsContent value="application-status" className="space-y-4">
                  <ApplicationStatus 
                    teacherProfile={teacherProfile}
                    email={user.email}
                  />
                </TabsContent>

                <TabsContent value="public-profile" className="space-y-4">
                  <PublicProfileTab />
                </TabsContent>
            </>
        )}

        <TabsContent value="security" className="space-y-4">
          <SecurityTab />
        </TabsContent>

        <TabsContent value="badges" className="space-y-4">
          <BadgesTab />
        </TabsContent>
      </Tabs>


    </div>
    </AuthGuard>
  );
}
