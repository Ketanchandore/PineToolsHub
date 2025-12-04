import { Layout } from "@/components/Layout";
import { SEOHead } from "@/components/SEOHead";
import { Badge } from "@/components/ui/badge";

export default function Terms() {
  const sections = [
    {
      title: "1. Acceptance of Terms",
      content: `
        <p>By accessing or using PineToolsHub ("the Service"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, please do not use our Service.</p>
        <p>We reserve the right to modify these Terms at any time. Continued use of the Service after changes constitutes acceptance of the modified Terms.</p>
      `
    },
    {
      title: "2. Description of Service",
      content: `
        <p>PineToolsHub provides online PDF processing tools including but not limited to:</p>
        <ul>
          <li>PDF merging, splitting, and organizing</li>
          <li>PDF compression and optimization</li>
          <li>Format conversion (PDF to/from various formats)</li>
          <li>PDF security features (encryption, signing, redaction)</li>
          <li>PDF editing and annotation</li>
        </ul>
        <p>The Service is provided "as is" and "as available" without warranties of any kind.</p>
      `
    },
    {
      title: "3. User Accounts",
      content: `
        <p>Some features may require creating an account. You agree to:</p>
        <ul>
          <li>Provide accurate and complete information</li>
          <li>Maintain the security of your account credentials</li>
          <li>Notify us immediately of any unauthorized access</li>
          <li>Be responsible for all activities under your account</li>
        </ul>
      `
    },
    {
      title: "4. Acceptable Use",
      content: `
        <p>You agree not to use the Service to:</p>
        <ul>
          <li>Upload or process illegal content</li>
          <li>Infringe on intellectual property rights</li>
          <li>Distribute malware or harmful code</li>
          <li>Attempt to gain unauthorized access to our systems</li>
          <li>Use automated tools to abuse our services</li>
          <li>Violate any applicable laws or regulations</li>
        </ul>
      `
    },
    {
      title: "5. File Processing",
      content: `
        <p>When using our PDF tools:</p>
        <ul>
          <li>Files are processed temporarily on our servers</li>
          <li>Files are automatically deleted after processing or within 1 hour</li>
          <li>We do not claim ownership of your files</li>
          <li>You retain all rights to your content</li>
        </ul>
        <p>You are responsible for maintaining backups of your original files.</p>
      `
    },
    {
      title: "6. Intellectual Property",
      content: `
        <p>The Service, including its design, features, and content, is protected by intellectual property laws. You may not:</p>
        <ul>
          <li>Copy, modify, or distribute our software</li>
          <li>Reverse engineer our tools</li>
          <li>Remove copyright or trademark notices</li>
          <li>Use our branding without permission</li>
        </ul>
      `
    },
    {
      title: "7. Free and Premium Services",
      content: `
        <p>We offer both free and premium tiers of service:</p>
        <ul>
          <li>Free users have access to basic features with usage limits</li>
          <li>Premium users enjoy enhanced features and higher limits</li>
          <li>We reserve the right to modify features and pricing</li>
          <li>Premium subscriptions are billed as specified at purchase</li>
        </ul>
      `
    },
    {
      title: "8. Limitation of Liability",
      content: `
        <p>To the maximum extent permitted by law:</p>
        <ul>
          <li>We are not liable for any indirect, incidental, or consequential damages</li>
          <li>We are not responsible for data loss or corruption</li>
          <li>Our total liability shall not exceed the amount paid for the Service</li>
          <li>We do not guarantee uninterrupted or error-free service</li>
        </ul>
      `
    },
    {
      title: "9. Indemnification",
      content: `
        <p>You agree to indemnify and hold harmless PineToolsHub, its officers, directors, employees, and agents from any claims, damages, or expenses arising from:</p>
        <ul>
          <li>Your use of the Service</li>
          <li>Your violation of these Terms</li>
          <li>Your violation of any third-party rights</li>
        </ul>
      `
    },
    {
      title: "10. Termination",
      content: `
        <p>We may terminate or suspend your access to the Service:</p>
        <ul>
          <li>For violation of these Terms</li>
          <li>For illegal or fraudulent activity</li>
          <li>At our sole discretion with or without notice</li>
        </ul>
        <p>Upon termination, your right to use the Service ceases immediately.</p>
      `
    },
    {
      title: "11. Governing Law",
      content: `
        <p>These Terms are governed by the laws of the jurisdiction where PineToolsHub operates, without regard to conflict of law principles. Any disputes shall be resolved in the courts of that jurisdiction.</p>
      `
    },
    {
      title: "12. Contact Information",
      content: `
        <p>For questions about these Terms, please contact us at:</p>
        <ul>
          <li>Email: pineappletech.official@gmail.com</li>
          <li>Contact Form: <a href="/contact" class="text-primary hover:underline">Contact Page</a></li>
        </ul>
      `
    }
  ];

  return (
    <Layout>
      <SEOHead
        title="Terms of Service - Legal Agreement | PineToolsHub"
        description="Read the Terms of Service for using PineToolsHub PDF tools. Understand your rights and responsibilities when using our online PDF processing services."
        keywords="terms of service, terms and conditions, user agreement, legal terms, pdf tools terms"
        canonicalUrl="https://pinetoolshub.com/terms"
      />

      <section className="py-16 md:py-20 bg-gradient-to-br from-primary/5 via-background to-accent/10">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4">Legal</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Terms of Service
            </h1>
            <p className="text-lg text-muted-foreground">
              Last updated: December 2024
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="lead">
                Welcome to PineToolsHub. These Terms of Service govern your use of our website 
                and PDF processing services. Please read them carefully before using our Service.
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
