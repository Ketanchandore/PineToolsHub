import { Layout } from "@/components/Layout";
import { SEOHead } from "@/components/SEOHead";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { 
  Cookie, 
  Settings, 
  BarChart, 
  Shield,
  Info
} from "lucide-react";

export default function Cookies() {
  const cookieTypes = [
    {
      icon: Shield,
      name: "Essential Cookies",
      description: "These cookies are necessary for the website to function properly. They enable core functionality such as security, session management, and accessibility options.",
      required: true,
      examples: ["Session ID", "Authentication tokens", "Security cookies", "Accessibility preferences"]
    },
    {
      icon: Settings,
      name: "Functional Cookies",
      description: "These cookies enable personalized features and remember your preferences, such as your theme choice, language settings, and recently used tools.",
      required: false,
      examples: ["Theme preference (dark/light)", "Language settings", "Tool preferences", "Recent activity"]
    },
    {
      icon: BarChart,
      name: "Analytics Cookies",
      description: "These cookies help us understand how visitors interact with our website. All data is anonymized and used only to improve our services.",
      required: false,
      examples: ["Page views", "Feature usage", "Error tracking", "Performance metrics"]
    }
  ];

  const sections = [
    {
      title: "What Are Cookies?",
      content: `
        <p>Cookies are small text files that are stored on your device when you visit a website. They serve various purposes, from remembering your preferences to helping us understand how you use our service.</p>
        <p>Cookies cannot run programs or deliver viruses to your device. They are purely data storage mechanisms used to enhance your browsing experience.</p>
      `
    },
    {
      title: "How We Use Cookies",
      content: `
        <p>PineToolsHub uses cookies for the following purposes:</p>
        <ul>
          <li><strong>Authentication:</strong> To keep you logged in to your account</li>
          <li><strong>Preferences:</strong> To remember your settings like dark mode and language</li>
          <li><strong>Security:</strong> To help protect your account and prevent fraud</li>
          <li><strong>Analytics:</strong> To understand how people use our tools so we can improve them</li>
        </ul>
      `
    },
    {
      title: "Third-Party Cookies",
      content: `
        <p>We use certain third-party services that may set their own cookies:</p>
        <ul>
          <li><strong>Google Analytics:</strong> For website usage analysis (anonymized)</li>
          <li><strong>Authentication Providers:</strong> If you log in with Google, GitHub, etc.</li>
        </ul>
        <p>These third parties have their own privacy policies governing the use of their cookies.</p>
      `
    },
    {
      title: "Managing Cookies",
      content: `
        <p>You can control cookies through several methods:</p>
        <ul>
          <li><strong>Browser Settings:</strong> Most browsers allow you to block or delete cookies</li>
          <li><strong>Our Cookie Settings:</strong> Use the controls below to manage non-essential cookies</li>
          <li><strong>Private Browsing:</strong> Use incognito/private mode for temporary sessions</li>
        </ul>
        <p>Note: Disabling essential cookies may affect website functionality.</p>
      `
    },
    {
      title: "Cookie Retention",
      content: `
        <p>Different cookies have different lifespans:</p>
        <ul>
          <li><strong>Session Cookies:</strong> Deleted when you close your browser</li>
          <li><strong>Persistent Cookies:</strong> Remain until expiration or manual deletion</li>
          <li><strong>Authentication Cookies:</strong> Valid for up to 7 days or until logout</li>
          <li><strong>Preference Cookies:</strong> Stored for up to 1 year</li>
        </ul>
      `
    }
  ];

  return (
    <Layout>
      <SEOHead
        title="Cookie Policy - How We Use Cookies | PineToolsHub"
        description="Learn about how PineToolsHub uses cookies to improve your experience. Understand cookie types, manage your preferences, and control your privacy settings."
        keywords="cookie policy, cookies, privacy settings, website cookies, data tracking, cookie management"
        canonicalUrl="https://pinetoolshub.com/cookies"
      />

      <section className="py-16 md:py-20 bg-gradient-to-br from-primary/5 via-background to-accent/10">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4">Legal</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Cookie Policy
            </h1>
            <p className="text-lg text-muted-foreground">
              Last updated: December 2024
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Cookie className="h-6 w-6 text-primary" />
                  <CardTitle>Cookie Preferences</CardTitle>
                </div>
                <CardDescription>
                  Manage your cookie preferences below. Essential cookies cannot be disabled.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {cookieTypes.map((cookie, index) => (
                  <div key={index} className="flex items-start gap-4 pb-4 border-b last:border-0 last:pb-0">
                    <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-muted shrink-0">
                      <cookie.icon className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-4 mb-2">
                        <h3 className="font-semibold">{cookie.name}</h3>
                        <Switch 
                          id={`cookie-${index}`}
                          checked={cookie.required || true}
                          disabled={cookie.required}
                        />
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{cookie.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {cookie.examples.map((example, i) => (
                          <Badge key={i} variant="outline" className="text-xs">
                            {example}
                          </Badge>
                        ))}
                      </div>
                      {cookie.required && (
                        <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
                          <Info className="h-3 w-3" />
                          Required for basic functionality
                        </p>
                      )}
                    </div>
                  </div>
                ))}
                <div className="flex gap-4 pt-4">
                  <Button>Save Preferences</Button>
                  <Button variant="outline">Accept All</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-lg dark:prose-invert max-w-none">
              {sections.map((section, index) => (
                <div key={index} className="mb-8">
                  <h2>{section.title}</h2>
                  <div dangerouslySetInnerHTML={{ __html: section.content }} />
                </div>
              ))}

              <h2>Contact Us</h2>
              <p>
                If you have questions about our use of cookies, please contact us at{" "}
                <a href="mailto:pineappletech.official@gmail.com" className="text-primary">
                  pineappletech.official@gmail.com
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
