import Image from 'next/image';
import { BadgeCheck, Layout, Users } from 'lucide-react';

export default function WhyEthioStudy() {
  const features = [
    {
      name: 'Industry-Recognized Certifications',
      description: 'Earn credentials that validate your skills and boost your employability in the competitive job market.',
      icon: BadgeCheck,
    },
    {
      name: 'Flexible Learning Paths',
      description: 'Access online courses anytime, anywhere, designed to fit the busy schedules of working professionals.',
      icon: Layout,
    },
    {
      name: 'Expert-Led Instruction',
      description: 'Learn from top industry experts and educators with practical experience and local relevance.',
      icon: Users,
    },
  ];

  return (
    <div className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-6">
              Why EthioStudy for Your Career Growth?
            </h2>
            <p className="text-lg text-muted-foreground mb-10">
              We provide a clear pathway for skill acquisition and career advancement, tailored for the Ethiopian professional landscape.
            </p>
            <dl className="mt-10 space-y-8">
              {features.map((feature) => (
                <div key={feature.name} className="relative pl-12">
                  <dt className="text-lg font-bold leading-7 text-foreground mb-1">
                    <div className="absolute left-0 top-1 flex h-8 w-8 items-center justify-center rounded-full bg-muted">
                      <feature.icon className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
                    </div>
                    {feature.name}
                  </dt>
                  <dd className="text-base leading-7 text-muted-foreground">
                    {feature.description}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative aspect-square md:aspect-[4/3] w-full">
             <Image
                src="/images/why_ethiostudy.png"
                alt="Students studying"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 600px"
              />
          </div>
        </div>
      </div>
    </div>
  );
}
