"use client"

import { usePlatformStats } from "@/features/public/hooks/usePlatformStats";

export default function Stats() {
  const { data: statsData, isLoading } = usePlatformStats();

  const stats = [
    { 
      label: 'Professionals Upskilled', 
      value: statsData ? `${statsData.professionalsUpskilled.toLocaleString()}+` : '10,000+' 
    },
    { 
      label: 'Industry Certifications', 
      value: statsData ? `${statsData.industryCertifications.toLocaleString()}+` : '500+' 
    },
    { 
      label: 'Expert Instructors', 
      value: statsData ? `${statsData.expertInstructors.toLocaleString()}+` : '150+' 
    },
    { 
      label: 'Active Students', 
      value: statsData ? `${statsData.activeStudents.toLocaleString()}+` : '5,000+' 
    },
  ];

  return (
    <div className="bg-muted/50 border-y border-border py-10">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <dl className="grid grid-cols-2 lg:grid-cols-4 text-center divide-x divide-border gap-y-8 lg:gap-y-0">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className={`flex flex-col items-center justify-center gap-y-2 px-4 transition-opacity duration-500 ${isLoading ? 'opacity-50' : 'opacity-100'}`}
            >
              <dd className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
                {stat.value}
              </dd>
              <dt className="text-sm font-bold text-muted-foreground">
                {stat.label}
              </dt>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
