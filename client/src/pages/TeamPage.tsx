import { Card, CardContent } from "@/components/ui/card";
import { Users } from "lucide-react";

interface TeamMember {
  id: number;
  name: string;
  role: string;
  image: string;
}

const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: "Rana Navid",
    role: "CEO",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=face",
  },
  {
    id: 2,
    name: "Osama Kamran",
    role: "CISO",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
  },
  {
    id: 3,
    name: "Nimra",
    role: "HR & Admin Manager",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face",
  },
  {
    id: 4,
    name: "Hassan",
    role: "Senior Web Developer",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
  },
];

export default function TeamPage() {
  return (
    <div className="min-h-screen bg-background">
      <section className="relative py-24 md:py-32 bg-gradient-to-br from-primary/10 via-background to-accent/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
              <Users className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6" data-testid="text-page-title">
              Our Team
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-page-subtitle">
              Meet our senior management team driving innovation and excellence at Efficient IT Consulting
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member) => (
              <Card 
                key={member.id} 
                className="overflow-hidden hover-elevate transition-all duration-300"
                data-testid={`card-team-member-${member.id}`}
              >
                <div className="aspect-square overflow-hidden bg-muted">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    data-testid={`img-team-member-${member.id}`}
                  />
                </div>
                <CardContent className="p-6 text-center">
                  <h3 
                    className="text-xl font-semibold mb-2"
                    data-testid={`text-name-${member.id}`}
                  >
                    {member.name}
                  </h3>
                  <p 
                    className="text-primary font-medium"
                    data-testid={`text-role-${member.id}`}
                  >
                    {member.role}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">
            Leadership That Drives Results
          </h2>
          <p className="text-lg text-muted-foreground">
            Our leadership team brings together decades of combined experience in IT consulting, 
            cybersecurity, software development, and business management. We are committed to 
            delivering exceptional value to our clients through innovation, integrity, and excellence.
          </p>
        </div>
      </section>
    </div>
  );
}
