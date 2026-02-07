"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { 
  Globe, 
  Banknote, 
  Clock, 
  CheckCircle2, 
  Video, 
  Rocket, 
  ArrowRight,
  Quote
} from "lucide-react";

export default function TeacherIntroPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-muted/30 pt-16 pb-20 lg:pt-24 lg:pb-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
            <div className="flex flex-col justify-center space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                  <span className="flex h-2 w-2 rounded-full bg-primary mr-2"></span>
                  Join 2,000+ Instructors
                </div>
                <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl xl:text-6xl/none">
                  Share Your Knowledge, <span className="text-primary">Empower Ethiopia</span>
                </h1>
                <p className="max-w-[600px] text-muted-foreground md:text-xl">
                  Join Ethiopia's fastest-growing e-learning community. Reach thousands of eager students across the nation and build your professional legacy as an educator.
                </p>
              </div>
              <div className="flex flex-col gap-4 min-[400px]:flex-row">
                <Link href="/teacher-apply/form">
                  <Button size="lg" className="w-full min-[400px]:w-auto font-semibold px-8 h-12 text-base">
                    Apply Now
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="#how-it-works">
                  <Button size="lg" variant="outline" className="w-full min-[400px]:w-auto h-12 text-base bg-white dark:bg-background/20">
                    Learn More
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-[500px] lg:max-w-none">
              <div className="relative aspect-video overflow-hidden rounded-2xl shadow-xl border border-border/50 bg-muted">
                 {/* Hero Image */}
                 <Image 
                    src="/teacher_smiling_classroom.png" 
                    alt="Ethiopian teacher in classroom" 
                    fill 
                    className="object-cover"
                    priority
                 />
                 
                 {/* Overlay card */}
                 <div className="absolute bottom-6 left-6 right-6 bg-background/95 backdrop-blur shadow-lg rounded-xl p-4 border border-border/50 hidden sm:block">
                    <div className="flex items-center gap-4">
                        <div className="flex -space-x-3">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="w-10 h-10 rounded-full border-2 border-background bg-muted flex items-center justify-center text-[10px] font-bold overflow-hidden">
                                    <div className={`w-full h-full bg-gradient-to-br ${i===1 ? 'from-blue-400 to-indigo-500' : i===2 ? 'from-green-400 to-emerald-500' : 'from-orange-400 to-red-500'}`} />
                                </div>
                            ))}
                        </div>
                        <div className="text-sm font-medium">
                            <p>Joined by 500+ Expert Teachers</p>
                            <div className="flex text-yellow-500 text-xs mt-0.5">★★★★★</div>
                        </div>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Teach Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Why Teach on EthioStudy?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto md:text-lg">
              We provide the tools and the audience; you provide the expertise. Start your digital teaching journey today.
            </p>
          </div>
          
          <div className="grid gap-8 md:grid-cols-3">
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
              <div key={i} className="group relative overflow-hidden rounded-2xl border bg-card p-8 shadow-sm transition-all hover:shadow-md hover:-translate-y-1">
                <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <feature.icon className="h-7 w-7" />
                </div>
                <h3 className="mb-3 text-xl font-bold">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div className="space-y-6">
               <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-8">How It Works</h2>
               <p className="text-muted-foreground text-lg mb-8">
                 Getting started is easier than you think. Follow these three simple steps to launch your first course on EthioStudy.
               </p>
               
               <div className="bg-primary rounded-2xl p-8 text-primary-foreground shadow-lg relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-32 bg-white/5 rounded-full -mr-16 -mt-16 pointer-events-none"></div>
                  <h3 className="text-2xl font-bold mb-4">Ready to take the leap?</h3>
                  <p className="mb-6 text-primary-foreground/90">
                    Start your application today and join our elite network.
                  </p>
                  <Link href="/teacher-apply/form">
                    <Button size="lg" variant="secondary" className="w-full sm:w-auto font-semibold">
                        Apply Now
                    </Button>
                  </Link>
               </div>
            </div>

            <div className="space-y-8">
              {[
                {
                  step: 1,
                  icon: CheckCircle2,
                  title: "Apply for Verification",
                  description: "Submit your professional credentials and teaching experience. Our team reviews every applicant to ensure the highest quality of education on our platform."
                },
                {
                  step: 2,
                  icon: Video,
                  title: "Create Your Course",
                  description: "Use our instructor dashboard to upload video lessons, quizzes, and downloadable resources. We provide templates to make your content look professional."
                },
                {
                  step: 3,
                  icon: Rocket,
                  title: "Start Teaching",
                  description: "Go live! Promote your course to our massive student base. Start engaging with students through discussions and watch your earnings grow."
                }
              ].map((item, i) => (
                <div key={i} className="flex gap-6 relative">
                   {i !== 2 && (
                       <div className="absolute left-[27px] top-16 bottom-[-32px] w-0.5 bg-border/60 z-0"></div>
                   )}
                   <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-background border-2 border-primary text-primary font-bold text-lg shadow-sm">
                     {item.step}
                   </div>
                   <div className="pb-2 pt-1">
                     <div className="flex items-center gap-3 mb-2">
                        <item.icon className="h-5 w-5 text-primary" />
                        <h3 className="font-bold text-xl">{item.title}</h3>
                     </div>
                     <p className="text-muted-foreground leading-relaxed">
                       {item.description}
                     </p>
                   </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">Join Thousands of Successful Educators</h2>
            <p className="text-muted-foreground">Hear from our community of expert teachers who are transforming lives every day.</p>
          </div>
          
          <div className="grid gap-6 md:grid-cols-3">
             {[
               {
                 name: "Dr. Selamawit T.",
                 role: "Advanced Mathematics",
                 quote: "EthioStudy allowed me to reach students in rural areas that I could never have visited in person. The satisfaction of seeing their progress is unmatched.",
                 initial: "S"
               },
               {
                 name: "Abebe Kebede",
                 role: "Computer Science",
                 quote: "Transitioning my coding bootcamp to a digital format on this platform was seamless. I've tripled my student intake in just six months.",
                 initial: "A"
               },
               {
                 name: "Makeda Yohannes",
                 role: "Economics & Finance",
                 quote: "The flexibility is amazing. I record my lectures when it suits me. It's completely changed my work-life balance while providing a steady income.",
                 initial: "M"
               }
             ].map((testimonial, i) => (
               <div key={i} className="flex flex-col rounded-2xl border bg-card p-6 shadow-sm">
                  <div className="mb-6 flex items-center gap-4">
                     <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-lg">
                        {testimonial.initial}
                     </div>
                     <div>
                        <div className="font-bold">{testimonial.name}</div>
                        <div className="text-xs text-muted-foreground uppercase tracking-wide font-medium">{testimonial.role}</div>
                     </div>
                  </div>
                  <div className="relative flex-1">
                    <Quote className="absolute -top-1 -left-1 h-6 w-6 text-muted-foreground/20 rotate-180" />
                    <p className="text-muted-foreground italic pl-6 pt-1 leading-relaxed text-sm">
                      "{testimonial.quote}"
                    </p>
                  </div>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto max-w-4xl px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">Frequently Asked Questions</h2>
            <p className="text-muted-foreground">Find answers to common questions about teaching on EthioStudy.</p>
          </div>
          
          <Accordion type="single" collapsible className="w-full space-y-4">
            <AccordionItem value="item-1" className="bg-background px-6 rounded-xl border shadow-sm">
              <AccordionTrigger className="text-base font-semibold hover:no-underline py-6">How do I get paid?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed pb-6">
                Earnings are automatically tracked through our platform. You can withdraw your balance directly to your Ethiopian bank account (CBE, Awash, Dashen, etc.) or via mobile money like Telebirr and M-Pesa on a monthly basis.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2" className="bg-background px-6 rounded-xl border shadow-sm">
              <AccordionTrigger className="text-base font-semibold hover:no-underline py-6">What are the requirements to be a teacher?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed pb-6">
                You need to have verifiable expertise in your subject matter. For academic courses, we typically require a degree or teaching certification. For skill-based courses, a strong portfolio or professional experience is sufficient.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3" className="bg-background px-6 rounded-xl border shadow-sm">
              <AccordionTrigger className="text-base font-semibold hover:no-underline py-6">Is there a fee to join?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed pb-6">
                No, applying to teach is completely free. We operate on a revenue-share model, meaning we only make money when you make sales. This ensures our incentives are aligned with your success.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4" className="bg-background px-6 rounded-xl border shadow-sm">
              <AccordionTrigger className="text-base font-semibold hover:no-underline py-6">How long does verification take?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed pb-6">
                Our team reviews applications on a rolling basis. Typically, it takes 2-3 business days to verify your documents and approve your instructor account.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="bg-[#0f172a] rounded-3xl p-8 md:p-16 text-center shadow-2xl relative overflow-hidden">
             {/* Background glow effect */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/20 blur-[100px] rounded-full pointer-events-none"></div>
             
             <div className="relative z-10 max-w-3xl mx-auto">
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl mb-6 text-white leading-tight">
                  Ready to shape the future of Ethiopia?
                </h2>
                <p className="text-primary-foreground/80 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
                  Join our community of dedicated educators and start making a real impact today. No upfront costs, just pure opportunity.
                </p>
                <Link href="/teacher-apply/form">
                  <Button size="lg" className="h-14 px-8 text-lg font-bold bg-primary hover:bg-primary/90 text-primary-foreground border-0 shadow-lg shadow-primary/25">
                    Apply to Teach Today
                  </Button>
                </Link>
             </div>
          </div>
        </div>
      </section>

    </div>
  );
}
