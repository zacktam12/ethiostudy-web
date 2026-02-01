"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";

interface Testimonial {
  name: string;
  initial: string;
  quote: string;
  image?: string;
}

const testimonials: Testimonial[] = [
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

export default function Testimonials() {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-3xl font-bold mb-10 text-foreground">
          What subscribers are achieving through learning
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border border-border/50 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6 flex flex-col gap-4">
                <div className="flex items-center gap-4">
                  <Avatar className="h-12 w-12 border border-border">
                    <AvatarImage src={testimonial.image} alt={testimonial.name} />
                    <AvatarFallback className="bg-primary/10 text-primary font-medium">
                      {testimonial.initial}
                    </AvatarFallback>
                  </Avatar>
                  <span className="font-semibold text-lg">{testimonial.name}</span>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  "{testimonial.quote}"
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
