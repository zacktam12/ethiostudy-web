import { useState, useMemo } from "react";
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
import { getAvatarUrl } from "@/lib/utils";
import { useUpdateProfile } from "@/features/profile/hooks/useUpdateProfile";
import { useMyLearning } from "@/features/my-learning/hooks/useMyLearning";

interface ProfileHeroProps {
  user: User;
}

export function ProfileHero({ user }: ProfileHeroProps) {
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const { mutate: updateProfile, isPending: isUploading } = useUpdateProfile();
  
  // Real Learning Data
  const { enrolledCourses } = useMyLearning();
  
  const stats = useMemo(() => {
    const completed = enrolledCourses.filter(c => c.progress === 100).length;
    return {
      completed,
      enrolled: enrolledCourses.length,
      badges: completed
    };
  }, [enrolledCourses]);

  const handleUpload = () => {
    if (!selectedFile) return;

    updateProfile(
      { data: {}, file: selectedFile },
      {
        onSuccess: () => {
          setIsUploadOpen(false);
          setSelectedFile(null);
        },
      }
    );
  };

  return (
    <div className="relative w-full overflow-hidden rounded-lg bg-[#0E4F51] text-white">      
      <div className="relative flex flex-col md:flex-row items-center gap-6 px-6 py-8 md:px-10 md:py-10 text-center md:text-left">
        
        <div className="flex flex-col md:flex-row items-center gap-6">
          <div className="relative">
            <Avatar className="h-24 w-24 md:h-28 md:w-28 border-4 border-[#1F6B6D] bg-white">
              <AvatarImage src={getAvatarUrl(user.avatarUrl)} alt={user.name} className="object-cover" />
              <AvatarFallback className="text-3xl font-bold text-[#0E4F51]">
                {(user.name || user.firstName || "U").charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            
            <Dialog open={isUploadOpen} onOpenChange={setIsUploadOpen}>
              <DialogTrigger asChild>
                <button className="absolute bottom-1 right-1 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground ring-2 ring-background transition-transform hover:scale-110">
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
          
          <div className="space-y-1">
            <p className="text-xs md:text-sm font-medium text-gray-300">Welcome,</p>
            <h1 className="text-2xl md:text-3xl font-bold capitalize tracking-tight">{user.name || `${user.firstName} ${user.lastName}`}</h1>
            <div className="mt-2 flex flex-wrap items-center justify-center md:justify-start gap-2">
               <span className="rounded-full bg-white/10 backdrop-blur-md border border-white/20 px-3 py-1 text-[10px] md:text-xs font-black uppercase tracking-widest text-white shadow-sm">
                {user.role || "LEARNER"}
              </span>
               <span className="text-xs md:text-sm text-gray-200 opacity-80">
                {user.email}
              </span>
            </div>
          </div>
        </div>

        {user.role !== "ADMIN" && (
          <div className="hidden lg:flex items-center gap-4 rounded-xl bg-white/10 px-6 py-4 backdrop-blur-sm ml-auto">
             <div className="flex flex-col items-center border-r border-white/20 pr-6">
               <div className="flex items-center gap-2">
                 <BadgeCheck className="h-5 w-5 text-[#FDB022]" />
                 <span className="text-2xl font-bold">{stats.badges}</span>
               </div>
               <span className="text-xs uppercase tracking-wide text-gray-300">Badges</span>
             </div>
             
             <div className="flex flex-col items-center border-r border-white/20 px-6">
               <div className="flex items-center gap-2">
                 <BookOpen className="h-5 w-5 text-[#C89DFD]" />
                 <span className="text-2xl font-bold">{stats.completed}</span>
               </div>
               <span className="text-xs uppercase tracking-wide text-gray-300">Finished</span>
             </div>

             <div className="flex flex-col items-center pl-2">
               <div className="flex items-center gap-2">
                 <GraduationCap className="h-5 w-5 text-[#4ade80]" />
                 <span className="text-2xl font-bold">{stats.enrolled}</span>
               </div>
               <span className="text-xs uppercase tracking-wide text-gray-300">Enrollments</span>
             </div>
          </div>
        )}

      </div>
    </div>
  );
}
