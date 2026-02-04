import { Progress } from "@/components/ui/progress";
import { Star } from "lucide-react";

export function StudentFeedback({ rating, ratingCount }: { rating: number; ratingCount: number }) {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Student Feedback</h2>
      
      <div className="flex flex-col md:flex-row gap-8 items-start">
         {/* Rating Big Number */}
         <div className="flex flex-col items-center justify-center p-4">
             <span className="text-6xl font-bold text-foreground">{rating}</span>
             <div className="flex my-2">
                {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className={`h-5 w-5 ${star <= Math.round(rating) ? 'fill-[#E59819] text-[#E59819]' : 'text-gray-300'}`} />
                ))}
             </div>
             <span className="text-sm font-semibold text-primary">Course Rating</span>
         </div>

         {/* Bars */}
         <div className="flex-1 w-full space-y-3">
            {[56, 30, 10, 3, 1].map((percentage, index) => { // Mock percentages for now
                const stars = 5 - index;
                 return (
                    <div key={stars} className="flex items-center gap-3">
                         <Progress value={percentage} className="h-2.5 bg-gray-200" indicatorClassName="bg-gray-500" />
                         <div className="flex items-center gap-1 min-w-[80px]">
                            <div className="flex">
                               {[...Array(5)].map((_, i) => (
                                    <Star key={i} className={`h-3 w-3 ${i < stars ? 'fill-[#E59819] text-[#E59819]' : 'text-gray-300'}`} />
                               ))}
                            </div>
                            <span className="text-xs text-primary underline">{percentage}%</span>
                         </div>
                    </div>
                 )
            })}
         </div>
      </div>
    </div>
  );
}
