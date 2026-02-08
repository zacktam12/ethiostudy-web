import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";

export function ProfileSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="relative w-full overflow-hidden rounded-lg bg-muted/50 h-[200px]">
        <div className="relative flex flex-col items-center gap-6 px-6 py-8 md:flex-row md:justify-between md:px-10 md:py-10 h-full">
          
          <div className="flex flex-col items-center gap-6 md:flex-row w-full md:w-auto">
            <Skeleton className="h-28 w-28 rounded-full border-4 border-background" />
            
            <div className="space-y-2 text-center md:text-left">
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-8 w-48" />
              <Skeleton className="h-5 w-24 rounded" />
            </div>
          </div>

          <div className="hidden md:flex items-center gap-4 rounded-xl bg-background/50 px-6 py-4">
             <div className="flex flex-col items-center gap-2 pr-6 border-r border-border">
               <Skeleton className="h-8 w-8 rounded" />
               <Skeleton className="h-3 w-20" />
             </div>
             <div className="flex flex-col items-center gap-2 px-6 border-r border-border">
               <Skeleton className="h-8 w-8 rounded" />
               <Skeleton className="h-3 w-24" />
             </div>
             <div className="flex flex-col items-center gap-2 pl-6">
               <Skeleton className="h-8 w-8 rounded" />
               <Skeleton className="h-3 w-24" />
             </div>
          </div>

        </div>
      </div>
      
      <div className="flex w-full items-center justify-start gap-8 border-b pb-4 pt-2">
        <Skeleton className="h-6 w-24" />
        <Skeleton className="h-6 w-32" />
        <Skeleton className="h-6 w-36" />
        <Skeleton className="h-6 w-40" />
      </div>

      <Card className="border shadow-sm mt-6">
          <CardContent className="space-y-8 p-6">
            
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <Skeleton className="h-6 w-48" />
                <Skeleton className="h-4 w-64" />
              </div>
              <Skeleton className="h-9 w-28 rounded-md" />
            </div>

            <div className="space-y-8 mt-8">
                <div className="space-y-4">
                  <Skeleton className="h-5 w-32" />
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-12" />
                      <Skeleton className="h-10 w-full rounded-md" />
                    </div>
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-12" />
                      <Skeleton className="h-10 w-full rounded-md" />
                    </div>
                  </div>
                </div>

                <div className="w-full border-t my-6" />

                <div className="space-y-4">
                  <Skeleton className="h-5 w-32" />
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-20" />
                      <Skeleton className="h-10 w-full rounded-md" />
                    </div>
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-20" />
                      <Skeleton className="h-10 w-full rounded-md" />
                    </div>
                    <div className="md:col-span-2 space-y-2">
                      <Skeleton className="h-4 w-10" />
                      <Skeleton className="h-32 w-full rounded-md" />
                    </div>
                  </div>
                </div>
            </div>

          </CardContent>
      </Card>
    </div>
  );
}
