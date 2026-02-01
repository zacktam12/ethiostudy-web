import Hero from "@/components/landing/Hero";
import Stats from "@/components/landing/Stats";
import CoursePathways from "@/components/landing/CoursePathways";
import WhyEthioStudy from "@/components/landing/WhyEthioStudy";
import InstructorCTA from "@/components/landing/InstructorCTA";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <Hero />
      <Stats />
      <CoursePathways />
      <WhyEthioStudy />
      <InstructorCTA />
    </main>
  );
}
