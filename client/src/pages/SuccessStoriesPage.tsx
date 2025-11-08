import HeroSection from "@/components/HeroSection";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileImage, FileVideo, Calendar, User } from "lucide-react";
import successImage from "@assets/generated_images/Professional_IT_training_session_557f7c75.png";
import { useQuery } from "@tanstack/react-query";
import type { SuccessStory } from "@shared/schema";
import { format } from "date-fns";

export default function SuccessStoriesPage() {
  const { data: stories = [], isLoading } = useQuery<SuccessStory[]>({
    queryKey: ['/api/success-stories'],
  });

  return (
    <div>
      <HeroSection
        title="Success Stories"
        subtitle="Real stories from our clients showcasing the impact of our IT consulting, training, and staffing solutions. See how we help organizations transform their technology capabilities."
        primaryCta={{ text: "Contact Us", href: "/contact" }}
        secondaryCta={{ text: "View Stories", href: "#stories" }}
        backgroundImage={successImage}
      />

      <section id="stories" className="py-16 lg:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Client Success Stories</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover how we've helped organizations achieve their technology goals through innovative solutions and expert guidance
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {isLoading ? (
              [...Array(4)].map((_, i) => (
                <Card key={i} className="overflow-visible">
                  <CardHeader>
                    <div className="h-6 bg-muted rounded animate-pulse mb-2" />
                    <div className="h-4 bg-muted rounded animate-pulse mb-2" />
                  </CardHeader>
                  <CardContent>
                    <div className="h-4 bg-muted rounded animate-pulse mb-2" />
                    <div className="h-4 bg-muted rounded animate-pulse w-2/3" />
                  </CardContent>
                </Card>
              ))
            ) : stories.length === 0 ? (
              <div className="col-span-full text-center py-12">
                <p className="text-muted-foreground text-lg">No success stories available at the moment. Check back soon!</p>
              </div>
            ) : (
              stories.map((story) => (
                <Card key={story.id} className="overflow-visible hover-elevate" data-testid={`card-story-${story.id}`}>
                  {story.mediaPath && (
                    <div className="overflow-hidden rounded-t-lg bg-muted">
                      {story.mediaType === 'image' ? (
                        <img 
                          src={`/${story.mediaPath}`} 
                          alt={story.title}
                          className="w-full h-64 object-cover"
                          data-testid={`image-story-${story.id}`}
                        />
                      ) : story.mediaType === 'video' ? (
                        <video 
                          controls 
                          className="w-full h-64 object-cover"
                          data-testid={`video-story-${story.id}`}
                        >
                          <source src={`/${story.mediaPath}`} type="video/mp4" />
                          Your browser does not support the video tag.
                        </video>
                      ) : null}
                    </div>
                  )}
                  <CardHeader>
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <Badge variant="secondary" className="gap-1" data-testid={`badge-author-${story.id}`}>
                        <User className="h-3 w-3" />
                        {story.author}
                      </Badge>
                      <Badge variant="outline" className="gap-1" data-testid={`badge-date-${story.id}`}>
                        <Calendar className="h-3 w-3" />
                        {format(new Date(story.createdAt), 'MMM d, yyyy')}
                      </Badge>
                      {story.mediaType && (
                        <Badge variant="outline" className="gap-1">
                          {story.mediaType === 'image' ? <FileImage className="h-3 w-3" /> : <FileVideo className="h-3 w-3" />}
                          {story.mediaType}
                        </Badge>
                      )}
                    </div>
                    <CardTitle className="text-2xl" data-testid={`title-story-${story.id}`}>{story.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground whitespace-pre-wrap" data-testid={`content-story-${story.id}`}>
                      {story.content}
                    </p>
                  </CardContent>
                </Card>
              ))
            )}
          </div>

          <div className="mt-16 text-center">
            <div className="bg-primary/5 rounded-lg p-8 max-w-3xl mx-auto">
              <h3 className="text-2xl font-bold mb-4">Ready to Write Your Success Story?</h3>
              <p className="text-muted-foreground mb-6">
                Let us help you achieve your IT goals with our comprehensive consulting, training, and staffing solutions.
              </p>
              <Button size="lg" data-testid="button-cta-contact">
                Get Started Today
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
