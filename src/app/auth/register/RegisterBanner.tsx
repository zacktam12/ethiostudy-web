import Image from "next/image";
import { Check, Download, Users } from "lucide-react";

export default function RegisterBanner() {
  return (
    <div className="hidden lg:flex w-1/2 bg-primary/5 flex-col justify-center p-12 relative overflow-hidden">
        
        <div className="max-w-lg z-10">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold mb-8 uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-primary"></span>
                For Students
            </div>

            <h1 className="text-4xl md:text-5xl font-extrabold text-foreground mb-6 leading-tight">
                Unlock Your Potential with <br />
                <span className="text-foreground">EthioStudy</span>
            </h1>

            <p className="text-primary text-lg mb-10 leading-relaxed font-medium">
                Access over 500+ accredited courses tailored for the Ethiopian curriculum. 
                From Grade 9 biology to University entrance exam prep.
            </p>
            
            <div className="space-y-6 mb-12">
                <div className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shrink-0">
                        <Check className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-foreground font-semibold text-lg">Personalized Learning Paths</span>
                </div>
                <div className="flex items-center gap-4">
                     <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <Download className="w-5 h-5 text-primary" />
                    </div>
                    <span className="text-foreground font-semibold text-lg">Download for Offline Access</span>
                </div>
                 <div className="flex items-center gap-4">
                     <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <Users className="w-5 h-5 text-primary" />
                    </div>
                    <span className="text-foreground font-semibold text-lg">Join 50k+ Ethiopian Students</span>
                </div>
            </div>

            <div className="relative mt-8 rounded-2xl overflow-hidden shadow-xl border-4 border-white max-w-md">
                 
                <div className="h-48 w-full relative">
                     <Image
                        src="/img2.jpg"
                        alt="Testimonial Student"
                        fill
                        className="object-cover"
                     />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-6">
                        <p className="text-white font-medium text-lg leading-snug mb-2">&quot;This platform helped me ace my national exams!&quot;</p>
                        <p className="text-primary text-sm font-bold uppercase tracking-wide">– Abebe K., Addis Ababa</p>
                     </div>
                </div>
            </div>
        </div>
    </div>
  );
}
