export default function Stats() {
  const stats = [
    { label: 'Professionals Upskilled', value: '10,000+' },
    { label: 'Industry Certifications', value: '500+' },
    { label: 'Expert Instructors', value: '150+' },
    { label: 'Active Students', value: '5,000+' },
  ]

  return (
    <div className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center justify-center gap-y-3 p-8 rounded-3xl bg-muted/40 border border-border/50 transition-all hover:scale-105 hover:bg-muted/60 hover:shadow-xl hover:shadow-primary/5 group"
            >
              <dd className="text-4xl sm:text-5xl font-extrabold tracking-tighter text-foreground group-hover:text-primary transition-colors">
                {stat.value}
              </dd>
              <dt className="text-xs font-extrabold text-muted-foreground uppercase tracking-widest text-center">
                {stat.label}
              </dt>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
