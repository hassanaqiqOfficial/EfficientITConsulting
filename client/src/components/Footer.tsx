import { Link } from "wouter";
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Footer() {
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Newsletter subscription submitted");
  };

  return (
    <footer className="bg-muted/30 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/staffing">
                  <a className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-staffing">
                    IT Staffing
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/consulting">
                  <a className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-consulting">
                    IT Consulting
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/outsourcing">
                  <a className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-outsourcing">
                    Employee Outsourcing
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/training">
                  <a className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-training">
                    IT Training
                  </a>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Company</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/roles">
                  <a className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-roles">
                    IT Roles
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/registration">
                  <a className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-registration">
                    Training Registration
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/contact">
                  <a className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-contact">
                    Contact Us
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/admin">
                  <a className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-admin">
                    Admin Login
                  </a>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2">
                <Phone className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                <a href="tel:+18478520320" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-phone">
                  +1 (847) 852-0320
                </a>
              </li>
              <li className="flex items-start space-x-2">
                <Mail className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                <a href="mailto:admin@eitconsult.com" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-email">
                  admin@eitconsult.com
                </a>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                <span className="text-muted-foreground">
                  Illinois, United States
                </span>
              </li>
            </ul>
            <div className="flex space-x-2 mt-4">
              <Button variant="ghost" size="icon" className="h-8 w-8" data-testid="button-linkedin">
                <Linkedin className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8" data-testid="button-twitter">
                <Twitter className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8" data-testid="button-facebook">
                <Facebook className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Newsletter</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Stay updated with the latest IT industry insights and job opportunities.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-2">
              <Input
                type="email"
                placeholder="Enter your email"
                className="w-full"
                data-testid="input-newsletter-email"
              />
              <Button type="submit" className="w-full" size="sm" data-testid="button-newsletter-submit">
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Efficient IT Consulting. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-privacy">
              Privacy Policy
            </a>
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-terms">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
