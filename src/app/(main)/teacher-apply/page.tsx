"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Globe, Banknote, Clock, Rocket, ArrowRight, ShieldCheck, Video, User } from "lucide-react";
import { usePlatformStats } from "@/features/public/hooks/usePlatformStats";

export default function TeacherIntroPage() {
    const { data: statsData } = usePlatformStats();

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      
      <section className="py-12 md:py-24 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl bg-primary/5 blur-[100px] -z-10 rounded-full pointer-events-none"></div>
        <div className="container mx-auto px-4 md:px-6">
            <div className="grid lg:grid-cols-2 gap-10 md:gap-12 lg:gap-8 items-center">
                <div className="max-w-2xl">
                    <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-primary uppercase mb-6 bg-primary/10 px-3 py-1.5 rounded-full">
                        <User className="w-3.5 h-3.5" />
                        <span>EMPOWERING EDUCATORS</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-6 leading-[1.1]">
                      Share Your Knowledge,<br />
                      <span className="text-primary">Empower</span> Ethiopia
                    </h1>
                    <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-lg">
                      Join Ethiopia's fastest-growing e-learning community. Reach thousands of eager students across the nation and build your professional legacy as an educator.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                      <Link href="/teacher-apply/form">
                        <Button size="lg" className="w-full sm:w-auto h-12 px-8 shadow-md group">
                          Apply Now
                          <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </Link>
                      <Link href="#how-it-works" className="w-full sm:w-auto">
                        <Button size="lg" variant="outline" className="w-full h-12 px-8">
                          Learn More
                        </Button>
                      </Link>
                    </div>
                </div>

                <div className="relative mx-auto w-full max-w-[500px] lg:max-w-none mt-8 lg:mt-0">
                    <div className="absolute inset-0 bg-primary/10 rounded-3xl translate-x-3 translate-y-3 sm:translate-x-6 sm:translate-y-6 -z-10"></div>
                    <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-border">
                        <Image 
                            src="/images/ethiopian_professional_instructor.png" 
                            alt="Ethiopian teacher" 
                            fill 
                            className="object-cover object-top"
                            priority
                        />
                    </div>
                    
                    <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 md:left-8 md:translate-x-0 bg-background border border-border shadow-xl rounded-2xl p-4 flex items-center gap-4 w-[280px]">
                        <div className="flex -space-x-3">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="w-10 h-10 rounded-full border-2 border-background bg-muted overflow-hidden relative">
                                     <Image 
                                        src={`/images/ethiopian_student_hero.png`} 
                                        alt="Teacher" 
                                        fill 
                                        className="object-cover"
                                     />
                                </div>
                            ))}
                        </div>
                        <div className="text-sm font-semibold leading-tight text-foreground">
                            Joined by {statsData?.expertInstructors}+ <br/> Expert Teachers
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </section>

      <section className="py-16 md:py-28 bg-muted/30 border-y border-border">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12 md:mb-16 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">Why Teach on EthioStudy?</h2>
            <p className="text-lg text-muted-foreground">
                We provide the tools and the audience, you provide the expertise. Start your digital teaching journey today.
            </p>
          </div>
          
          <div className="grid gap-6 md:grid-cols-3 max-w-6xl mx-auto">
            {[
              {
                icon: Globe,
                title: "Global Reach",
                description: "Break geographical barriers. Teach students from Addis Ababa to Gondar, and everywhere in between, from your own home."
              },
              {
                icon: Banknote,
                title: "Monetize Expertise",
                description: "Turn your knowledge into a sustainable income stream. Earn competitive revenue from your high-quality course sales."
              },
              {
                icon: Clock,
                title: "Flexible Teaching",
                description: "Be your own boss. Create and upload content on your own schedule. Manage your classes and students at your own pace."
              }
            ].map((feature, i) => (
              <div key={i} className="flex flex-col p-8 rounded-3xl bg-card border border-border shadow-sm hover:shadow-md transition-shadow group">
                <div className="mb-6 h-12 w-12 flex items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <feature.icon className="h-6 w-6" strokeWidth={2} />
                </div>
                <h3 className="mb-3 text-xl font-bold text-card-foreground">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="py-16 md:py-28 bg-background">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
            <div className="grid lg:grid-cols-2 gap-12 md:gap-16 items-start">
                <div className="lg:sticky lg:top-32">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-6">How It Works</h2>
                    <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
                        Getting started is easier than you think. Follow these three simple steps to launch your first course on EthioStudy.
                    </p>
                    
                    <div className="bg-primary rounded-3xl p-8 text-primary-foreground shadow-xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
                        <p className="text-primary-foreground/80 font-medium mb-2 text-sm">Ready to take the lead?</p>
                        <h3 className="text-2xl font-bold mb-8 leading-tight">Start your application today and join our elite network.</h3>
                        <Link href="/teacher-apply/form">
                            <Button variant="secondary" className="w-full h-12 font-bold text-primary bg-background hover:bg-background/90">
                                Apply Now
                            </Button>
                        </Link>
                    </div>
                </div>

                <div className="space-y-10 mt-8 lg:mt-0">
                    {[
                        {
                            icon: ShieldCheck,
                            title: "Apply for Verification",
                            description: "Submit your professional credentials and teaching experience. Our team reviews every applicant to ensure the highest quality of education on our platform."
                        },
                        {
                            icon: Video,
                            title: "Create Your Course",
                            description: "Use our instructor dashboard to upload video lessons, quizzes, and downloadable resources. We provide templates to make your content look professional."
                        },
                        {
                            icon: Rocket,
                            title: "Start Teaching",
                            description: "Go live! Promote your course to our massive student base. Start engaging with students through discussions and watch your earnings grow."
                        }
                    ].map((step, i) => (
                        <div key={i} className="flex gap-6">
                            <div className="shrink-0 flex flex-col items-center">
                                <div className="w-10 h-10 rounded-full bg-slate-900 dark:bg-slate-800 text-white flex items-center justify-center font-bold text-lg shadow-md z-10 relative">
                                    {i + 1}
                                </div>
                                {i !== 2 && (
                                    <div className="w-0.5 h-full bg-border mt-4 -mb-10 relative z-0"></div>
                                )}
                            </div>
                            <div className="pb-4">
                                <div className="flex items-center gap-2 mb-3">
                                    <step.icon className="w-5 h-5 text-primary" />
                                    <h3 className="text-xl font-bold text-foreground">{step.title}</h3>
                                </div>
                                <p className="text-muted-foreground leading-relaxed">
                                    {step.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </div>
      </section>

      <section className="py-16 md:py-28 bg-muted/30 border-y border-border">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
            <div className="grid md:grid-cols-2 gap-12 lg:gap-24 items-center">
                <div className="relative aspect-square sm:aspect-[4/3] w-full max-w-md mx-auto md:max-w-none order-last md:order-first mt-8 md:mt-0">
                    <div className="absolute inset-0 bg-primary/10 rounded-2xl -translate-x-3 -translate-y-3 sm:-translate-x-6 sm:-translate-y-6 -z-10"></div>
                    <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-xl border border-border">
                        <Image 
                            src="/images/why_ethiostudy.png" 
                            alt="Student learning" 
                            fill 
                            className="object-cover" 
                        />
                    </div>
                </div>
                <div className="max-w-lg">
                    <div className="mb-8">
                        <svg className="w-12 h-12 text-primary/20" fill="currentColor" viewBox="0 0 32 32" aria-hidden="true">
                            <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" />
                        </svg>
                    </div>
                    <p className="text-xl md:text-2xl leading-relaxed text-foreground mb-8 font-medium italic">
                        "I'm proud to wake up knowing my work is helping people around the world improve their careers and build great things. While being a full-time instructor is hard work, it lets you work when, where, and how you want."
                    </p>
                    <div>
                        <div className="font-bold text-lg text-foreground">Daniel Mengistu</div>
                        <div className="text-primary font-medium">Physics & Mathematics Instructor</div>
                    </div>
                </div>
            </div>
        </div>
      </section>

      <section className="py-16 md:py-28 bg-muted/20">
        <div className="container mx-auto max-w-3xl px-4 md:px-6">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">Frequently Asked Questions</h2>
            <p className="text-lg text-muted-foreground">Find answers to common questions about teaching on EthioStudy.</p>
          </div>
          
          <Accordion type="single" collapsible className="w-full space-y-4">
            <AccordionItem value="item-1" className="bg-card border border-border rounded-2xl px-6 data-[state=open]:border-primary/50 transition-colors shadow-sm">
              <AccordionTrigger className="text-lg font-bold hover:no-underline py-6 text-left">How do I get paid?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed text-base pb-6">
                Earnings are easily tracked through our platform. You can withdraw your balance directly to your Ethiopian bank account or via mobile money on a monthly basis.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2" className="bg-card border border-border rounded-2xl px-6 data-[state=open]:border-primary/50 transition-colors shadow-sm">
              <AccordionTrigger className="text-lg font-bold hover:no-underline py-6 text-left">What are the requirements to be a teacher?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed text-base pb-6">
                You need to have verifiable expertise in your subject matter. For academic courses, we typically require a degree or teaching certification. For skill-based courses, a strong portfolio or professional experience is sufficient.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3" className="bg-card border border-border rounded-2xl px-6 data-[state=open]:border-primary/50 transition-colors shadow-sm">
              <AccordionTrigger className="text-lg font-bold hover:no-underline py-6 text-left">Is there a fee to join?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed text-base pb-6">
                No, applying to teach is completely free. We operate on a revenue-share model, meaning we only make money when you make sales.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4" className="bg-card border border-border rounded-2xl px-6 data-[state=open]:border-primary/50 transition-colors shadow-sm">
              <AccordionTrigger className="text-lg font-bold hover:no-underline py-6 text-left">How long does verification take?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed text-base pb-6">
                Our verification team reviews applications within 2-3 business days. Once approved, you can immediately begin creating and publishing your courses.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-course-hero-bg text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/pattern.svg')] opacity-5"></div>
        <div className="container mx-auto px-4 relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-course-hero-text">
                Ready to shape the future of Ethiopia?
            </h2>
            <p className="text-xl text-course-hero-subtext mb-10 max-w-2xl mx-auto">
                Join our community of dedicated educators and start making a real impact today. No upfront costs, just pure opportunity.
            </p>
            <Link href="/teacher-apply/form">
                <Button size="lg" className="h-14 px-12 text-lg font-bold bg-primary hover:bg-primary/90 text-primary-foreground shadow-xl hover:scale-105 transition-transform">
                  Apply to Teach Today
                </Button>
            </Link>
        </div>
      </section>

    </div>
  );
}
