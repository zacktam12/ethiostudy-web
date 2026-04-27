import Link from 'next/link';
import Image from 'next/image';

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
      <div className="absolute inset-0 flex items-center px-4 md:px-12 lg:px-32">
        <div className="max-w-[500px] bg-background/90 backdrop-blur-md p-10 md:p-12 shadow-2xl rounded-[40px] border border-white/20">
          <h1 className="text-4xl md:text-[52px] font-extrabold leading-[1.1] text-foreground mb-6 tracking-tighter">
            Upskill for <span className="text-primary">Career</span> Advancement
          </h1>
          <p className="text-lg text-muted-foreground mb-8 font-medium leading-relaxed">
            Access expert-led courses and certifications designed to empower university students and professionals in Ethiopia.
          </p>
          <div className="flex flex-col gap-3">
            <Link
              href="/courses"
              className="inline-flex w-full justify-center rounded-2xl bg-primary px-8 py-5 font-extrabold text-primary-foreground transition-all hover:bg-primary/90 hover:scale-[1.02] shadow-xl shadow-primary/20"
            >
              Explore Learning Paths
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
