export default function Stats() {
  const stats = [
    { label: 'Professionals Upskilled', value: '10,000+' },
    { label: 'Industry Certifications', value: '500+' },
    { label: 'Expert Instructors', value: '150+' },
    { label: 'Active Students', value: '5,000+' },
  ]

  return (
  <div className="bg-muted/50 border-y border-border py-10">
    <div className="mx-auto max-w-7xl px-6 lg:px-8">
      <dl className="grid grid-cols-2 lg:grid-cols-4 text-center divide-x divide-gray-200 gap-y-8 lg:gap-y-0">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col items-center justify-center gap-y-2 px-4"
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
