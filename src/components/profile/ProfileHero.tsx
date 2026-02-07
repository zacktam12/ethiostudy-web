import { useState } from "react";
import { BadgeCheck, BookOpen, Camera, GraduationCap, Loader2 } from "lucide-react";
import { User } from "@/features/auth/types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { FileUploadDropzone } from "@/components/common/FileUploadDropzone";
import { toast } from "sonner";

interface ProfileHeroProps {
  user: User;
}

export function ProfileHero({ user }: ProfileHeroProps) {
  // Debug to check what data is actually coming in
  // eslint-disable-next-line
  console.log("ProfileHero User Data:", user);
  
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleUpload = async () => {
    if (!selectedFile) return;

    setIsUploading(true);
    try {
      // Simulate API upload
      await new Promise((resolve) => setTimeout(resolve, 2000));
      console.log("Uploading file:", selectedFile);
      toast.success("Profile photo updated successfully!");
      setIsUploadOpen(false);
      setSelectedFile(null);
    } catch (error) {
      toast.error("Failed to update profile photo.");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="relative w-full overflow-hidden rounded-lg bg-[#0E4F51] text-white">
      {/* Background Pattern Overlay (Optional gradient/pattern to match image depth) */}
      <div className="absolute inset-0 bg-[linear-gradient(110deg,#0E4F51_0%,#136264_100%)] opacity-50" />
      
      {/* Decorative Circles (Approximation of background) */}
      <div className="absolute -right-16 -top-24 h-64 w-64 rounded-full bg-white/5 opacity-50 blur-3xl" />
      <div className="absolute right-32 top-10 h-32 w-32 rounded-full bg-primary/10 opacity-30 blur-2xl" />

      <div className="relative flex flex-col items-center gap-6 px-6 py-8 md:flex-row md:justify-between md:px-10 md:py-10">
        
        {/* Left: Avatar & Info */}
        <div className="flex flex-col items-center gap-6 md:flex-row">
          <div className="relative">
            <Avatar className="h-28 w-28 border-4 border-[#1F6B6D] bg-white">
              <AvatarImage src={user.avatarUrl || ""} alt={user.name} />
              <AvatarFallback className="text-3xl font-bold text-[#0E4F51]">
                {(user.name || user.firstName || "U").charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            
            <Dialog open={isUploadOpen} onOpenChange={setIsUploadOpen}>
              <DialogTrigger asChild>
                <button className="absolute bottom-1 right-1 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground ring-2 ring-background transition-transform hover:scale-110 focus:outline-none focus:ring-4 focus:ring-primary/50">
                  <Camera className="h-4 w-4" />
                </button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Update Profile Photo</DialogTitle>
                  <DialogDescription>
                    Upload a new picture to personalize your profile.
                  </DialogDescription>
                </DialogHeader>
                <div className="py-4">
                  <FileUploadDropzone
                     value={selectedFile}
                     onChange={setSelectedFile}
                     accept={{ "image/*": [".png", ".jpg", ".jpeg", ".gif"] }}
                     variant="avatar"
                  />
                </div>
                <DialogFooter className="flex gap-2 sm:justify-end">
                   <Button variant="outline" onClick={() => setIsUploadOpen(false)} disabled={isUploading}>
                     Cancel
                   </Button>
                   <Button 
                      onClick={handleUpload} 
                      disabled={!selectedFile || isUploading}
                      className="bg-primary hover:bg-primary/90"
                    >
                      {isUploading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                      Save Changes
                   </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>

          </div>
          
          <div className="text-center md:text-left">
            <p className="text-sm font-medium text-gray-200">Welcome,</p>
            <h1 className="text-3xl font-bold capitalize">{user.name || `${user.firstName} ${user.lastName}`}</h1>
            <div className="mt-2 flex flex-wrap items-center justify-center gap-2 md:justify-start">
               {/* Role Badge */}
               <span className="rounded bg-[#1F6B6D] px-2 py-0.5 text-xs font-semibold uppercase tracking-wider text-white">
                {user.role || "LEARNER"}
              </span>
              {/* <span className="text-gray-300">•</span>
              <span className="text-sm text-gray-200"> */}
                {/* Fallback to something if bio/school not available */}
                {/* Networking Academy
              </span> */}
            </div>
          </div>
        </div>

        {/* Right: Stats */}
        <div className="flex items-center gap-4 rounded-xl bg-white/10 px-6 py-4 backdrop-blur-sm">
           <div className="flex flex-col items-center border-r border-white/20 pr-6">
             <div className="flex items-center gap-2">
               <BadgeCheck className="h-5 w-5 text-[#FDB022]" /> {/* Gold color for badge icon */}
               <span className="text-2xl font-bold">1</span>
             </div>
             <span className="text-xs uppercase tracking-wide text-gray-300">Badges Earned</span>
           </div>
           
           <div className="flex flex-col items-center pl-2">
             <div className="flex items-center gap-2">
               <BookOpen className="h-5 w-5 text-[#C89DFD]" /> {/* Purple color for book icon */}
               <span className="text-2xl font-bold">1</span>
             </div>
             <span className="text-xs uppercase tracking-wide text-gray-300">Courses Completed</span>
           </div>

           <div className="flex flex-col items-center border-l border-white/20 pl-6">
             <div className="flex items-center gap-2">
               <GraduationCap className="h-5 w-5 text-[#4ade80]" /> {/* Green color for cap icon */}
               <span className="text-2xl font-bold">{user.enrollmentCount !== undefined ? user.enrollmentCount : 2}</span>
             </div>
             <span className="text-xs uppercase tracking-wide text-gray-300">Total Enrollments</span>
           </div>
        </div>

      </div>
    </div>
  );
}
