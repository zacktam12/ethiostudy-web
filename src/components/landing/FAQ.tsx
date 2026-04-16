import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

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
    <section className="py-16 md:py-24 bg-background max-w-3xl mx-auto px-4 md:px-6">
      <h2 className="text-2xl md:text-3xl font-bold mb-8 text-foreground font-serif">
        Frequently asked questions
      </h2>
      <Accordion type="single" collapsible className="w-full">
        {faqs.map((faq, index) => (
          <AccordionItem key={index} value={`item-${index}`} className="border-b border-gray-200">
            <AccordionTrigger className="text-left font-bold text-lg text-foreground hover:no-underline py-6 data-[state=open]:text-[#5022c3]">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground text-base pb-6 leading-relaxed">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
