import { BadgeCheck, GraduationCap } from "lucide-react";
import Image from "next/image";

export default function LoginBanner() {
  return (
    <div className="hidden lg:flex w-1/2 bg-primary/5 flex-col justify-center p-12 relative overflow-hidden">
        <div className="max-w-lg z-10 mx-auto">
            <h1 className="text-4xl md:text-5xl font-extrabold text-foreground mb-6 leading-tight">
                Empowering <br/>
                Ethiopia's Future <br/>
                Leaders
            </h1>

            <p className="text-primary text-lg mb-10 leading-relaxed font-medium">
                Join thousands of students and educators connecting, learning, and growing together on the nation's premier e-learning platform.
            </p>
            
            {/* Image Placeholder Card */}
            <div className="relative mb-8 rounded-2xl overflow-hidden shadow-2xl">
                 <div className="h-64 w-full relative">
                     <Image
                        src="/img1.jpg"
                        alt="Studying Students"
                        fill
                        className="object-cover"
                     />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                        {/* Overlay content if needed */}
                     </div>
                </div>
            </div>

            <div className="flex items-center gap-6">
                <div className="flex items-center gap-2 text-primary font-semibold">
                    <BadgeCheck className="w-5 h-5 text-primary fill-current" />
                    <span>Verified Tutors</span>
                </div>
                 <div className="flex items-center gap-2 text-primary font-semibold">
                    <BadgeCheck className="w-5 h-5 text-primary fill-current" />
                    <span>University Certified</span>
                </div>
            </div>
        </div>
    </div>
  );
}
