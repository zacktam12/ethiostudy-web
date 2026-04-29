import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function InstructorCTA() {
  return (
    <section className="py-20 md:py-28 bg-background/50 border-t border-border">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          
          <div className="relative order-first lg:order-none aspect-square md:aspect-[4/3] w-full max-w-xl mx-auto lg:max-w-none">
            <div className="relative w-full h-full rounded-2xl overflow-hidden border border-border shadow-xl">
              <Image
                src="/images/instructor-clean.png"
                alt="Become an Instructor"
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 100vw, 600px"
              />
            </div>
            
            <div className="absolute -bottom-6 -left-6 w-full h-full border-4 border-primary/20 rounded-2xl -z-10 hidden md:block"></div>
          </div>
          
          <div className="max-w-lg md:pr-12">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase mb-4">
              <span className="w-6 h-[1px] bg-border"></span>
              Teach With Us
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground mb-6 leading-tight">
              Become an Instructor
            </h2>
                        <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
              Instructors from around the world teach millions of learners on EthioStudy. We provide the tools and skills to teach what you love. Join our expert community and inspire the next generation.
            </p>
            
            <Link
              href="/teacher-apply"
              className="inline-flex items-center justify-center bg-primary px-8 py-4 text-sm font-bold text-primary-foreground uppercase hover:opacity-90 transition shadow-sm group"
            >
              Start teaching today
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}
