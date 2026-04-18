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
import { useEffect, useState } from "react";

export default function TeacherProfilePage() {
  const [isMounted, setIsMounted] = useState(false);
  const { data: user, isLoading } = useCurrentUser();
  
  const teacherProfile = user?.teacherProfile;

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted || isLoading) {
    return <ProfileSkeleton />;
  }

  if (!user) {
    return <div>User not found. Please log in.</div>;
  }

  return (
    <AuthGuard>
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 pt-8 space-y-10 animate-in fade-in duration-300">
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

          {/* Instructor Status */}
          
              <TabsTrigger 
                value="application-status"
                className="flex items-center gap-2 rounded-none border-b-2 border-transparent bg-transparent pb-4 pt-2 font-medium text-muted-foreground shadow-none transition-none data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:shadow-none"
              >
                <GraduationCap className="h-4 w-4" />
                Instructor Status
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

        
        </TabsList>
        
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

       
      </Tabs>


    </div>
    </AuthGuard>
  );
}
