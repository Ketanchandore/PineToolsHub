import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useMutation } from "@tanstack/react-query";
import { 
  FileText, 
  Mail, 
  Twitter, 
  Facebook, 
  Linkedin, 
  Instagram,
  Shield,
  Lock,
  Send
} from "lucide-react";
import { toolCategories } from "@/lib/pdfTools";

export function Footer() {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const newsletterMutation = useMutation({
    mutationFn: async (email: string) => {
      await apiRequest("POST", "/api/newsletter", { email });
    },
    onSuccess: () => {
      toast({
        title: "Subscribed!",
        description: "Thank you for subscribing to our newsletter.",
      });
      setEmail("");
    },
    onError: () => {
      toast({
        title: "Subscription failed",
        description: "Please try again or use a different email.",
        variant: "destructive",
      });
    },
  });

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      newsletterMutation.mutate(email);
    }
  };

  const quickLinks = [
    { href: "/about", label: "About Us" },
    { href: "/blog", label: "Blog" },
    { href: "/careers", label: "Careers" },
    { href: "/contact", label: "Contact" },
    { href: "/faq", label: "FAQs" },
  ];

  const legalLinks = [
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms of Service" },
    { href: "/cookies", label: "Cookie Policy" },
    { href: "/security", label: "Security" },
  ];

  const socialLinks = [
    { href: "https://twitter.com/pinetoolshub", icon: Twitter, label: "Twitter" },
    { href: "https://facebook.com/pinetoolshub", icon: Facebook, label: "Facebook" },
    { href: "https://linkedin.com/company/pinetoolshub", icon: Linkedin, label: "LinkedIn" },
    { href: "https://instagram.com/pinetoolshub", icon: Instagram, label: "Instagram" },
  ];

  return (
    <footer className="bg-muted/50 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary">
                <FileText className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="font-bold text-xl">PineToolsHub</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Professional PDF tools for everyone. Merge, split, compress, convert, and secure your PDF files online for free. Fast, secure, and easy to use.
            </p>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Mail className="w-4 h-4" />
              <a href="mailto:pineappletech.official@gmail.com" className="hover:text-foreground transition-colors">
                pineappletech.official@gmail.com
              </a>
            </div>
            <div className="flex items-center gap-3 pt-2">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                  data-testid={`link-social-${link.label.toLowerCase()}`}
                >
                  <link.icon className="w-5 h-5" />
                  <span className="sr-only">{link.label}</span>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    data-testid={`link-footer-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">PDF Tools</h3>
            <ul className="space-y-2">
              {toolCategories.slice(0, 5).map((category) => (
                <li key={category.id}>
                  <Link 
                    href={`/#${category.id}`}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link 
                  href="/#all-tools"
                  className="text-sm text-primary hover:underline"
                >
                  View All Tools
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold">Stay Updated</h3>
            <p className="text-sm text-muted-foreground">
              Subscribe to our newsletter for tips, updates, and exclusive offers.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1"
                required
                data-testid="input-newsletter-email"
              />
              <Button 
                type="submit" 
                size="icon" 
                disabled={newsletterMutation.isPending}
                data-testid="button-newsletter-subscribe"
              >
                <Send className="w-4 h-4" />
              </Button>
            </form>
            
            <div className="pt-4 space-y-2">
              <h4 className="text-sm font-medium">Legal</h4>
              <ul className="space-y-1">
                {legalLinks.map((link) => (
                  <li key={link.href}>
                    <Link 
                      href={link.href}
                      className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground text-center sm:text-left">
              © {new Date().getFullYear()} PineToolsHub. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Shield className="w-4 h-4 text-primary" />
                <span>Secure SSL</span>
              </div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Lock className="w-4 h-4 text-primary" />
                <span>GDPR Compliant</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
