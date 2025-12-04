import { Layout } from "@/components/Layout";
import { SEOHead } from "@/components/SEOHead";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, Lock, Eye, Trash2 } from "lucide-react";

export default function Privacy() {
  const sections = [
    {
      title: "1. Information We Collect",
      content: `
        <h3>1.1 Information You Provide</h3>
        <p>When you use PineToolsHub, we may collect the following information:</p>
        <ul>
          <li><strong>Account Information:</strong> If you create an account, we collect your email address and profile information from your authentication provider.</li>
          <li><strong>Contact Information:</strong> When you contact us, we collect your name, email address, and message content.</li>
          <li><strong>Newsletter Subscription:</strong> If you subscribe to our newsletter, we collect your email address.</li>
        </ul>
        
        <h3>1.2 Files You Upload</h3>
        <p>When you use our PDF tools, you upload files for processing. These files are:</p>
        <ul>
          <li>Processed temporarily on our servers</li>
          <li>Automatically deleted after processing or within 1 hour</li>
          <li>Never stored permanently unless you have an account and choose to save them</li>
        </ul>
        
        <h3>1.3 Automatically Collected Information</h3>
        <p>We automatically collect certain information when you visit our website:</p>
        <ul>
          <li>IP address and approximate location</li>
          <li>Browser type and operating system</li>
          <li>Pages visited and time spent</li>
          <li>Referring website</li>
        </ul>
      `
    },
    {
      title: "2. How We Use Your Information",
      content: `
        <p>We use the information we collect to:</p>
        <ul>
          <li>Provide and improve our PDF processing services</li>
          <li>Respond to your inquiries and support requests</li>
          <li>Send you newsletters and updates (if subscribed)</li>
          <li>Analyze website usage to improve user experience</li>
          <li>Detect and prevent fraud and abuse</li>
          <li>Comply with legal obligations</li>
        </ul>
      `
    },
    {
      title: "3. Data Security",
      content: `
        <p>We take the security of your data seriously and implement various measures:</p>
        <ul>
          <li><strong>Encryption:</strong> All data transfers are encrypted using SSL/TLS</li>
          <li><strong>Secure Processing:</strong> Files are processed in isolated environments</li>
          <li><strong>Automatic Deletion:</strong> Uploaded files are deleted within 1 hour of processing</li>
          <li><strong>Access Controls:</strong> Only authorized personnel can access our systems</li>
          <li><strong>Regular Audits:</strong> We conduct regular security assessments</li>
        </ul>
      `
    },
    {
      title: "4. Data Sharing",
      content: `
        <p>We do not sell your personal information. We may share your information only in these circumstances:</p>
        <ul>
          <li><strong>Service Providers:</strong> With trusted third parties who help us operate our services (hosting, analytics)</li>
          <li><strong>Legal Requirements:</strong> When required by law or to protect our rights</li>
          <li><strong>Business Transfers:</strong> In connection with a merger or acquisition</li>
        </ul>
      `
    },
    {
      title: "5. Your Rights",
      content: `
        <p>You have the following rights regarding your personal data:</p>
        <ul>
          <li><strong>Access:</strong> Request a copy of your personal data</li>
          <li><strong>Correction:</strong> Request correction of inaccurate data</li>
          <li><strong>Deletion:</strong> Request deletion of your personal data</li>
          <li><strong>Opt-out:</strong> Unsubscribe from marketing communications</li>
          <li><strong>Data Portability:</strong> Request your data in a portable format</li>
        </ul>
        <p>To exercise these rights, contact us at pineappletech.official@gmail.com</p>
      `
    },
    {
      title: "6. Cookies",
      content: `
        <p>We use cookies and similar technologies to:</p>
        <ul>
          <li>Remember your preferences and settings</li>
          <li>Understand how you use our website</li>
          <li>Improve our services based on this information</li>
        </ul>
        <p>You can control cookies through your browser settings. See our <a href="/cookies" class="text-primary hover:underline">Cookie Policy</a> for more details.</p>
      `
    },
    {
      title: "7. Children's Privacy",
      content: `
        <p>Our services are not directed to children under 13. We do not knowingly collect personal information from children. If you believe we have collected information from a child, please contact us immediately.</p>
      `
    },
    {
      title: "8. Changes to This Policy",
      content: `
        <p>We may update this Privacy Policy from time to time. We will notify you of significant changes by posting the new policy on this page and updating the "Last Updated" date.</p>
      `
    },
    {
      title: "9. Contact Us",
      content: `
        <p>If you have questions about this Privacy Policy, please contact us at:</p>
        <ul>
          <li>Email: pineappletech.official@gmail.com</li>
          <li>Contact Form: <a href="/contact" class="text-primary hover:underline">Contact Page</a></li>
        </ul>
      `
    }
  ];

  const highlights = [
    { icon: Shield, title: "SSL Encrypted", description: "All data transfers are secure" },
    { icon: Lock, title: "Password Protected", description: "Your account is secure" },
    { icon: Trash2, title: "Auto-Delete", description: "Files deleted after processing" },
    { icon: Eye, title: "No Tracking", description: "Minimal data collection" },
  ];

  return (
    <Layout>
      <SEOHead
        title="Privacy Policy - Your Data Security | PineToolsHub"
        description="Learn how PineToolsHub protects your privacy and handles your data. We prioritize security and transparency in all our PDF processing services."
        keywords="privacy policy, data protection, gdpr, file security, pdf privacy, data security"
        canonicalUrl="https://pinetoolshub.com/privacy"
      />

      <section className="py-16 md:py-20 bg-gradient-to-br from-primary/5 via-background to-accent/10">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4">Legal</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Privacy Policy
            </h1>
            <p className="text-lg text-muted-foreground">
              Last updated: December 2024
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((item, index) => (
              <Card key={index}>
                <CardContent className="pt-6 text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 mb-4">
                    <item.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="lead">
                At PineToolsHub, we are committed to protecting your privacy. This Privacy Policy 
                explains how we collect, use, and safeguard your information when you use our 
                PDF tools and services.
              </p>

              {sections.map((section, index) => (
                <div key={index} className="mb-8">
                  <h2>{section.title}</h2>
                  <div dangerouslySetInnerHTML={{ __html: section.content }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
