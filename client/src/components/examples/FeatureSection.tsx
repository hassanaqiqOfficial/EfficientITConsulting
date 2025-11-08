import FeatureSection from "../FeatureSection";
import staffingImage from "@assets/generated_images/IT_staffing_team_collaboration_79ae6de5.png";

export default function FeatureSectionExample() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <FeatureSection
        title="Global Talent Pool"
        description="Access to highly skilled IT professionals across all major technologies and frameworks"
        features={[
          "Well-established network of pre-screened candidates",
          "Expertise in emerging and legacy technologies",
          "Quick turnaround for urgent staffing needs",
          "Contractor, contract-to-hire, and full-time placement options"
        ]}
        image={staffingImage}
        imagePosition="right"
        ctaText="Learn More"
        ctaHref="/staffing"
      />
    </div>
  );
}
