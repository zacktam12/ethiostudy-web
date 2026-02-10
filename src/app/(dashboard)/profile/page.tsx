"use client";

import { useCurrentUser } from "@/features/auth/hooks/useCurrentUser";
import { ProfileSkeleton } from "@/components/profile/ProfileSkeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { GeneralTab } from "@/components/profile/GeneralTab";
import { SecurityTab } from "@/components/profile/SecurityTab";
import { PublicProfileTab } from "@/components/profile/PublicProfileTab";
import { ProfileHero } from "@/components/profile/ProfileHero";
import { ApplicationStatus } from "@/components/teach/ApplicationStatus";
import { ApplicationDecisionModal } from "@/components/teach/ApplicationDecisionModal";
import { useState, useEffect } from "react";
import { Globe, GraduationCap, Medal, Shield, UserIcon } from "lucide-react";

export default function ProfilePage() {
  const { data: user, isLoading } = useCurrentUser();
  const [showDecisionModal, setShowDecisionModal] = useState(false);
  
  const teacherProfile = user?.teacherProfile;
  const applicationStatus = teacherProfile?.status;
  const rejectionReason = teacherProfile?.verifications?.[0]?.adminNotes || undefined;

  useEffect(() => {
    // Show modal if application is approved or rejected
    // In a real app, you might want to check if the user has already seen this notification
    if (applicationStatus === "APPROVED" || applicationStatus === "REJECTED") {
        setShowDecisionModal(true);
    }
  }, [applicationStatus]);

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

          {/* Moved Instructor Status here */}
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
        
        <TabsContent value="application-status" className="space-y-4">
          {teacherProfile ? (
            <ApplicationStatus 
              teacherProfile={teacherProfile}
              email={user.email}
            />
          ) : (
             <div className="flex flex-col items-center justify-center p-12 border rounded-lg bg-muted/10 text-center space-y-4">
                <div className="p-4 bg-primary/10 rounded-full">
                    <GraduationCap className="w-8 h-8 text-primary" />
                </div>
                <div className="space-y-2 max-w-md">
                    <h3 className="text-xl font-semibold">Become an Instructor</h3>
                    <p className="text-muted-foreground">Top instructors from around the world teach millions of students on Ethio-Study. We provide the tools and skills to teach what you love.</p>
                </div>
                <a href="/teacher-apply" className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2">
                    Start Your Application
                </a>
             </div>
          )}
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

      {/* Application Decision Modal */}
      <ApplicationDecisionModal 
        isOpen={showDecisionModal} 
        onClose={() => setShowDecisionModal(false)}
        status={applicationStatus === "APPROVED" ? "approved" : "rejected"}
        rejectionReason={rejectionReason || ""}
      />
    </div>
  );
}
