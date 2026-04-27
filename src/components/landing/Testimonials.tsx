import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Abigail P.",
      initial: "AP",
      quote:
        "I have a full-time job and 3 kids. I needed the flexibility offered by EthioStudy to achieve my goals. My subscription motivated me to keep learning.",
    },
    {
      name: "Shi Jie F.",
      initial: "SF",
      quote:
        "EthioStudy keeps me motivated to learn. With each course, I'm getting more value out of my subscription. I can access almost anything with EthioStudy!",
    },
    {
      name: "Inés K.",
      initial: "IK",
      quote:
        "I really appreciate the flexibility I get with EthioStudy. I can try any course and switch to another one for no additional cost. This motivates me to learn even more!",
    },
  ];

  return (
    <section className="py-16 bg-muted/50 border-y border-border">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        <h2 className="text-2xl md:text-3xl font-bold mb-10 text-foreground">
          How learners like you are achieving their goals
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-background border border-border p-6 flex flex-col h-full"
            >
              <div className="flex items-center gap-4 mb-4">
                <Avatar className="h-10 w-10 flex items-center justify-center font-bold">
                  <AvatarFallback className="bg-[#2d2f31] text-white">
                    {testimonial.initial}
                  </AvatarFallback>
                </Avatar>
                <span className="font-bold text-foreground">
                  {testimonial.name}
                </span>
              </div>
              <p className="text-muted-foreground leading-relaxed text-base flex-1">
                "{testimonial.quote}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
