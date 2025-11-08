import HeroSection from "@/components/HeroSection";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Shield, Brain, Briefcase, Cloud, Scale, Database, Network, Code, Server, Settings, LineChart, AlertTriangle, Cog, BarChart3, HeadphonesIcon } from "lucide-react";
import { Link } from "wouter";
import trainingImage from "@assets/generated_images/Professional_IT_training_session_557f7c75.png";
import { useQuery } from "@tanstack/react-query";
import type { Training } from "@shared/schema";

const iconMap: Record<string, React.ComponentType<any>> = {
  Shield,
  Brain,
  Briefcase,
  Cloud,
  Scale,
  Database,
  Network,
  Code,
  Server,
  Settings,
  LineChart,
  AlertTriangle,
  Cog,
  BarChart3,
  HeadphonesIcon
};

export default function TrainingPage() {
  const { data: trainings = [], isLoading } = useQuery<Training[]>({
    queryKey: ['/api/trainings'],
  });

  return (
    <div>
      <HeroSection
        title="IT Training Programs"
        subtitle="Subsidized, job-oriented IT training with industry expert instructors. Pay what you can afford and get placement opportunities upon completion."
        primaryCta={{ text: "Register Now", href: "/registration" }}
        secondaryCta={{ text: "View All Courses", href: "#courses" }}
        backgroundImage={trainingImage}
      />

      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <Card className="text-center overflow-visible">
              <CardHeader>
                <CardTitle className="text-4xl font-bold text-primary">Pay What You Can</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Flexible, subsidized pricing to make quality IT education accessible to everyone
                </p>
              </CardContent>
            </Card>
            <Card className="text-center overflow-visible">
              <CardHeader>
                <CardTitle className="text-4xl font-bold text-primary">Expert Instructors</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Learn from industry professionals with real-world experience
                </p>
              </CardContent>
            </Card>
            <Card className="text-center overflow-visible">
              <CardHeader>
                <CardTitle className="text-4xl font-bold text-primary">Job Placement</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Placement opportunities with our network of partner companies
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="courses" className="py-16 lg:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Available Training Programs</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive courses designed to prepare you for in-demand IT roles
            </p>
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
              trainings.map((course) => {
                const Icon = iconMap[course.icon] || Code;
                return (
                  <Card key={course.id} className="overflow-visible hover:shadow-lg transition-all">
                    <CardHeader>
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <CardTitle className="text-xl flex-1">{course.title}</CardTitle>
                      </div>
                      <CardDescription className="text-base">{course.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex gap-2">
                        <Badge variant="secondary">{course.duration}</Badge>
                        <Badge variant="outline">{course.level}</Badge>
                      </div>
                      <Link href="/registration">
                        <Button className="w-full" variant="outline" data-testid={`button-register-${course.title.toLowerCase().replace(/\s+/g, '-')}`}>
                          Register for Course
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                );
              })
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
