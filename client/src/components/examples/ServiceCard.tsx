import ServiceCard from "../ServiceCard";
import { Users } from "lucide-react";

export default function ServiceCardExample() {
  return (
    <div className="p-8 max-w-sm">
      <ServiceCard
        icon={Users}
        title="IT Staffing Services"
        description="Scalable staffing solutions with access to global talent pool"
        features={[
          "Access to Global Talent Pool",
          "Contractor, Contract-to-Hire & FTE",
          "Reduced Hiring Time",
          "Cost-Effective Solutions"
        ]}
        href="/staffing"
      />
    </div>
  );
}
