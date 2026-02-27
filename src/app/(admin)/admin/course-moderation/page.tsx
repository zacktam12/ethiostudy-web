import FilterBar from "./components/FilterBar";
import CourseModerationTable from "./components/CourseModerationTable";
import { mockCourses } from "./mockData";
import { FileClock, Info } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function CourseModerationPage() {
  return (
    <div className="container mx-auto space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Course Moderation</h1>
          <p className="text-muted-foreground">
            Manage and review incoming course submissions for quality assurance.
          </p>
        </div>
 <div className="w-96">
  <Card className="pt-6 w-full border-border shadow-sm overflow-hidden group hover:shadow-md transition-shadow bg-card text-card-foreground">
          <CardHeader>
  <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
    Pending Courses
  </CardTitle>
</CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <FileClock className="h-6 w-6 text-orange-500" />
              <span className="text-3xl font-bold text-foreground">24</span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">Ready for review</p>
          </CardContent>
        </Card>
 </div>
        
      </div>

      <FilterBar />

      <CourseModerationTable data={mockCourses} />

      <div className="mt-8 p-6 bg-muted/50 border border-border rounded-xl flex items-start gap-4">
        <div className="mt-1">
          <Info className="h-5 w-5 text-orange-500" />
        </div>
        <div>
          <h4 className="font-bold text-foreground mb-1">Moderation Guideline Reminder</h4>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Please ensure all video content has clear audio and matches the course title. 
            Courses with missing assessments should be flagged for improvement.
          </p>
        </div>
      </div>
    </div>
  );
}