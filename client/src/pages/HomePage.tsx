import HeroSection from "@/components/HeroSection";
import ServiceCard from "@/components/ServiceCard";
import StatisticsSection from "@/components/StatisticsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import TrustIndicators from "@/components/TrustIndicators";
import AdvertisementsSection from "@/components/AdvertisementsSection";
import { Users, Lightbulb, Globe, GraduationCap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import heroImage from "@assets/generated_images/Premium_office_IT_collaboration_hero_2692a8f3.png";

export default function HomePage() {
  const expertiseAreas = [
    "Silicon Valley Talent",
    "Cyber Security",
    "Website Development",
    "Mobile App Development",
    "Oracle Consultation",
    "Cloud Computing",
    "AI & Machine Learning",
    "Data Analytics",
    "DevOps & CI/CD",
    "Blockchain",
    "IoT Solutions",
    "Enterprise Software",
    "Digital Transformation",
    "SAP Consultation",
    "Salesforce",
    "AWS & Azure",
    "React & Node.js",
    "Python & Java",
    "Database Management",
    "UI/UX Design",
    "Agile & Scrum",
    "Quality Assurance"
  ];

  const services = [
    {
      icon: Users,
      title: "IT Staffing",
      description: "Scalable staffing solutions with access to global talent pool and flexible hiring models",
      features: [
        "Access to Global Talent Pool",
        "Contractor, Contract-to-Hire & FTE",
        "Reduced Hiring Time",
        "Cost-Effective Solutions"
      ],
      href: "/staffing"
    },
    {
      icon: Lightbulb,
      title: "IT Consulting",
      description: "Expert consulting services to optimize infrastructure and ensure business continuity",
      features: [
        "Infrastructure Optimization",
        "Technology Implementation",
        "Cyber Security Review",
        "Business Continuity Planning"
      ],
      href: "/consulting"
    },
    {
      icon: Globe,
      title: "Employee Outsourcing",
      description: "Strategic workforce solutions to meet your evolving business needs efficiently",
      features: [
        "Global Workforce Access",
        "Cost Optimization",
        "Scalable Solutions",
        "Quality Assurance"
      ],
      href: "/outsourcing"
    },
    {
      icon: GraduationCap,
      title: "IT Training",
      description: "Subsidized job-oriented IT training with placement opportunities across key technologies",
      features: [
        "Pay What You Can Afford",
        "Industry Expert Instructors",
        "Hands-On Learning",
        "Job Placement Opportunities"
      ],
      href: "/training"
    }
  ];

  return (
    <div>
      <HeroSection
        title="Enterprise IT Solutions That Drive Success"
        subtitle="Silicon Valley talent meets global expertise. Specializing in cyber security, cloud computing, mobile app development, and cutting-edge technology solutions for Fortune 500 companies worldwide."
        primaryCta={{ text: "Get Started", href: "/contact" }}
        secondaryCta={{ text: "View Services", href: "/staffing" }}
        backgroundImage={heroImage}
        showTrustIndicators={true}
      />

      <section className="py-12 lg:py-16 bg-muted/30" data-testid="section-expertise">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold mb-3">Technology Expertise</h2>
            <p className="text-base text-muted-foreground max-w-2xl mx-auto">
              Comprehensive capabilities across all major platforms and technologies
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3" data-testid="container-expertise-badges">
            {expertiseAreas.map((area, index) => (
              <Badge 
                key={index} 
                variant="secondary" 
                className="text-xs sm:text-sm px-3 sm:px-4 py-1.5 sm:py-2"
                data-testid={`badge-expertise-${index}`}
              >
                {area}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Our Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive IT solutions tailored to your organization's needs
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
        </div>
      </section>

      <AdvertisementsSection />
      <StatisticsSection />
      <TestimonialsSection />
      <TrustIndicators />
    </div>
  );
}
