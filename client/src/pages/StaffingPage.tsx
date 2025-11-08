import HeroSection from "@/components/HeroSection";
import FeatureSection from "@/components/FeatureSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Clock, DollarSign, Target, Globe2, TrendingUp } from "lucide-react";
import staffingImage from "@assets/generated_images/IT_staffing_team_collaboration_79ae6de5.png";

export default function StaffingPage() {
  const benefits = [
    {
      icon: Users,
      title: "Global Talent Pool",
      description: "Well-established network of pre-screened IT professionals"
    },
    {
      icon: Clock,
      title: "Reduced Hiring Time",
      description: "Quick turnaround for urgent staffing requirements"
    },
    {
      icon: DollarSign,
      title: "Cost-Effective",
      description: "Competitive rates without compromising on quality"
    },
    {
      icon: Target,
      title: "Perfect Match",
      description: "Rigorous screening to ensure the best candidate fit"
    },
    {
      icon: Globe2,
      title: "Local & Offshore",
      description: "Meet staffing needs anywhere in the world"
    },
    {
      icon: TrendingUp,
      title: "20+ Years Experience",
      description: "Proven track record with Fortune 500 companies"
    }
  ];

  return (
    <div>
      <HeroSection
        title="IT Staffing Services"
        subtitle="Connect with top-tier IT talent to power your organization's success. Flexible hiring models for contractor, contract-to-hire, and full-time positions."
        primaryCta={{ text: "Request Talent", href: "/contact" }}
        secondaryCta={{ text: "View IT Roles", href: "/roles" }}
        backgroundImage={staffingImage}
      />

      <section className="py-16 lg:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Why Choose Our Staffing Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive staffing solutions backed by decades of industry expertise
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <Card key={index} className="overflow-visible">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                    <benefit.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FeatureSection
            title="Flexible Hiring Models"
            description="We offer multiple engagement models to suit your specific requirements and budget"
            features={[
              "Contractor: Short-term project-based assignments with flexible duration",
              "Contract-to-Hire: Evaluate candidates before full-time commitment",
              "Full-Time Employment: Permanent placements for long-term positions",
              "Dedicated team augmentation for ongoing projects"
            ]}
            image={staffingImage}
            imagePosition="right"
            ctaText="Discuss Your Needs"
            ctaHref="/contact"
          />
        </div>
      </section>
    </div>
  );
}
