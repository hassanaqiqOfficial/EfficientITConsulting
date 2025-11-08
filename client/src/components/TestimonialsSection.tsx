import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
}

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  //todo: remove mock functionality
  const testimonials: Testimonial[] = [
    {
      quote: "Efficient IT Consulting provided us with exceptional talent that seamlessly integrated into our team. Their screening process is thorough and their candidates are top-notch.",
      author: "Sarah Johnson",
      role: "VP of Technology",
      company: "Tech Solutions Inc."
    },
    {
      quote: "Their VAPT services identified critical vulnerabilities we didn't know existed. The comprehensive security audit and penetration testing helped us achieve compliance and significantly strengthen our security posture. Highly professional team.",
      author: "David Martinez",
      role: "Chief Information Security Officer",
      company: "SecureBank Financial"
    },
    {
      quote: "The consulting services transformed our IT infrastructure. Their expertise in cloud migration saved us months of work and significant costs.",
      author: "Michael Chen",
      role: "CTO",
      company: "Global Finance Corp."
    },
    {
      quote: "We engaged them for a complete software product development project. From initial concept to deployment, their team delivered a robust, scalable solution that exceeded our expectations. The mobile and web applications they built are now core to our business operations.",
      author: "Jennifer Williams",
      role: "CEO",
      company: "HealthTech Innovations"
    },
    {
      quote: "Their training program upskilled our entire IT department. The instructors are industry experts and the curriculum is cutting-edge.",
      author: "Emily Rodriguez",
      role: "Director of IT",
      company: "Innovation Labs"
    }
  ];

  const next = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="py-16 lg:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">What Our Clients Say</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Trusted by leading organizations worldwide
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="overflow-visible">
            <CardContent className="p-8 md:p-12">
              <Quote className="h-12 w-12 text-primary/20 mb-6" />
              <blockquote className="text-lg md:text-xl text-foreground mb-8" data-testid="text-testimonial-quote">
                "{testimonials[activeIndex].quote}"
              </blockquote>
              <div className="flex items-center space-x-4">
                <Avatar className="h-12 w-12">
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    {testimonials[activeIndex].author.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold" data-testid="text-testimonial-author">{testimonials[activeIndex].author}</p>
                  <p className="text-sm text-muted-foreground" data-testid="text-testimonial-role">
                    {testimonials[activeIndex].role}, {testimonials[activeIndex].company}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex items-center justify-center space-x-4 mt-8">
            <Button 
              variant="outline" 
              size="icon"
              onClick={prev}
              data-testid="button-testimonial-prev"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`h-2 rounded-full transition-all ${
                    index === activeIndex ? "w-8 bg-primary" : "w-2 bg-muted-foreground/30"
                  }`}
                  data-testid={`button-testimonial-dot-${index}`}
                />
              ))}
            </div>
            <Button 
              variant="outline" 
              size="icon"
              onClick={next}
              data-testid="button-testimonial-next"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
