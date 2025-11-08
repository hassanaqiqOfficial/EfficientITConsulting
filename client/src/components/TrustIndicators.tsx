import { SiAmazon, SiOracle, SiSap, SiCisco, SiVmware, SiRedhat, SiDocker, SiKubernetes } from "react-icons/si";

export default function TrustIndicators() {
  const partners = [
    { name: "Amazon", icon: SiAmazon },
    { name: "Oracle", icon: SiOracle },
    { name: "SAP", icon: SiSap },
    { name: "Cisco", icon: SiCisco },
    { name: "VMware", icon: SiVmware },
    { name: "Red Hat", icon: SiRedhat },
    { name: "Docker", icon: SiDocker },
    { name: "Kubernetes", icon: SiKubernetes },
  ];

  return (
    <div className="py-16 lg:py-20 bg-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3">Technology Partners</h2>
          <p className="text-muted-foreground">
            Certified in industry-leading technologies
          </p>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-8 items-center">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="flex items-center justify-center grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-300"
              data-testid={`partner-${partner.name.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <partner.icon className="h-8 w-8 sm:h-10 sm:w-10" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
