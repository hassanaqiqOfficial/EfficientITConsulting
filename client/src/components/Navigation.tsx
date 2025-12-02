import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Moon, Sun, Menu, X, ChevronDown } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import logoImage from "../assets/logo.png";

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const serviceLinks = [
    { href: "/staffing", label: "IT Staffing" },
    { href: "/consulting", label: "IT Consulting" },
    { href: "/outsourcing", label: "Employee Outsourcing" },
    { href: "/training", label: "IT Training" },
    { href: "/roles", label: "IT Roles" },
  ];

  const topNavLinks = [
    { href: "/", label: "Home" },
    { href: "/success-stories", label: "Success Stories" },
    { href: "/blogs", label: "Blogs" },
    { href: "/team", label: "Our Team" },
  ];

  const isServicePageActive = serviceLinks.some(link => location === link.href);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/80 backdrop-blur-md border-b border-border shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link href="/" className="flex items-center" data-testid="link-home">
            <div className={`flex items-center ${!isScrolled ? 'bg-white/95 backdrop-blur-sm px-3 py-2 rounded-lg shadow-lg' : ''}`}>
              <img 
                src={logoImage} 
                alt="Efficient IT Consulting Logo" 
                className="h-10 md:h-12 object-contain"
              />
            </div>
          </Link>

          <div className="hidden md:flex items-center space-x-1">
            {topNavLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <Button
                  variant={location === link.href ? "default" : "ghost"}
                  size="sm"
                  className={`text-sm ${!isScrolled && location !== link.href ? 'text-white dark:text-white [text-shadow:_0_1px_3px_rgb(0_0_0_/_40%)]' : ''}`}
                  data-testid={`link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {link.label}
                </Button>
              </Link>
            ))}
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant={isServicePageActive ? "default" : "ghost"}
                  size="sm"
                  className={`text-sm ${!isScrolled && !isServicePageActive ? 'text-white dark:text-white [text-shadow:_0_1px_3px_rgb(0_0_0_/_40%)]' : ''}`}
                  data-testid="dropdown-services"
                >
                  Services
                  <ChevronDown className="ml-1 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                {serviceLinks.map((link) => (
                  <Link key={link.href} href={link.href}>
                    <DropdownMenuItem
                      className="cursor-pointer"
                      data-testid={`dropdown-item-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {link.label}
                    </DropdownMenuItem>
                  </Link>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <div className="hidden md:flex items-center space-x-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className={!isScrolled ? 'text-white dark:text-white [text-shadow:_0_1px_3px_rgb(0_0_0_/_40%)]' : ''}
              data-testid="button-theme-toggle"
            >
              {theme === "light" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            </Button>
            <Link href="/contact">
              <Button 
                variant="outline" 
                size="sm" 
                className={!isScrolled ? 'text-white dark:text-white border-white/30 [text-shadow:_0_1px_3px_rgb(0_0_0_/_40%)] backdrop-blur-sm bg-white/10' : ''}
                data-testid="button-contact"
              >
                Contact Us
              </Button>
            </Link>
            <Link href="/registration">
              <Button 
                size="sm"
                className={!isScrolled ? 'backdrop-blur-sm' : ''}
                data-testid="button-register"
              >
                Register for Training
              </Button>
            </Link>
          </div>

          <div className="md:hidden flex items-center space-x-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              data-testid="button-mobile-theme-toggle"
            >
              {theme === "light" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-background border-t border-border">
          <div className="px-4 py-4 space-y-2">
            {topNavLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <Button
                  variant={location === link.href ? "default" : "ghost"}
                  className="w-full justify-start"
                  onClick={() => setIsMobileMenuOpen(false)}
                  data-testid={`mobile-link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {link.label}
                </Button>
              </Link>
            ))}
            
            <div className="pt-2">
              <div className="text-sm font-semibold text-muted-foreground px-3 py-2">Services</div>
              {serviceLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  <Button
                    variant={location === link.href ? "default" : "ghost"}
                    className="w-full justify-start pl-6"
                    onClick={() => setIsMobileMenuOpen(false)}
                    data-testid={`mobile-link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {link.label}
                  </Button>
                </Link>
              ))}
            </div>

            <div className="pt-2 space-y-2">
              <Link href="/contact">
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => setIsMobileMenuOpen(false)}
                  data-testid="mobile-button-contact"
                >
                  Contact Us
                </Button>
              </Link>
              <Link href="/registration">
                <Button
                  className="w-full"
                  onClick={() => setIsMobileMenuOpen(false)}
                  data-testid="mobile-button-register"
                >
                  Register for Training
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
