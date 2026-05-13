import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Quote } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Kubsa Melkamu",
      initial: "KM",
      quote:
        "I have a full-time job and 3 kids. I needed the flexibility offered by EthioStudy to achieve my goals. My subscription motivated me to keep learning.",
    },
    {
      name: "Oriemi Obang",
      initial: "OO",
      quote:
        "EthioStudy keeps me motivated to learn. With each course, I'm getting more value out of my subscription. I can access almost anything with EthioStudy!",
    },
    {
      name: "Kenenisa Gizaw",
      initial: "KG",
      quote:
        "I really appreciate the flexibility I get with EthioStudy. I can try any course and switch to another one for no additional cost. This motivates me to learn even more!",
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-muted/30 border-y border-border">
      <div className="container mx-auto px-6 lg:px-8 max-w-7xl">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase mb-4">
            <span className="w-6 h-[1px] bg-border"></span>
            Testimonials
            <span className="w-6 h-[1px] bg-border"></span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground leading-tight">
            What Our Students Say
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-card border border-border p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex flex-col h-full relative"
            >
              <Quote className="absolute top-8 right-8 w-10 h-10 text-primary/10 rotate-180" />
              
              <p className="text-muted-foreground leading-relaxed text-base flex-1 mb-8 relative z-10 italic">
                "{testimonial.quote}"
              </p>
              
              <div className="flex items-center gap-4 pt-6 border-t border-border mt-auto">
                <Avatar className="h-12 w-12 border-2 border-primary/20">
                  <AvatarFallback className="bg-primary/10 text-primary font-bold">
                    {testimonial.initial}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <span className="font-bold text-foreground block">
                    {testimonial.name}
                  </span>
                  <span className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
                    Student
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
