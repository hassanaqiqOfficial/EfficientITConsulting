import HeroSection from "@/components/HeroSection";
import FeatureSection from "@/components/FeatureSection";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Server, Shield, Cloud, Database, Settings, LineChart, Code, AlertTriangle, Cog, ShieldCheck } from "lucide-react";
import consultingImage from "@assets/generated_images/IT_consulting_strategy_meeting_b4a4b169.png";

export default function ConsultingPage() {
  const services = [
    {
      icon: Shield,
      title: "Cyber Security VAPT Services",
      description: "Comprehensive Vulnerability Assessment and Penetration Testing to identify security weaknesses, ensure compliance, and strengthen your security posture"
    },
    {
      icon: ShieldCheck,
      title: "Cyber Security Compliance Audit",
      description: "In-depth security audits and compliance assessments to meet regulatory requirements and industry standards"
    },
    {
      icon: Code,
      title: "Web & Mobile App Development",
      description: "End-to-end custom software product development, building robust and scalable mobile and web applications tailored to your business needs"
    },
    {
      icon: AlertTriangle,
      title: "Incident Response & Management",
      description: "Rapid response to security incidents with expert guidance to minimize damage, recover systems, and prevent future breaches"
    },
    {
      icon: Cog,
      title: "Oracle Consultation & Implementation",
      description: "Expert Oracle database consultation, implementation, optimization, and migration services for enterprise-grade solutions"
    },
    {
      icon: Database,
      title: "Data Management & Modernization",
      description: "Optimize data systems for better performance, accessibility, and insights. Expert guidance in data governance and analytics"
    },
    {
      icon: Server,
      title: "Infrastructure Optimization",
      description: "Review and enhance your IT infrastructure for maximum efficiency, reliability, and scalability"
    },
    {
      icon: Cloud,
      title: "Cloud Migration & Strategy",
      description: "Seamless transition to cloud platforms (AWS, Azure, GCP) with minimal disruption and optimized architecture"
    },
    {
      icon: Settings,
      title: "Technology Implementation",
      description: "Expert guidance in adopting new technologies and systems with smooth integration and knowledge transfer"
    },
    {
      icon: LineChart,
      title: "Business Continuity Planning",
      description: "Develop comprehensive strategies to ensure uninterrupted operations and disaster recovery"
    }
  ];

  return (
    <div>
      <HeroSection
        title="IT Consulting Services"
        subtitle="Transform your technology infrastructure with expert guidance from our seasoned consultants. Drive innovation, efficiency, and growth."
        primaryCta={{ text: "Schedule Consultation", href: "/contact" }}
        secondaryCta={{ text: "View All Services", href: "#services" }}
        backgroundImage={consultingImage}
      />

      <section id="services" className="py-16 lg:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Consulting Expertise</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive IT consulting services to help your organization leverage technology effectively
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <Card key={index} className="overflow-visible hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                    <service.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                  <CardDescription className="text-base">{service.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FeatureSection
            title="Strategic Technology Planning"
            description="Our consultants work closely with your team to develop comprehensive technology strategies aligned with your business goals"
            features={[
              "In-depth analysis of current IT infrastructure and processes",
              "Identification of bottlenecks, inefficiencies, and security vulnerabilities",
              "Customized recommendations for improvements and modernization",
              "Implementation support and knowledge transfer to your team"
            ]}
            image={consultingImage}
            imagePosition="left"
            ctaText="Get Expert Advice"
            ctaHref="/contact"
          />
        </div>
      </section>
    </div>
  );
}
