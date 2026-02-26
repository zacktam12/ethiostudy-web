import { Skeleton } from "@/components/ui/skeleton";

export default function InstructorDashboardLoading() {
  return (
    <div className="space-y-8 p-6">
      <div className="space-y-2">
        <Skeleton className="h-8 w-[300px]" />
        <Skeleton className="h-4 w-[250px]" />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-[120px] rounded-xl" />
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-7">
        <div className="col-span-4">
          <Skeleton className="h-[350px] rounded-xl w-full" />
        </div>
        <div className="col-span-3">
          <Skeleton className="h-[350px] rounded-xl w-full" />
        </div>
      </div>

      <Skeleton className="h-[400px] rounded-xl w-full" />
    </div>
  );
}
