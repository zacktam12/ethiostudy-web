import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Award, Users } from "lucide-react";
import { Teacher } from "@/features/courses/types";
import { getAvatarUrl } from "@/lib/utils";
import Link from "next/link";

export function InstructorSection({ instructor }: { instructor: Teacher }) {
  if (!instructor) return null;

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Instructor</h2>
      
      <div className="space-y-4">
        <Link href={`/teacher/${instructor.id}`} className="text-xl font-semibold text-primary underline underline-offset-4 decoration-1">{instructor.name}</Link>
        <p className="text-muted-foreground">{instructor.headline}</p>
        
        <div className="flex items-center gap-6">
            <Avatar className="h-28 w-28 border-2 border-border">
                <AvatarImage src={getAvatarUrl(instructor.avatarUrl || "")} alt={instructor.name} />
                <AvatarFallback>{instructor.name.charAt(0)}</AvatarFallback>
            </Avatar>
            
            <ul className="space-y-2 text-sm">
                 <li className="flex items-center gap-2">
                    <Users className="h-4 w-4" />
                    <span>{instructor.totalStudents.toLocaleString()} Students</span>
                </li>
                 {/* Rating and Courses count not in Teacher type yet */}
            </ul>
        </div>
        
        <div className="text-sm leading-relaxed space-y-4">
             <p>{instructor.bio}</p>
        </div>
      </div>
    </div>
  );
}
