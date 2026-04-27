import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <div className="relative w-full h-[400px] md:h-[500px]">
      <Image
        src="/images/hero.png"
        alt="Students learning"
        fill
        className="object-cover object-center"
        priority
      />
      <div className="absolute inset-0 flex items-center px-4 md:px-12 lg:px-24">
        <div className="max-w-[450px] bg-background p-6 md:p-8 shadow-lg border border-border">
          <h1 className="text-3xl md:text-4xl font-bold leading-tight text-foreground mb-4">
            Upskill for Career Advancement
          </h1>
          <p className="text-md text-muted-foreground mb-6">
            Access expert-led courses and certifications designed to equip
            university students and professionals with essential skills for
            employment and growth in Ethiopia.
          </p>
          <div className="flex flex-col gap-3">
            <Link
              href="/courses"
              className="inline-flex w-full justify-center rounded-none bg-primary px-6 py-4 font-bold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Explore Learning Paths
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
