"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";

const faqs = [
  {
    question: "Can I try EthioStudy first, to make sure it's right for me?",
    answer:
      "Yes! You can explore our free courses or start a 7-day free trial on select subscriptions to see if EthioStudy fits your learning needs before committing.",
  },
  {
    question: "What is included in EthioStudy?",
    answer:
      "EthioStudy gives you access to thousands of courses, hands-on projects, and certificate programs from top universities and industry leaders.",
  },
  {
    question: "Will I save money with EthioStudy?",
    answer:
      "If you plan to take multiple courses throughout the year, an annual subscription can save you significant money compared to paying for individual courses or monthly subscriptions.",
  },
  {
    question: "Are the certificates valid for employment?",
    answer:
      "Yes, certificates from EthioStudy are recognized by many employers. They demonstrate your commitment to learning and mastery of specific skills.",
  },
];

export default function FAQ() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-3xl font-bold mb-10 text-foreground">
          Frequently asked questions
        </h2>
        <Card className="border-border/50 shadow-sm">
            <CardContent className="p-6">
                <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                    <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-left font-medium text-base md:text-lg">
                        {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                        {faq.answer}
                    </AccordionContent>
                    </AccordionItem>
                ))}
                </Accordion>
            </CardContent>
        </Card>
        <div className="mt-6 text-center">
            <button className="text-primary font-medium hover:underline flex items-center justify-center mx-auto gap-1">
                Show all {faqs.length + 4} frequently asked questions
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" className="mt-1">
                    <path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
            </button>
        </div>
      </div>
    </section>
  );
}
