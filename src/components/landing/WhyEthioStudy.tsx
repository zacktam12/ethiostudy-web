"use client";

import Image from 'next/image';
import { BadgeCheck, Layout, Users } from 'lucide-react';
import Link from 'next/link';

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
    <div className="bg-background/50 py-20 md:py-28 border-t border-border">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          
          <div className="order-last lg:order-first">
            
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-primary uppercase mb-4 bg-primary/10 px-3 py-1.5 rounded-full">
              Welcome To EthioStudy
            </div>
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground mb-6 leading-tight">
              Why EthioStudy for Your Career Growth?
            </h2>
            
            <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
              We provide a clear pathway for skill acquisition and career advancement, tailored for the Ethiopian professional landscape. Learn from industry experts and achieve your goals.
            </p>
            
            <dl className="space-y-8 mb-10">
              {features.map((feature) => (
                <div key={feature.name} className="relative pl-14 group">
                  <dt className="text-lg font-bold leading-7 text-foreground mb-1">
                    <div className="absolute left-0 top-0.5 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 group-hover:bg-primary transition-colors duration-300">
                      <feature.icon className="h-5 w-5 text-primary group-hover:text-primary-foreground transition-colors" aria-hidden="true" />
                    </div>
                    {feature.name}
                  </dt>
                  <dd className="text-base leading-7 text-muted-foreground">
                    {feature.description}
                  </dd>
                </div>
              ))}
            </dl>

            <Link
              href="/about"
              className="inline-flex items-center justify-center bg-primary px-8 py-4 text-sm font-bold text-primary-foreground uppercase hover:opacity-90 transition shadow-sm"
            >
              Read More
            </Link>
          </div>
          
          <div className="relative order-first lg:order-last">
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-2xl border border-border">
               <Image
                  src="/images/why_ethiostudy.png"
                  alt="Students studying"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 600px"
                />
            </div>
                        <div className="absolute -bottom-6 -right-6 w-full h-full border-4 border-primary/20 rounded-2xl -z-10 hidden md:block"></div>
            <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-primary/10 rounded-full blur-2xl -z-10"></div>
          </div>

        </div>
      </div>
    </div>
  );
}
