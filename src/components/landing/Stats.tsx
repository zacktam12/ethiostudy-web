export default function Stats() {
  const stats = [
    { label: 'Professionals Upskilled', value: '10,000+' },
    { label: 'Industry-Recognized Certifications', value: '500+' },
    { label: 'Expert Instructors & Mentors', value: '150+' },
    { label: 'Active Students', value: '5,000+' },

  ]

  return (
  <div className="bg-primary/5 border-y border-border/50 py-7">
    <div className="mx-auto max-w-7xl px-6 lg:px-8">
      <dl className="grid grid-cols-1 lg:grid-cols-4 text-center divide-y lg:divide-y-0 lg:divide-x divide-foreground/20">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col items-center justify-center py-4 lg:py-0 gap-y-2"
          >
            <dd className="text-3xl sm:text-4xl font-bold tracking-tight text-primary">
              {stat.value}
            </dd>
            <dt className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
              {stat.label}
            </dt>
          </div>
        ))}
      </dl>
    </div>
  </div>
);

}
