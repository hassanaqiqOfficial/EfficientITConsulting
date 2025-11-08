import HeroSection from "../HeroSection";
import heroImage from "@assets/generated_images/Premium_office_IT_collaboration_hero_2692a8f3.png";

export default function HeroSectionExample() {
  return (
    <HeroSection
      title="Enterprise IT Solutions That Drive Success"
      subtitle="Premier staffing, consulting, and training services for Fortune 500 companies worldwide"
      primaryCta={{ text: "Get Started", href: "/contact" }}
      secondaryCta={{ text: "View Services", href: "/staffing" }}
      backgroundImage={heroImage}
      showTrustIndicators={true}
    />
  );
}
