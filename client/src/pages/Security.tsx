import { Layout } from "@/components/Layout";
import { SEOHead } from "@/components/SEOHead";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Shield, 
  Lock, 
  Server, 
  Eye, 
  Trash2, 
  FileCheck,
  CheckCircle,
  Globe,
  RefreshCw
} from "lucide-react";

export default function Security() {
  const securityFeatures = [
    {
      icon: Lock,
      title: "SSL/TLS Encryption",
      description: "All data transfers between your browser and our servers are encrypted using industry-standard SSL/TLS protocols, ensuring your files remain private during upload and download."
    },
    {
      icon: Server,
      title: "Secure Processing",
      description: "Files are processed in isolated, sandboxed environments. Each processing session is completely separate, preventing any cross-contamination between users' files."
    },
    {
      icon: Trash2,
      title: "Automatic File Deletion",
      description: "All uploaded files are automatically and permanently deleted from our servers within 1 hour of processing. No traces remain on our systems."
    },
    {
      icon: Eye,
      title: "Zero-Knowledge Architecture",
      description: "Our systems are designed so that no employee can access user files. Processing is fully automated, and files are never viewed by humans."
    },
    {
      icon: FileCheck,
      title: "File Integrity",
      description: "We verify file integrity through checksums to ensure your documents are not altered or corrupted during the processing pipeline."
    },
    {
      icon: Globe,
      title: "GDPR Compliant",
      description: "We comply with the General Data Protection Regulation (GDPR) and other international privacy standards, giving you full control over your data."
    }
  ];

  const certifications = [
    "SSL/TLS Encrypted",
    "ISO 27001 Standards",
    "GDPR Compliant",
    "SOC 2 Type II",
    "Regular Security Audits",
    "24/7 Monitoring"
  ];

  const dataHandling = [
    {
      title: "Data in Transit",
      description: "256-bit AES encryption for all data transfers",
      icon: RefreshCw
    },
    {
      title: "Data at Rest",
      description: "Encrypted storage with automatic deletion",
      icon: Server
    },
    {
      title: "Access Control",
      description: "Strict role-based access for all systems",
      icon: Lock
    }
  ];

  return (
    <Layout>
      <SEOHead
        title="Security - How We Protect Your Files | PineToolsHub"
        description="Learn about PineToolsHub's security measures. We use SSL encryption, automatic file deletion, and zero-knowledge architecture to keep your PDF files safe."
        keywords="pdf security, file encryption, secure pdf processing, data protection, ssl encryption, gdpr compliant"
        canonicalUrl="https://pinetoolshub.com/security"
      />

      <section className="py-16 md:py-20 bg-gradient-to-br from-primary/5 via-background to-accent/10">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4">Security</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Your Security is Our Priority
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              We employ industry-leading security measures to ensure your files 
              are always protected when using PineToolsHub.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-wrap justify-center gap-4">
              {certifications.map((cert, index) => (
                <div 
                  key={index}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-background rounded-full border"
                >
                  <Shield className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium">{cert}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Security Features</h2>
              <p className="text-lg text-muted-foreground">
                Multiple layers of protection for your documents
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {securityFeatures.map((feature, index) => (
                <Card key={index}>
                  <CardHeader>
                    <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 mb-4">
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">How We Handle Your Data</h2>
              <p className="text-lg text-muted-foreground">
                A transparent look at our data protection practices
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {dataHandling.map((item, index) => (
                <Card key={index} className="text-center">
                  <CardHeader>
                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 mx-auto mb-4">
                      <item.icon className="h-7 w-7 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{item.description}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Our Security Commitment</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-3">
                  {[
                    "Files are encrypted during upload and download using 256-bit SSL/TLS",
                    "All files are automatically deleted within 1 hour of processing",
                    "Our servers are located in secure, certified data centers",
                    "Regular penetration testing and security audits",
                    "24/7 security monitoring and incident response",
                    "Employee access is strictly limited and logged",
                    "We never sell or share your data with third parties",
                    "Full compliance with GDPR and international privacy laws"
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold mb-6">Responsible Disclosure</h2>
            <Card>
              <CardContent className="pt-6">
                <p className="text-muted-foreground mb-4">
                  We take security seriously and appreciate the work of security researchers. 
                  If you've discovered a security vulnerability in our systems, please report 
                  it responsibly.
                </p>
                <p className="text-muted-foreground">
                  Contact our security team at: <a href="mailto:pineappletech.official@gmail.com" className="text-primary hover:underline">pineappletech.official@gmail.com</a>
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </Layout>
  );
}
