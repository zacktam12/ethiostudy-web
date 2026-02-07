import Link from 'next/link';

export default function Hero() {
  return (
    <div className="relative isolate px-6 lg:px-8 bg-muted/30">
      <div className="mx-auto max-w-3xl py-24 sm:py-32 lg:py-40">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
            Upskill for <span className="text-primary">Career Advancement</span> with Industry-Recognized Certifications
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Access expert-led courses and certifications designed to equip university students and professionals with essential skills for employment and growth in Ethiopia's dynamic industries.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Link
              href="/courses"
              className="rounded-md bg-primary px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Explore Learning Paths
            </Link>
            <Link 
              href="/programs" 
              className="rounded-md border border-input bg-background px-5 py-3 text-sm font-semibold text-foreground shadow-sm hover:bg-accent hover:text-accent-foreground"
            >
              View All Programs
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
