import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Briefcase } from "lucide-react";
import { Link } from "wouter";
import type { Advertisement } from "@shared/schema";

export default function AdvertisementsSection() {
  const { data: ads = [] } = useQuery<Advertisement[]>({
    queryKey: ["/api/public/advertisements"],
    retry: false,
  });

  if (ads.length === 0) {
    return null;
  }

  return (
    <section className="py-16 lg:py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Current Opportunities</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our latest openings and opportunities
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ads.map((ad) => (
            <Card key={ad.id} className="overflow-visible hover-elevate" data-testid={`card-ad-${ad.id}`}>
              {ad.imagePath && (
                <div className="w-full h-48 overflow-hidden rounded-t-md">
                  <img 
                    src={ad.imagePath} 
                    alt={ad.title} 
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <CardHeader>
                <div className="flex items-start justify-between gap-2">
                  <Briefcase className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                  <div className="flex-1 min-w-0">
                    <CardTitle className="text-lg break-words">{ad.title}</CardTitle>
                    <CardDescription className="mt-1">
                      <Badge variant="secondary" className="mt-1">
                        {ad.position}
                      </Badge>
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Link href="/contact">
                  <Button className="w-full" data-testid={`button-apply-${ad.id}`}>
                    Apply Now
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
