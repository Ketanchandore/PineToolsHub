import { Link } from "wouter";
import { Layout } from "@/components/Layout";
import { SEOHead, generateOrganizationStructuredData } from "@/components/SEOHead";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  FileText, 
  Zap, 
  Shield, 
  Download,
  ArrowRight,
  CheckCircle,
  Users,
  Clock,
  LayoutGrid,
  ArrowRightCircle,
  ArrowLeftCircle,
  Edit,
  Combine,
  Scissors,
  Trash2,
  FileOutput,
  RotateCw,
  Hash,
  Stamp,
  Crop,
  Minimize2,
  Wrench,
  ScanText,
  Image,
  Table,
  Globe,
  ImageDown,
  FileType,
  MonitorPlay,
  Sheet,
  Archive,
  Unlock,
  Lock,
  PenTool,
  EyeOff,
  GitCompare,
  Presentation
} from "lucide-react";
import { toolCategories, pdfTools } from "@/lib/pdfTools";
import { useAuth } from "@/hooks/useAuth";

const iconMap: Record<string, typeof FileText> = {
  Combine, Scissors, Trash2, FileOutput, LayoutGrid, RotateCw, Hash, Stamp, Crop,
  Minimize2, Wrench, ScanText, Image, FileText, Presentation, Table, Globe,
  ImageDown, FileType, MonitorPlay, Sheet, Archive, Unlock, Lock, PenTool,
  EyeOff, GitCompare, Edit, Zap, ArrowRightCircle, ArrowLeftCircle, Shield
};

const categoryIcons: Record<string, typeof LayoutGrid> = {
  organize: LayoutGrid,
  optimize: Zap,
  "convert-to-pdf": ArrowRightCircle,
  "convert-from-pdf": ArrowLeftCircle,
  security: Shield,
  edit: Edit
};

