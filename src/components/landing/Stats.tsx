export default function Stats() {
  const stats = [
    { label: 'Professionals Upskilled', value: '10,000+' },
    { label: 'Industry-Recognized Certifications', value: '500+' },
    { label: 'Expert Instructors & Mentors', value: '150+' },
  ]

  return (
  <div className="bg-white py-4 border-y">
    <div className="mx-auto max-w-7xl px-6 lg:px-8">
      <dl className="grid grid-cols-1 lg:grid-cols-3 text-center divide-y lg:divide-y-0 lg:divide-x">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col items-center justify-center py-8 gap-y-2"
          >
            <dt className="text-base text-muted-foreground">
              {stat.label}
            </dt>
            <dd className="text-3xl sm:text-5xl font-semibold tracking-tight text-foreground">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  </div>
);

}
