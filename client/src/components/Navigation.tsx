import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Moon, Sun, Menu, X } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import logoImage from "@assets/generated_images/Professional_Efficient_IT_logo_0e357df0.png";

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

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/staffing", label: "IT Staffing" },
    { href: "/consulting", label: "IT Consulting" },
    { href: "/outsourcing", label: "Employee Outsourcing" },
    { href: "/training", label: "IT Training" },
    { href: "/roles", label: "IT Roles" },
  ];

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
          <Link href="/" className="flex items-center space-x-3" data-testid="link-home">
            <img 
              src={logoImage} 
              alt="Efficient IT Logo" 
              className="h-10 w-10 object-contain"
            />
            <div className="text-2xl font-bold bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
              Efficient IT
            </div>
          </Link>

          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <Button
                  variant={location === link.href ? "secondary" : "ghost"}
                  size="sm"
                  className={`text-sm ${!isScrolled ? 'text-white dark:text-white [text-shadow:_0_1px_3px_rgb(0_0_0_/_40%)]' : ''}`}
                  data-testid={`link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {link.label}
                </Button>
              </Link>
            ))}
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
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <Button
                  variant={location === link.href ? "secondary" : "ghost"}
                  className="w-full justify-start"
                  onClick={() => setIsMobileMenuOpen(false)}
                  data-testid={`mobile-link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {link.label}
                </Button>
              </Link>
            ))}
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
