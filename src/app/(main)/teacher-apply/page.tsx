import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Globe, Banknote, Clock, CheckCircle2, Video, Rocket } from "lucide-react";

export default function TeacherIntroPage() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      
      {/* Hero Section */}
      <section className="relative w-full h-[400px] md:h-[600px]">
        <Image 
            src="/images/instructor-clean.png" 
            alt="Ethiopian teacher smiling" 
            fill 
            className="object-cover object-top"
            priority
        />
        <div className="absolute inset-0 flex items-center px-4 md:px-12 lg:px-24">
            <div className="max-w-[450px] bg-background p-8 md:p-10 shadow-lg border border-border">
                <h1 className="text-4xl md:text-5xl font-bold font-serif mb-4 leading-tight text-foreground">
                  Come teach <br/> with us
                </h1>
                <p className="text-lg text-muted-foreground mb-6">
                  Become an instructor and change lives — including your own.
                </p>
                <Link href="/teacher-apply/form" className="block">
                  <Button size="lg" className="w-full rounded-none h-14 bg-primary hover:bg-primary/90 text-primary-foreground text-base font-bold">
                    Let's get started
                  </Button>
                </Link>
            </div>
        </div>
      </section>

      {/* Why Teach Section */}
      <section className="py-20 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-bold sm:text-4xl text-center mb-16 font-serif">So many reasons to start</h2>
          
          <div className="grid gap-12 md:gap-8 md:grid-cols-3 max-w-6xl mx-auto text-center">
            {[
              {
                icon: Globe,
                title: "Teach your way",
                description: "Publish the course you want, in the way you want, and always have control of your own content."
              },
              {
                icon: Banknote,
                title: "Inspire learners",
                description: "Teach what you know and help learners explore their interests, gain new skills, and advance their careers."
              },
              {
                icon: Clock,
                title: "Get rewarded",
                description: "Expand your professional network, build your expertise, and earn money on each paid enrollment."
              }
            ].map((feature, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="mb-6 h-12 w-12 flex items-center justify-center rounded-full bg-muted">
                  <feature.icon className="h-6 w-6 text-foreground" />
                </div>
                <h3 className="mb-3 text-xl font-bold">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-base">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-muted/50 border-y border-border">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
            <h2 className="text-3xl font-bold sm:text-4xl text-center mb-16 font-serif">How to begin</h2>
          
            <div className="space-y-12">
              {[
                {
                  step: "Plan your curriculum",
                  description: "You start with your passion and knowledge. Then choose a promising topic with the help of our Marketplace Insights tool. The way that you teach — what you bring to it — is up to you.",
                },
                {
                  step: "Record your video",
                  description: "Use basic tools like a smartphone or a DSLR camera. Add a good microphone and you're ready to start. If you don't like being on camera, just capture your screen. Either way, we recommend two hours or more of video for a paid course.",
                },
                {
                  step: "Launch your course",
                  description: "Gather your first ratings and reviews by promoting your course through social media and your professional networks. Your course will be discoverable in our marketplace where you earn revenue from each paid enrollment.",
                }
              ].map((item, i) => (
                <div key={i} className="flex gap-6 md:gap-12 items-start border-b border-border pb-12 last:border-0 last:pb-0">
                   <div className="text-3xl md:text-5xl font-serif font-bold text-gray-300">
                     0{i + 1}
                   </div>
                   <div>
                     <h3 className="font-bold text-xl md:text-2xl mb-4">{item.step}</h3>
                     <p className="text-muted-foreground leading-relaxed text-lg mb-4">
                       {item.description}
                     </p>
                   </div>
                </div>
              ))}
            </div>
        </div>
      </section>

      {/* Quote Split */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="relative aspect-square md:aspect-[4/3] w-full">
                    <Image 
                        src="/images/why_ethiostudy.png" 
                        alt="Student learning" 
                        fill 
                        className="object-cover" 
                    />
                </div>
                <div className="max-w-lg md:pl-8">
                    <p className="text-xl md:text-2xl font-serif leading-relaxed text-muted-foreground mb-6">
                        "I'm proud to wake up knowing my work is helping people around the world improve their careers and build great things. While being a full-time instructor is hard work, it lets you work when, where, and how you want."
                    </p>
                    <div className="font-bold text-lg">Frank Kane</div>
                    <div className="text-muted-foreground">Data Science & IT Certifications</div>
                </div>
            </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-muted/50 border-y border-border">
        <div className="container mx-auto max-w-3xl px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold font-serif mb-4">Frequently Asked Questions</h2>
          </div>
          
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1" className="border-b border-border">
              <AccordionTrigger className="text-lg font-bold hover:no-underline py-6">How do I get paid?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed text-base pb-6">
                Earnings are easily tracked through our platform. You can withdraw your balance directly to your Ethiopian bank account or via mobile money on a monthly basis.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2" className="border-b border-border">
              <AccordionTrigger className="text-lg font-bold hover:no-underline py-6">What are the requirements to be a teacher?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed text-base pb-6">
                You need to have verifiable expertise in your subject matter. For academic courses, we typically require a degree or teaching certification. For skill-based courses, a strong portfolio or professional experience is sufficient.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3" className="border-b border-border">
              <AccordionTrigger className="text-lg font-bold hover:no-underline py-6">Is there a fee to join?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed text-base pb-6">
                No, applying to teach is completely free. We operate on a revenue-share model, meaning we only make money when you make sales.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-background text-center">
        <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-5xl font-bold font-serif mb-8 text-foreground">
                Become an instructor today
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Join one of the world's largest online learning marketplaces.
            </p>
            <Link href="/teacher-apply/form">
                <Button size="lg" className="rounded-none h-14 px-12 text-lg font-bold bg-primary hover:bg-primary/90 text-primary-foreground">
                Get started
                </Button>
            </Link>
        </div>
      </section>

    </div>
  );
}
