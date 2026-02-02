export default function Stats() {
  const stats = [
    { label: 'Professionals Upskilled', value: '10,000+' },
    { label: 'Industry-Recognized Certifications', value: '500+' },
    { label: 'Expert Instructors & Mentors', value: '150+' },
  ]

  return (
    <div className="bg-white py-12 sm:py-16 border-y">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <dl className="grid grid-cols-1 gap-x-8 gap-y-16 text-center lg:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label} className="mx-auto flex max-w-xs flex-col gap-y-4">
              <dt className="text-base leading-7 text-muted-foreground">{stat.label}</dt>
              <dd className="order-first text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}
