import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Shield, Cloud, Database, Code, Network, BarChart3, Cog, HeadphonesIcon } from "lucide-react";
import { Link } from "wouter";
import rolesImage from "@assets/generated_images/IT_roles_diversity_showcase_5c510ea6.png";

export default function RolesPage() {
  const [searchQuery, setSearchQuery] = useState("");

  //todo: remove mock functionality
  const roles = [
    {
      icon: Shield,
      category: "Security",
      title: "Cyber Security Analyst",
      description: "Protect systems and networks from security breaches",
      skills: ["SIEM", "Penetration Testing", "Risk Assessment"]
    },
    {
      icon: Cloud,
      category: "Cloud",
      title: "Cloud Architect",
      description: "Design and implement cloud infrastructure solutions",
      skills: ["AWS", "Azure", "GCP"]
    },
    {
      icon: Database,
      category: "Database",
      title: "Database Administrator",
      description: "Manage and optimize database systems",
      skills: ["Oracle", "SQL Server", "PostgreSQL"]
    },
    {
      icon: Code,
      category: "Development",
      title: "Full Stack Developer",
      description: "Build end-to-end web applications",
      skills: ["React", "Node.js", "Python"]
    },
    {
      icon: Code,
      category: "Development",
      title: "Java Developer",
      description: "Develop enterprise Java applications",
      skills: ["Java", "Spring", "Microservices"]
    },
    {
      icon: Code,
      category: "Development",
      title: ".NET Developer",
      description: "Create applications using Microsoft .NET",
      skills: ["C#", ".NET Core", "Azure"]
    },
    {
      icon: Network,
      category: "Infrastructure",
      title: "Network Administrator",
      description: "Manage and maintain network infrastructure",
      skills: ["Cisco", "Routing", "Firewalls"]
    },
    {
      icon: Network,
      category: "Infrastructure",
      title: "Systems Administrator",
      description: "Maintain Unix/Linux server environments",
      skills: ["Linux", "Unix", "Shell Scripting"]
    },
    {
      icon: BarChart3,
      category: "Analytics",
      title: "Data Analyst",
      description: "Analyze data to drive business decisions",
      skills: ["SQL", "Python", "Tableau"]
    },
    {
      icon: BarChart3,
      category: "Analytics",
      title: "QA Analyst",
      description: "Ensure software quality through testing",
      skills: ["Test Automation", "Selenium", "JIRA"]
    },
    {
      icon: Cog,
      category: "ERP",
      title: "SAP Consultant",
      description: "Implement and customize SAP solutions",
      skills: ["SAP FICO", "SAP MM", "SAP SD"]
    },
    {
      icon: Cog,
      category: "ERP",
      title: "Oracle EBS Consultant",
      description: "Oracle E-Business Suite implementation",
      skills: ["Oracle EBS", "PL/SQL", "Forms"]
    },
    {
      icon: HeadphonesIcon,
      category: "Support",
      title: "IT Support Specialist",
      description: "Provide technical support to end users",
      skills: ["Troubleshooting", "Windows", "Help Desk"]
    },
    {
      icon: BarChart3,
      category: "Management",
      title: "IT Project Manager",
      description: "Lead and deliver IT projects successfully",
      skills: ["Agile", "Scrum", "PMP"]
    },
    {
      icon: Shield,
      category: "Compliance",
      title: "SOX Compliance Analyst",
      description: "Ensure Sarbanes-Oxley compliance",
      skills: ["SOX", "Audit", "Risk Management"]
    }
  ];

  const filteredRoles = roles.filter(role =>
    role.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    role.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    role.skills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div>
      <div 
        className="relative h-[40vh] bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: `url(${rolesImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/60" />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">IT Roles We Manage</h1>
          <p className="text-lg text-white/90 max-w-2xl mx-auto">
            Comprehensive coverage across all major IT disciplines and technologies
          </p>
        </div>
      </div>

      <section className="py-16 lg:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search by role, category, or skill..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                data-testid="input-role-search"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRoles.map((role, index) => (
              <Card key={index} className="overflow-visible hover:shadow-lg transition-all">
                <CardHeader>
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <role.icon className="h-6 w-6 text-primary" />
                    </div>
                    <Badge variant="secondary" className="flex-shrink-0">{role.category}</Badge>
                  </div>
                  <CardTitle className="text-xl">{role.title}</CardTitle>
                  <CardDescription className="text-base">{role.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex flex-wrap gap-2">
                    {role.skills.map((skill, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                  <Link href="/contact">
                    <Button className="w-full" variant="outline" data-testid={`button-apply-${role.title.toLowerCase().replace(/\s+/g, '-')}`}>
                      Request This Role
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredRoles.length === 0 && (
            <div className="text-center py-12">
              <p className="text-lg text-muted-foreground">
                No roles found matching "{searchQuery}". Try a different search term.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
