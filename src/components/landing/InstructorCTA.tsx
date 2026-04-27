import Image from "next/image";
import Link from "next/link";
import { Button } from "../ui/button";

export default function InstructorCTA() {
  return (
    <section className="py-16 md:py-24 bg-background border-t border-b border-gray-100">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-square md:aspect-[4/3] w-full max-w-md mx-auto md:max-w-none">
            <Image
              src="/images/instructor-clean.png"
              alt="Become an Instructor"
              fill
              className="object-cover object-top"
              sizes="(max-width: 768px) 100vw, 500px"
            />
          </div>
          <div className="max-w-lg md:pr-12 md:order-first lg:order-last">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-foreground font-serif mb-4">
              Become an instructor
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Instructors from around the world teach millions of learners on EthioStudy. We provide the tools and skills to teach what you love.
            </p>
            <Link href="/teacher-apply" className="inline-block">
              <Button 
                size="lg" 
                className="h-14 px-8 font-bold rounded-none bg-primary hover:bg-primary/90 text-primary-foreground text-base"
              >
                Start teaching today
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
