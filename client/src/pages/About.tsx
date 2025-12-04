import { Layout } from "@/components/Layout";
import { SEOHead, generateOrganizationStructuredData } from "@/components/SEOHead";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Users, 
  Target, 
  Shield, 
  Zap, 
  Globe, 
  Award,
  Heart,
  Lightbulb,
  FileText
} from "lucide-react";

export default function About() {
  const values = [
    {
      icon: Shield,
      title: "Security First",
      description: "Your privacy and data security are our top priorities. All files are encrypted and automatically deleted after processing."
    },
    {
      icon: Zap,
      title: "Speed & Efficiency",
      description: "We optimize every tool for lightning-fast processing, saving you time on every PDF task."
    },
    {
      icon: Heart,
      title: "User-Centric",
      description: "Every feature is designed with users in mind. Simple, intuitive, and effective tools for everyone."
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "We continuously improve our tools with the latest technologies to provide the best PDF solutions."
    }
  ];

  const stats = [
    { value: "10M+", label: "Happy Users" },
    { value: "50M+", label: "Files Processed" },
    { value: "25+", label: "PDF Tools" },
    { value: "99.9%", label: "Uptime" }
  ];

  const team = [
    {
      name: "Innovation Team",
      role: "Product Development",
      description: "Constantly improving and adding new features"
    },
    {
      name: "Security Team",
      role: "Data Protection",
      description: "Ensuring your files are always safe"
    },
    {
      name: "Support Team",
      role: "Customer Success",
      description: "Here to help you 24/7"
    }
  ];

  return (
    <Layout>
      <SEOHead
        title="About PineToolsHub - Our Story & Mission"
        description="Learn about PineToolsHub, our mission to provide free, secure PDF tools for everyone. Discover our values, team, and commitment to user privacy and data security."
        keywords="about pinetoolshub, pdf tools company, online pdf service, secure pdf processing, free pdf tools mission"
        canonicalUrl="https://pinetoolshub.com/about"
        structuredData={generateOrganizationStructuredData()}
      />

      <section className="py-16 md:py-20 bg-gradient-to-br from-primary/5 via-background to-accent/10">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4">About Us</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Making PDF Tools Accessible to Everyone
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              PineToolsHub was founded with a simple mission: provide powerful, free, and secure 
              PDF tools that anyone can use without technical expertise or expensive software.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6">Our Story</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    PineToolsHub started in 2024 when our founders realized that most people 
                    struggle with basic PDF tasks. Whether it's merging documents, compressing 
                    files, or converting formats, the available solutions were either too 
                    expensive or too complicated.
                  </p>
                  <p>
                    We set out to change that. Our team of engineers and designers worked 
                    tirelessly to create a suite of PDF tools that are not only powerful but 
                    also incredibly easy to use. No software installation, no complex settings 
                    – just drag, drop, and download.
                  </p>
                  <p>
                    Today, millions of users trust PineToolsHub for their daily PDF needs. 
                    From students working on assignments to businesses processing important 
                    documents, we're proud to help people be more productive.
                  </p>
                </div>
              </div>
              <div className="relative">
                <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-primary">
                      <FileText className="w-10 h-10 text-primary-foreground" />
                    </div>
                    <h3 className="text-2xl font-bold">PineToolsHub</h3>
                    <p className="text-sm text-muted-foreground">Empowering productivity since 2024</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                To democratize PDF tools by making them free, accessible, and secure for everyone, 
                regardless of technical ability or financial resources.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {values.map((value, index) => (
                <Card key={index}>
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10">
                        <value.icon className="h-6 w-6 text-primary" />
                      </div>
                      <CardTitle className="text-lg">{value.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Our Teams</h2>
              <p className="text-lg text-muted-foreground">
                Dedicated professionals working to make your PDF experience seamless
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {team.map((member, index) => (
                <Card key={index} className="text-center">
                  <CardHeader>
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mx-auto mb-4">
                      <Users className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle>{member.name}</CardTitle>
                    <Badge variant="secondary">{member.role}</Badge>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{member.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-primary">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-primary-foreground mb-4">
              Join Millions of Satisfied Users
            </h2>
            <p className="text-lg text-primary-foreground/80 mb-8">
              Start using our free PDF tools today and discover why millions trust PineToolsHub 
              for their document needs.
            </p>
            <div className="flex items-center justify-center gap-4">
              <a href="/#all-tools" className="inline-flex items-center justify-center px-6 py-3 bg-white text-primary font-medium rounded-lg hover:bg-white/90 transition-colors">
                Explore All Tools
              </a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
