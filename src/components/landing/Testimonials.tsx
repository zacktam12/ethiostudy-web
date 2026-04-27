import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Abigail P.",
      initial: "AP",
      quote: "I have a full-time job and 3 kids. I needed the flexibility offered by EthioStudy to achieve my goals. My subscription motivated me to keep learning.",
    },
    {
      name: "Shi Jie F.",
      initial: "SF",
      quote: "EthioStudy keeps me motivated to learn. With each course, I'm getting more value out of my subscription. I can access almost anything with EthioStudy!",
    },
    {
      name: "Inés K.",
      initial: "IK",
      quote: "I really appreciate the flexibility I get with EthioStudy. I can try any course and switch to another one for no additional cost. This motivates me to learn even more!",
    },
  ];

  return (
    <section className="py-24 bg-background overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl">
        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tighter mb-16 text-foreground text-center">
          How learners like you are <span className="text-primary">achieving</span> their goals
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-card border border-border/50 p-8 rounded-3xl flex flex-col h-full shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group">
              <div className="flex items-center gap-4 mb-6">
                <Avatar className="h-14 w-14 border-4 border-muted/50 shadow-inner">
                  <AvatarFallback className="bg-primary text-primary-foreground font-extrabold text-lg uppercase">
                    {testimonial.initial}
                  </AvatarFallback>
                </Avatar>
                <div>
                    <span className="block font-extrabold text-foreground text-lg group-hover:text-primary transition-colors">{testimonial.name}</span>
                    <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Verified Learner</span>
                </div>
              </div>
              <p className="text-muted-foreground leading-relaxed text-lg italic font-medium flex-1">
                "{testimonial.quote}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
