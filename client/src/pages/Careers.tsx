import { Layout } from "@/components/Layout";
import { SEOHead } from "@/components/SEOHead";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Briefcase, 
  MapPin, 
  Clock, 
  Users, 
  Heart,
  Zap,
  Globe,
  Coffee,
  ArrowRight,
  CheckCircle
} from "lucide-react";

export default function Careers() {
  const benefits = [
    { icon: Globe, title: "Remote First", description: "Work from anywhere in the world" },
    { icon: Clock, title: "Flexible Hours", description: "Set your own schedule" },
    { icon: Heart, title: "Health Benefits", description: "Comprehensive health coverage" },
    { icon: Zap, title: "Growth Opportunities", description: "Learn and grow with us" },
    { icon: Coffee, title: "Work-Life Balance", description: "Unlimited PTO policy" },
    { icon: Users, title: "Great Team", description: "Collaborate with talented people" },
  ];

  const openPositions = [
    {
      title: "Senior Frontend Developer",
      department: "Engineering",
      location: "Remote",
      type: "Full-time",
      description: "Build beautiful, performant user interfaces for our PDF tools platform."
    },
    {
      title: "Backend Engineer",
      department: "Engineering",
      location: "Remote",
      type: "Full-time",
      description: "Design and implement scalable APIs and PDF processing systems."
    },
    {
      title: "Product Designer",
      department: "Design",
      location: "Remote",
      type: "Full-time",
      description: "Create intuitive user experiences for our suite of PDF tools."
    },
    {
      title: "DevOps Engineer",
      department: "Infrastructure",
      location: "Remote",
      type: "Full-time",
      description: "Maintain and scale our cloud infrastructure for millions of users."
    },
    {
      title: "Customer Success Manager",
      department: "Support",
      location: "Remote",
      type: "Full-time",
      description: "Help our users succeed and gather insights to improve our products."
    },
    {
      title: "Content Marketing Specialist",
      department: "Marketing",
      location: "Remote",
      type: "Full-time",
      description: "Create engaging content to help users discover our PDF tools."
    },
  ];

  const values = [
    "User-first mindset in everything we build",
    "Transparency and open communication",
    "Continuous learning and improvement",
    "Respect for work-life balance",
    "Diversity and inclusion",
    "Environmental responsibility"
  ];

  return (
    <Layout>
      <SEOHead
        title="Careers at PineToolsHub - Join Our Team"
        description="Join the PineToolsHub team and help millions of users work with PDFs. We're hiring engineers, designers, and more. Remote-first culture with great benefits."
        keywords="careers, jobs, hiring, remote jobs, pdf company jobs, tech jobs, engineering jobs"
        canonicalUrl="https://pinetoolshub.com/careers"
      />

      <section className="py-16 md:py-20 bg-gradient-to-br from-primary/5 via-background to-accent/10">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4">Careers</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Join Our Mission
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8">
              Help millions of people work smarter with PDFs. We're building the future 
              of document processing and we'd love for you to be part of it.
            </p>
            <Button size="lg" asChild>
              <a href="#open-positions">
                View Open Positions
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-background border mb-3">
                  <benefit.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-sm mb-1">{benefit.title}</h3>
                <p className="text-xs text-muted-foreground">{benefit.description}</p>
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
                <h2 className="text-3xl font-bold mb-6">Why Work With Us?</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    At PineToolsHub, we're passionate about making document processing 
                    accessible to everyone. Our tools are used by millions of people 
                    worldwide, from students to Fortune 500 companies.
                  </p>
                  <p>
                    We believe in building great products while maintaining a healthy 
                    work-life balance. Our remote-first culture means you can work from 
                    anywhere, on your own schedule.
                  </p>
                  <p>
                    We're a small but mighty team, which means you'll have real impact 
                    on our products and company direction. Every voice matters here.
                  </p>
                </div>
              </div>
              <div>
                <Card>
                  <CardHeader>
                    <CardTitle>Our Values</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {values.map((value, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                          <span className="text-sm">{value}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="open-positions" className="py-16 md:py-20 bg-muted/30 scroll-mt-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Open Positions</h2>
              <p className="text-lg text-muted-foreground">
                We're always looking for talented people to join our team
              </p>
            </div>

            <div className="space-y-4">
              {openPositions.map((position, index) => (
                <Card key={index} className="hover-elevate">
                  <CardHeader>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <div>
                        <CardTitle className="text-lg mb-1">{position.title}</CardTitle>
                        <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Briefcase className="h-4 w-4" />
                            {position.department}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            {position.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {position.type}
                          </span>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        Apply Now
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{position.description}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <Card className="max-w-2xl mx-auto text-center bg-primary text-primary-foreground">
            <CardContent className="py-12">
              <h2 className="text-2xl font-bold mb-4">Don't See Your Role?</h2>
              <p className="text-primary-foreground/80 mb-6">
                We're always interested in meeting talented people. Send us your resume 
                and tell us how you'd like to contribute.
              </p>
              <Button variant="secondary" asChild>
                <a href="mailto:pineappletech.official@gmail.com">
                  Get In Touch
                </a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </Layout>
  );
}