export default function Home() {
  const { isAuthenticated, user } = useAuth();

  const stats = [
    { icon: Users, value: "10M+", label: "Happy Users" },
    { icon: FileText, value: "50M+", label: "Files Processed" },
    { icon: Clock, value: "24/7", label: "Available" },
    { icon: Shield, value: "100%", label: "Secure" },
  ];

  const features = [
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Process your PDF files in seconds with our optimized tools. No waiting, no delays."
    },
    {
      icon: Shield,
      title: "100% Secure",
      description: "Your files are encrypted and automatically deleted after processing. Your privacy is our priority."
    },
    {
      icon: Download,
      title: "Free to Use",
      description: "All our basic PDF tools are completely free. No hidden costs, no registration required."
    },
  ];

  return (
    <Layout>
      <SEOHead
        title="PineToolsHub - Free Online PDF Tools | Merge, Split, Compress, Convert PDFs"
        description="Free online PDF tools to merge, split, compress, convert, edit, and secure your PDF files. No installation required. Fast, secure, and easy to use. Join millions of users worldwide."
        keywords="pdf tools, merge pdf, split pdf, compress pdf, convert pdf, pdf editor, free pdf tools, online pdf, pdf converter, pdf merger, pdf splitter"
        canonicalUrl="https://pinetoolshub.com"
        structuredData={generateOrganizationStructuredData()}
      />

      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/10">
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        <div className="container mx-auto px-4 py-16 md:py-24 lg:py-32">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <Badge variant="secondary" className="px-4 py-1.5">
              Trusted by millions worldwide
            </Badge>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              Professional{" "}
              <span className="text-primary">PDF Tools</span>{" "}
              for Every Need
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Merge, split, compress, convert, edit, and secure your PDF files online for free. 
              Fast, secure, and incredibly easy to use. No software installation required.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Button size="lg" asChild data-testid="button-get-started">
                <a href="#all-tools">
                  Get Started Free
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild data-testid="button-browse-tools">
                <Link href="#all-tools">Browse All Tools</Link>
              </Button>
            </div>
            
            <div className="flex flex-wrap items-center justify-center gap-6 pt-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-primary" />
                <span>No installation</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-primary" />
                <span>100% Secure</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-primary" />
                <span>Free to use</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 mb-3">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
                <div className="text-2xl md:text-3xl font-bold">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="all-tools" className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              All PDF Tools You Need
            </h2>
            <p className="text-lg text-muted-foreground">
              Choose from our comprehensive collection of PDF tools. Every tool is free, 
              secure, and works directly in your browser.
            </p>
          </div>

          <div className="space-y-16">
            {toolCategories.map((category) => {
              const CategoryIcon = categoryIcons[category.id] || LayoutGrid;
              return (
                <div key={category.id} id={category.id} className="scroll-mt-20">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10">
                      <CategoryIcon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl md:text-2xl font-semibold">{category.name}</h3>
                      <p className="text-sm text-muted-foreground">{category.description}</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {category.tools.map((tool) => {
                      const ToolIcon = iconMap[tool.icon] || FileText;
                      return (
                        <Link key={tool.id} href={`/tools/${tool.slug}`}>
                          <Card className="h-full hover-elevate cursor-pointer transition-all duration-200 group">
                            <CardHeader className="pb-2">
                              <div className="flex items-start gap-3">
                                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                                  <ToolIcon className="h-5 w-5 text-primary" />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <CardTitle className="text-base font-semibold" data-testid={`tool-card-${tool.slug}`}>
                                    {tool.name}
                                  </CardTitle>
                                </div>
                              </div>
                            </CardHeader>
                            <CardContent>
                              <CardDescription className="text-sm line-clamp-2">
                                {tool.shortDescription}
                              </CardDescription>
                            </CardContent>
                          </Card>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose PineToolsHub?
            </h2>
            <p className="text-lg text-muted-foreground">
              We provide the best PDF tools with the highest quality and security standards.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center">
                <CardHeader>
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 mx-auto mb-4">
                    <feature.icon className="h-7 w-7 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                How It Works
              </h2>
              <p className="text-lg text-muted-foreground">
                Using our PDF tools is simple and straightforward
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                { step: "1", title: "Upload Your File", description: "Select or drag and drop your PDF file to our tool" },
                { step: "2", title: "Process", description: "Our tool processes your file instantly and securely" },
                { step: "3", title: "Download", description: "Download your processed file immediately" },
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground font-bold text-xl mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-primary">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-lg text-primary-foreground/80 mb-8">
              Join millions of users who trust PineToolsHub for their PDF needs. 
              No registration required - start using our tools right away!
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" variant="secondary" asChild>
                <a href="#all-tools">
                  Explore All Tools
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
              {!isAuthenticated && (
                <Button size="lg" variant="outline" className="bg-transparent text-primary-foreground border-primary-foreground/50 hover:bg-primary-foreground/10" asChild>
                  <a href="/api/login">Create Free Account</a>
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-lg text-muted-foreground">
                Have questions? We've got answers.
              </p>
            </div>

            <div className="space-y-6">
              {[
                {
                  q: "Is PineToolsHub completely free to use?",
                  a: "Yes! All our basic PDF tools are completely free to use. No hidden costs, no registration required for most tools."
                },
                {
                  q: "Are my files secure?",
                  a: "Absolutely. We use SSL encryption for all file transfers. Your files are processed securely and automatically deleted from our servers after processing."
                },
                {
                  q: "Do I need to install any software?",
                  a: "No installation required! All our tools work directly in your browser. Simply upload your file, process it, and download the result."
                },
                {
                  q: "What file size limits are there?",
                  a: "Free users can process files up to 100MB. For larger files, consider creating a free account for increased limits."
                },
                {
                  q: "Can I use PineToolsHub on mobile devices?",
                  a: "Yes! Our tools are fully responsive and work on smartphones, tablets, and desktop computers."
                },
              ].map((faq, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-lg">{faq.q}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{faq.a}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
