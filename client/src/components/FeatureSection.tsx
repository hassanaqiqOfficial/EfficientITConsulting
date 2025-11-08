import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

interface FeatureSectionProps {
  title: string;
  description: string;
  features: string[];
  image: string;
  imagePosition?: "left" | "right";
  ctaText?: string;
  ctaHref?: string;
}

export default function FeatureSection({
  title,
  description,
  features,
  image,
  imagePosition = "right",
  ctaText,
  ctaHref,
}: FeatureSectionProps) {
  const content = (
    <div className="space-y-6">
      <h3 className="text-2xl sm:text-3xl font-bold">{title}</h3>
      <p className="text-lg text-muted-foreground">{description}</p>
      <ul className="space-y-3">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start space-x-3">
            <Check className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
            <span className="text-muted-foreground">{feature}</span>
          </li>
        ))}
      </ul>
      {ctaText && ctaHref && (
        <Link href={ctaHref}>
          <Button className="mt-4" data-testid="button-feature-cta">
            {ctaText}
          </Button>
        </Link>
      )}
    </div>
  );

  const imageContent = (
    <div className="relative h-[300px] sm:h-[400px] rounded-lg overflow-hidden">
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover"
      />
    </div>
  );

  return (
    <div className="py-12 lg:py-16">
      <div className={`grid lg:grid-cols-2 gap-8 lg:gap-12 items-center ${imagePosition === "left" ? "lg:flex-row-reverse" : ""}`}>
        {imagePosition === "left" ? (
          <>
            {imageContent}
            {content}
          </>
        ) : (
          <>
            {content}
            {imageContent}
          </>
        )}
      </div>
    </div>
  );
}
