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
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tighter text-foreground mb-8">
              Why EthioStudy for <span className="text-primary">Your</span> Career Growth?
            </h2>
            <p className="text-lg text-muted-foreground mb-12 font-medium leading-relaxed">
              We provide a clear pathway for skill acquisition and career advancement, tailored for the Ethiopian professional landscape.
            </p>
            <dl className="mt-10 space-y-8">
              {features.map((feature) => (
                <div key={feature.name} className="relative pl-14">
                  <dt className="text-xl font-extrabold leading-7 text-foreground mb-2">
                    <div className="absolute left-0 top-1 flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/5 shadow-sm border border-primary/10">
                      <feature.icon className="h-5 w-5 text-primary" aria-hidden="true" />
                    </div>
                    {feature.name}
                  </dt>
                  <dd className="text-base font-medium leading-7 text-muted-foreground">
                    {feature.description}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative aspect-square md:aspect-[4/3] w-full shadow-2xl rounded-[40px] overflow-hidden border-8 border-muted/30">
             <Image
                src="/images/why_ethiostudy.png"
                alt="Students studying"
                fill
                className="object-cover object-center transition-transform duration-700 hover:scale-110"
                sizes="(max-width: 1024px) 100vw, 600px"
              />
          </div>
        </div>
      </div>
    </div>
  );
}
