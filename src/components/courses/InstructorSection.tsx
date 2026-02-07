import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star, Award, Users, PlayCircle } from "lucide-react";
import { Instructor } from "@/lib/mock-courses";
import { getAvatarUrl } from "@/lib/utils";

export function InstructorSection({ instructor }: { instructor: Instructor }) {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Instructor</h2>
      
      <div className="space-y-4">
        <h3 className="text-xl font-semibold text-primary underline underline-offset-4 decoration-1">{instructor.name}</h3>
        <p className="text-muted-foreground">{instructor.headline}</p>
        
        <div className="flex items-center gap-6">
            <Avatar className="h-28 w-28 border-2 border-border">
                <AvatarImage src={getAvatarUrl(instructor.avatarUrl)} alt={instructor.name} />
                <AvatarFallback>{instructor.name.charAt(0)}</AvatarFallback>
            </Avatar>
            
            <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                    <Star className="h-4 w-4 fill-primary text-primary" />
                    <span>{instructor.rating} Instructor Rating</span>
                </li>
                 <li className="flex items-center gap-2">
                    <Award className="h-4 w-4" />
                    <span>{instructor.students.toLocaleString()} Students</span>
                </li>
                 <li className="flex items-center gap-2">
                    <PlayCircle className="h-4 w-4" />
                    <span>{instructor.courses} Courses</span>
                </li>
            </ul>
        </div>
        
        <div className="text-sm leading-relaxed space-y-4">
             <p>{instructor.bio}</p>
        </div>
      </div>
    </div>
  );
}
