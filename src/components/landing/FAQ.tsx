import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Link from "next/link";
import { Mail } from "lucide-react";

export default function FAQ() {
  const faqs = [
    {
      question: "Can I try EthioStudy first, to make sure it's right for me?",
      answer: "Yes! You can explore our free courses or start a 7-day free trial on select subscriptions to see if EthioStudy fits your learning needs before committing.",
    },
    {
      question: "What is included in EthioStudy?",
      answer: "EthioStudy gives you access to thousands of courses, hands-on projects, and certificate programs from top universities and industry leaders.",
    },
    {
      question: "Will I save money with EthioStudy?",
      answer: "If you plan to take multiple courses throughout the year, an annual subscription can save you significant money compared to paying for individual courses or monthly subscriptions.",
    },
    {
      question: "Are the certificates valid for employment?",
      answer: "Yes, certificates from EthioStudy are recognized by many employers. They demonstrate your commitment to learning and mastery of specific skills.",
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-background border-t border-border">
      <div className="w-full max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-start">
          
          {/* Left Text Column */}
          <div className="lg:sticky lg:top-24">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase mb-4">
              <span className="w-6 h-[1px] bg-border"></span>
              Got Questions?
            </div>
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground mb-6 leading-tight">
              Frequently Asked Questions
            </h2>
            
            <p className="text-lg text-muted-foreground mb-10 leading-relaxed max-w-md">
              Find answers to the most common questions about our platform, courses, and pricing. Need more help? Our support team is here for you.
            </p>
            
            <div className="bg-muted/50 border border-border p-6 rounded-2xl flex items-center gap-4 max-w-md">
              <div className="bg-background rounded-full p-3 shadow-sm shrink-0 border border-border">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h4 className="font-bold text-foreground">Still have questions?</h4>
                <p className="text-sm text-muted-foreground mb-2">We're happy to help.</p>
                <Link href="/contact" className="text-sm font-bold text-primary hover:underline">
                  Contact Support &rarr;
                </Link>
              </div>
            </div>
          </div>

          {/* Right Accordion Column */}
          <div className="w-full">
            <Accordion type="single" collapsible className="w-full space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem 
                  key={index} 
                  value={`item-${index}`} 
                  className="bg-card border border-border rounded-2xl px-6 data-[state=open]:border-primary transition-colors overflow-hidden"
                >
                  <AccordionTrigger className="text-left font-bold text-lg text-foreground hover:no-underline py-6 data-[state=open]:text-primary transition-colors">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-base pb-6 leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

        </div>
      </div>
    </section>
  );
}
