import { BadgeCheck, Layout, Users } from 'lucide-react';

export default function WhyEthioStudy() {
    const features = [
        {
          name: 'Industry-Recognized Certifications',
          description:
            'Earn credentials that validate your skills and boost your employability in the competitive job market.',
          icon: BadgeCheck,
        },
        {
          name: 'Flexible Learning Paths',
          description:
            'Access online courses anytime, anywhere, designed to fit the busy schedules of working professionals.',
          icon: Layout,
        },
        {
          name: 'Expert-Led Instruction',
          description:
            'Learn from top industry experts and educators with practical experience and local relevance.',
          icon: Users,
        },
      ]

  return (
  <div className="bg-background py-20 sm:py-28">
    <div className="mx-auto max-w-7xl px-6 lg:px-8">
      
      {/* Section header */}
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Why EthioStudy for Your Career Growth?
        </h2>
        <p className="mt-6 text-lg leading-8 text-muted-foreground">
          We provide a clear pathway for skill acquisition and career advancement,
          tailored for the Ethiopian professional landscape.
        </p>
      </div>

      {/* Features */}
      <div className="mx-auto mt-16 sm:mt-20 lg:mt-24">
        <dl className="grid grid-cols-1 gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.name}
              className="flex flex-col items-center text-center px-6"
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl border border-border bg-muted">
                <feature.icon
                  className="h-7 w-7 text-foreground"
                  aria-hidden="true"
                />
              </div>

              <dt className="text-lg font-semibold text-foreground">
                {feature.name}
              </dt>

              <dd className="mt-3 text-sm leading-6 text-muted-foreground max-w-sm">
                {feature.description}
              </dd>
            </div>
          ))}
        </dl>
      </div>

    </div>
  </div>
);

}
