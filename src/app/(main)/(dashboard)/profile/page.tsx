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
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-10 space-y-8 md:space-y-10">
      <ProfileHero user={user} />
      
      <Tabs defaultValue="profile" className="w-full">
        <TabsList className="flex w-full items-center justify-start gap-2 md:gap-8 rounded-none border-b bg-transparent p-0 overflow-x-auto no-scrollbar h-auto pb-px">
          <TabsTrigger 
            value="profile"
            className="flex items-center gap-2 rounded-none border-b-2 border-transparent bg-transparent px-4 pb-3 pt-2 font-bold text-muted-foreground shadow-none transition-all data-[state=active]:border-primary data-[state=active]:text-primary whitespace-nowrap"
          >
            <UserIcon className="h-4 w-4" />
            Profile
          </TabsTrigger>

          {/* Instructor Status */}
          {teacherProfile && (
            <>
              <TabsTrigger 
                value="application-status"
                className="flex items-center gap-2 rounded-none border-b-2 border-transparent bg-transparent px-4 pb-3 pt-2 font-bold text-muted-foreground shadow-none transition-all data-[state=active]:border-primary data-[state=active]:text-primary whitespace-nowrap"
              >
                <GraduationCap className="h-4 w-4" />
                Instructor Status
              </TabsTrigger>

              <TabsTrigger 
                value="public-profile"
                className="flex items-center gap-2 rounded-none border-b-2 border-transparent bg-transparent px-4 pb-3 pt-2 font-bold text-muted-foreground shadow-none transition-all data-[state=active]:border-primary data-[state=active]:text-primary whitespace-nowrap"
              >
                <Globe className="h-4 w-4" />
                Public Profile
              </TabsTrigger>
            </>
          )}

          <TabsTrigger 
            value="security"
            className="flex items-center gap-2 rounded-none border-b-2 border-transparent bg-transparent px-4 pb-3 pt-2 font-bold text-muted-foreground shadow-none transition-all data-[state=active]:border-primary data-[state=active]:text-primary whitespace-nowrap"
          >
            <Shield className="h-4 w-4" />
            Security
          </TabsTrigger>

          <TabsTrigger 
            value="badges"
            className="flex items-center gap-2 rounded-none border-b-2 border-transparent bg-transparent px-4 pb-3 pt-2 font-bold text-muted-foreground shadow-none transition-all data-[state=active]:border-primary data-[state=active]:text-primary whitespace-nowrap"
          >
            <Medal className="h-4 w-4" />
            Badges
          </TabsTrigger>
        </TabsList>
        
        <div className="pt-8">
            <TabsContent value="profile" className="m-0 border-0 outline-none space-y-4">
               <GeneralTab user={user} />
            </TabsContent>
            
            {teacherProfile && (
                <>
                    <TabsContent value="application-status" className="m-0 border-0 outline-none space-y-4">
                      <ApplicationStatus 
                        teacherProfile={teacherProfile}
                        email={user.email}
                      />
                    </TabsContent>

                    <TabsContent value="public-profile" className="m-0 border-0 outline-none space-y-4">
                      <PublicProfileTab />
                    </TabsContent>
                </>
            )}

            <TabsContent value="security" className="m-0 border-0 outline-none space-y-4">
              <SecurityTab />
            </TabsContent>

            <TabsContent value="badges" className="m-0 border-0 outline-none space-y-4">
              <BadgesTab />
            </TabsContent>
        </div>
      </Tabs>
    </div>
    </AuthGuard>
  );
}
