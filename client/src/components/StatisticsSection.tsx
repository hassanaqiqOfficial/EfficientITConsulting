import { useEffect, useState, useRef } from "react";
import { TrendingUp, Users, Award, Globe } from "lucide-react";

interface Stat {
  icon: React.ReactNode;
  value: number;
  suffix?: string;
  label: string;
}

export default function StatisticsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const stats: Stat[] = [
    { icon: <Award className="h-8 w-8 text-primary" />, value: 20, suffix: "+", label: "Years Experience" },
    { icon: <Users className="h-8 w-8 text-primary" />, value: 500, suffix: "+", label: "Successful Placements" },
    { icon: <Globe className="h-8 w-8 text-primary" />, value: 50, suffix: "+", label: "Fortune 500 Clients" },
    { icon: <TrendingUp className="h-8 w-8 text-primary" />, value: 98, suffix: "%", label: "Client Satisfaction" },
  ];

  return (
    <div ref={sectionRef} className="bg-muted/30 py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Trusted by Industry Leaders</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Delivering excellence in IT services for over two decades
          </p>
        </div>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className="flex flex-col items-center text-center space-y-3"
              data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {stat.icon}
              <div>
                <p className="text-4xl lg:text-5xl font-bold">
                  {isVisible ? (
                    <CountUp end={stat.value} suffix={stat.suffix} />
                  ) : (
                    `0${stat.suffix || ""}`
                  )}
                </p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CountUp({ end, suffix = "" }: { end: number; suffix?: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = end / steps;
    const stepDuration = duration / steps;
    
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, [end]);

  return <span data-testid="text-count-value">{count}{suffix}</span>;
}
