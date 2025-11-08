import HeroSection from "@/components/HeroSection";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileImage, FileVideo, Calendar, User } from "lucide-react";
import blogImage from "@assets/generated_images/Professional_IT_training_session_557f7c75.png";
import { useQuery } from "@tanstack/react-query";
import type { Blog } from "@shared/schema";
import { format } from "date-fns";
import { Link } from "wouter";

export default function BlogsPage() {
  const { data: blogs = [], isLoading } = useQuery<Blog[]>({
    queryKey: ['/api/blogs'],
  });

  return (
    <div>
      <HeroSection
        title="Technology Insights & Expertise"
        subtitle="Stay informed with the latest insights, best practices, and thought leadership in IT consulting, cyber security, cloud computing, and enterprise technology solutions."
        primaryCta={{ text: "Contact Us", href: "/contact" }}
        secondaryCta={{ text: "Read Articles", href: "#articles" }}
        backgroundImage={blogImage}
      />

      <section id="articles" className="py-16 lg:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Latest Articles</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Expert insights and practical guidance for navigating the ever-evolving technology landscape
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
            ) : blogs.length === 0 ? (
              <div className="col-span-full text-center py-12">
                <p className="text-muted-foreground text-lg">No blog posts available at the moment. Check back soon for expert insights!</p>
              </div>
            ) : (
              blogs.map((blog) => (
                <Card key={blog.id} className="overflow-visible hover-elevate" data-testid={`card-blog-${blog.id}`}>
                  {blog.mediaPath && (
                    <div className="overflow-hidden rounded-t-lg bg-muted">
                      {blog.mediaType === 'image' ? (
                        <img 
                          src={`/${blog.mediaPath}`} 
                          alt={blog.title}
                          className="w-full h-64 object-cover"
                          data-testid={`image-blog-${blog.id}`}
                        />
                      ) : blog.mediaType === 'video' ? (
                        <video 
                          controls 
                          className="w-full h-64 object-cover"
                          data-testid={`video-blog-${blog.id}`}
                        >
                          <source src={`/${blog.mediaPath}`} type="video/mp4" />
                          Your browser does not support the video tag.
                        </video>
                      ) : null}
                    </div>
                  )}
                  <CardHeader>
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <Badge variant="secondary" className="gap-1" data-testid={`badge-author-${blog.id}`}>
                        <User className="h-3 w-3" />
                        {blog.author}
                      </Badge>
                      <Badge variant="outline" className="gap-1" data-testid={`badge-date-${blog.id}`}>
                        <Calendar className="h-3 w-3" />
                        {format(new Date(blog.createdAt), 'MMM d, yyyy')}
                      </Badge>
                      {blog.mediaType && (
                        <Badge variant="outline" className="gap-1">
                          {blog.mediaType === 'image' ? <FileImage className="h-3 w-3" /> : <FileVideo className="h-3 w-3" />}
                          {blog.mediaType}
                        </Badge>
                      )}
                    </div>
                    <CardTitle className="text-2xl" data-testid={`title-blog-${blog.id}`}>{blog.title}</CardTitle>
                    <CardDescription className="text-base mt-2" data-testid={`excerpt-blog-${blog.id}`}>
                      {blog.excerpt}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground whitespace-pre-wrap line-clamp-4 mb-4" data-testid={`content-blog-${blog.id}`}>
                      {blog.content}
                    </p>
                  </CardContent>
                </Card>
              ))
            )}
          </div>

          <div className="mt-16 text-center">
            <div className="bg-primary/5 rounded-lg p-8 max-w-3xl mx-auto">
              <h3 className="text-2xl font-bold mb-4">Need Expert Guidance?</h3>
              <p className="text-muted-foreground mb-6">
                Our team of technology experts is ready to help you navigate complex IT challenges and implement solutions that drive business results.
              </p>
              <Link href="/contact">
                <Button size="lg" data-testid="button-cta-contact">
                  Schedule a Consultation
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
