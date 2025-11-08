import { Button } from "@/components/ui/button";
import { ArrowRight, Users, Briefcase, Award } from "lucide-react";
import { Link } from "wouter";

interface HeroSectionProps {
  title: string;
  subtitle: string;
  primaryCta?: { text: string; href: string };
  secondaryCta?: { text: string; href: string };
  backgroundImage: string;
  showTrustIndicators?: boolean;
}

export default function HeroSection({
  title,
  subtitle,
  primaryCta,
  secondaryCta,
  backgroundImage,
  showTrustIndicators = false,
}: HeroSectionProps) {
  return (
    <div className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/70" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 
          className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight"
          style={{ letterSpacing: '-0.02em' }}
          data-testid="text-hero-title"
        >
          {title}
        </h1>
        <p className="text-lg sm:text-xl text-white/90 mb-8 max-w-3xl mx-auto" data-testid="text-hero-subtitle">
          {subtitle}
        </p>
        
        {(primaryCta || secondaryCta) && (
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {primaryCta && (
              <Link href={primaryCta.href}>
                <Button 
                  size="lg" 
                  className="min-w-[200px] text-base"
                  data-testid="button-hero-primary"
                >
                  {primaryCta.text}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            )}
            {secondaryCta && (
              <Link href={secondaryCta.href}>
                <Button 
                  size="lg" 
                  variant="outline"
                  className="min-w-[200px] text-base bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20"
                  data-testid="button-hero-secondary"
                >
                  {secondaryCta.text}
                </Button>
              </Link>
            )}
          </div>
        )}

        {showTrustIndicators && (
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="flex flex-col items-center space-y-2">
              <Award className="h-12 w-12 text-primary" />
              <p className="text-3xl font-bold text-white" data-testid="text-years-experience">20+ Years</p>
              <p className="text-sm text-white/80">Industry Experience</p>
            </div>
            <div className="flex flex-col items-center space-y-2">
              <Users className="h-12 w-12 text-primary" />
              <p className="text-3xl font-bold text-white" data-testid="text-placements">500+</p>
              <p className="text-sm text-white/80">Successful Placements</p>
            </div>
            <div className="flex flex-col items-center space-y-2">
              <Briefcase className="h-12 w-12 text-primary" />
              <p className="text-3xl font-bold text-white" data-testid="text-clients">Fortune 500</p>
              <p className="text-sm text-white/80">Clients Served</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
