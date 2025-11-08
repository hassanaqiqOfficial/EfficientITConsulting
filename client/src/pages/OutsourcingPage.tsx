import HeroSection from "@/components/HeroSection";
import FeatureSection from "@/components/FeatureSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Globe, DollarSign, Users, Zap, Shield, TrendingUp } from "lucide-react";
import outsourcingImage from "@assets/generated_images/Global_employee_outsourcing_collaboration_e6bafcac.png";

export default function OutsourcingPage() {
  const benefits = [
    {
      icon: DollarSign,
      title: "Cost Reduction",
      description: "Reduce operational costs while maintaining quality and productivity"
    },
    {
      icon: Globe,
      title: "Global Talent",
      description: "Access skilled professionals from around the world"
    },
    {
      icon: Zap,
      title: "Scalability",
      description: "Scale your team up or down based on project requirements"
    },
    {
      icon: Shield,
      title: "Risk Mitigation",
      description: "We handle compliance, HR, and administrative overhead"
    },
    {
      icon: Users,
      title: "Dedicated Teams",
      description: "Long-term dedicated teams that integrate with your culture"
    },
    {
      icon: TrendingUp,
      title: "Focus on Core Business",
      description: "Free up resources to focus on strategic initiatives"
    }
  ];

  return (
    <div>
      <HeroSection
        title="Employee Outsourcing Solutions"
        subtitle="Scale your workforce efficiently with our comprehensive employee outsourcing services. Access global talent while reducing costs and complexity."
        primaryCta={{ text: "Explore Solutions", href: "/contact" }}
        secondaryCta={{ text: "View IT Roles", href: "/roles" }}
        backgroundImage={outsourcingImage}
      />

      <section className="py-16 lg:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Why Outsource With Us</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Strategic workforce solutions that drive business growth and operational efficiency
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
            title="Flexible Engagement Models"
            description="Choose the outsourcing model that best fits your business needs and objectives"
            features={[
              "Staff Augmentation: Supplement your existing team with skilled professionals",
              "Managed Teams: Fully managed dedicated teams for ongoing projects",
              "Project-Based: Complete project delivery by our expert teams",
              "Hybrid Models: Custom solutions combining multiple engagement approaches"
            ]}
            image={outsourcingImage}
            imagePosition="right"
            ctaText="Discuss Your Needs"
            ctaHref="/contact"
          />
        </div>
      </section>
    </div>
  );
}
