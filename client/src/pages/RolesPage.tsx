import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Shield, Cloud, Database, Code, Network, BarChart3, Cog, HeadphonesIcon, Server, Settings, LineChart, AlertTriangle, Briefcase, Brain, Scale } from "lucide-react";
import { Link } from "wouter";
import rolesImage from "@assets/generated_images/IT_roles_diversity_showcase_5c510ea6.png";
import { useQuery } from "@tanstack/react-query";
import type { ItRole } from "@shared/schema";

const iconMap: Record<string, React.ComponentType<any>> = {
  Shield,
  Cloud,
  Database,
  Code,
  Network,
  BarChart3,
  Cog,
  HeadphonesIcon,
  Server,
  Settings,
  LineChart,
  AlertTriangle,
  Briefcase,
  Brain,
  Scale
};

export default function RolesPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const { data: roles = [], isLoading } = useQuery<ItRole[]>({
    queryKey: ['/api/it-roles'],
  });

  const filteredRoles = roles.filter(role =>
    role.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    role.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    role.skills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const displayRoles = isLoading ? [] : filteredRoles;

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
            {isLoading ? (
              [...Array(6)].map((_, i) => (
                <Card key={i} className="overflow-visible">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-muted animate-pulse mb-3" />
                    <div className="h-6 bg-muted rounded animate-pulse mb-2" />
                    <div className="h-4 bg-muted rounded animate-pulse" />
                  </CardHeader>
                  <CardContent>
                    <div className="h-4 bg-muted rounded animate-pulse mb-2" />
                    <div className="h-4 bg-muted rounded animate-pulse w-2/3" />
                  </CardContent>
                </Card>
              ))
            ) : (
              displayRoles.map((role) => {
                const Icon = iconMap[role.icon] || Code;
                return (
                  <Card key={role.id} className="overflow-visible hover:shadow-lg transition-all">
                    <CardHeader>
                      <div className="flex items-start justify-between gap-2 mb-3">
                        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Icon className="h-6 w-6 text-primary" />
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
                        <Button className="w-full" variant="outline" data-testid={`button-request-role-${role.title.toLowerCase().replace(/\s+/g, '-')}`}>
                          Request this Role
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                );
              })
            )}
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
