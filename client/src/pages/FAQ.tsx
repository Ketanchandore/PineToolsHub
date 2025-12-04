import { Layout } from "@/components/Layout";
import { SEOHead, generateFAQStructuredData } from "@/components/SEOHead";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Link } from "wouter";
import { 
  HelpCircle, 
  FileText, 
  Shield, 
  CreditCard, 
  Settings,
  MessageSquare
} from "lucide-react";

const faqCategories = [
  {
    id: "general",
    name: "General Questions",
    icon: HelpCircle,
    faqs: [
      {
        question: "What is PineToolsHub?",
        answer: "PineToolsHub is a free online platform offering 25+ PDF tools for merging, splitting, compressing, converting, and editing PDF files. Our tools work directly in your browser without requiring any software installation."
      },
      {
        question: "Is PineToolsHub completely free to use?",
        answer: "Yes! Our basic PDF tools are completely free to use. No registration is required for most features. We offer premium plans with additional features and higher limits for power users."
      },
      {
        question: "Do I need to create an account?",
        answer: "No, you can use most of our tools without creating an account. However, creating a free account gives you benefits like processing history, higher file limits, and saved preferences."
      },
      {
        question: "What devices and browsers are supported?",
        answer: "PineToolsHub works on all modern browsers (Chrome, Firefox, Safari, Edge) and devices (desktop, tablet, mobile). No plugins or downloads required."
      },
      {
        question: "How accurate are your conversion tools?",
        answer: "Our conversion tools maintain high accuracy in preserving formatting, fonts, and layouts. However, complex documents may require minor adjustments after conversion."
      }
    ]
  },
  {
    id: "pdf-tools",
    name: "PDF Tools",
    icon: FileText,
    faqs: [
      {
        question: "What's the maximum file size I can upload?",
        answer: "Free users can upload files up to 100MB. Premium users enjoy higher limits up to 500MB per file."
      },
      {
        question: "How many files can I process at once?",
        answer: "For merging PDFs, you can combine up to 20 files at once. Other tools typically work with one file at a time for optimal processing."
      },
      {
        question: "Can I convert scanned PDFs to text?",
        answer: "Yes! Our OCR (Optical Character Recognition) tool can extract text from scanned documents, making them searchable and editable."
      },
      {
        question: "What file formats can I convert to/from PDF?",
        answer: "We support conversions including Word (DOC/DOCX), Excel (XLS/XLSX), PowerPoint (PPT/PPTX), images (JPG, PNG), and HTML. PDF/A archival format is also available."
      },
      {
        question: "How does PDF compression work?",
        answer: "Our compression algorithm optimizes images and removes redundant data while maintaining readable quality. You can choose between low, medium, and high compression levels."
      }
    ]
  },
  {
    id: "security",
    name: "Security & Privacy",
    icon: Shield,
    faqs: [
      {
        question: "Are my files secure?",
        answer: "Absolutely. All file uploads use SSL encryption. Files are processed in isolated environments and automatically deleted from our servers within 1 hour of processing."
      },
      {
        question: "Do you store my uploaded files?",
        answer: "No. Files are processed temporarily and automatically deleted after processing or within 1 hour. We never permanently store your documents unless you have an account and choose to save them."
      },
      {
        question: "Can PineToolsHub employees see my files?",
        answer: "No. Our systems are fully automated, and no employee has access to user-uploaded files. Processing happens in secure, isolated environments."
      },
      {
        question: "Is PineToolsHub GDPR compliant?",
        answer: "Yes, we comply with GDPR and other privacy regulations. You can read our full Privacy Policy for details on how we handle your data."
      },
      {
        question: "How do I protect my PDF with a password?",
        answer: "Use our 'Protect PDF' tool to add password encryption. You can set both an open password (required to view) and a permissions password (for editing/printing control)."
      }
    ]
  },
  {
    id: "account",
    name: "Account & Billing",
    icon: CreditCard,
    faqs: [
      {
        question: "How do I create an account?",
        answer: "Click the 'Log in' button and sign in with your Google, GitHub, or email account. Account creation is instant and free."
      },
      {
        question: "Can I delete my account?",
        answer: "Yes, you can request account deletion by contacting our support team. All your data will be permanently removed within 30 days."
      },
      {
        question: "What payment methods do you accept?",
        answer: "We accept major credit cards (Visa, MasterCard, American Express), PayPal, and other regional payment methods depending on your location."
      },
      {
        question: "Can I get a refund?",
        answer: "Yes, we offer a 30-day money-back guarantee for premium subscriptions. Contact our support team for refund requests."
      },
      {
        question: "How do I cancel my subscription?",
        answer: "You can cancel your subscription anytime from your account settings. You'll continue to have premium access until the end of your billing period."
      }
    ]
  },
  {
    id: "technical",
    name: "Technical Issues",
    icon: Settings,
    faqs: [
      {
        question: "Why is my file upload failing?",
        answer: "Common causes include file size exceeding limits, unsupported file format, or slow internet connection. Try compressing your file or checking your internet connection."
      },
      {
        question: "The processing seems stuck. What should I do?",
        answer: "Large files may take longer to process. If it's been more than 5 minutes, try refreshing the page and re-uploading. If the issue persists, contact support."
      },
      {
        question: "My converted file looks different from the original.",
        answer: "Complex formatting may not convert perfectly. For best results, use standard fonts and simple layouts in your source documents."
      },
      {
        question: "Can I use PineToolsHub offline?",
        answer: "No, our tools require an internet connection as processing happens on our secure servers. This ensures the best performance and security."
      },
      {
        question: "Which browsers work best with PineToolsHub?",
        answer: "We recommend the latest versions of Chrome, Firefox, Safari, or Edge for the best experience. Older browsers may have compatibility issues."
      }
    ]
  }
];

const allFaqs = faqCategories.flatMap(cat => cat.faqs);

export default function FAQ() {
  return (
    <Layout>
      <SEOHead
        title="FAQ - Frequently Asked Questions | PineToolsHub"
        description="Find answers to common questions about PineToolsHub PDF tools. Learn about file limits, security, pricing, and how to use our free online PDF processing services."
        keywords="faq, frequently asked questions, pdf tools help, pdf questions, how to use pdf tools, pdf support"
        canonicalUrl="https://pinetoolshub.com/faq"
        structuredData={generateFAQStructuredData(allFaqs)}
      />

      <section className="py-16 md:py-20 bg-gradient-to-br from-primary/5 via-background to-accent/10">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4">Support</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Frequently Asked Questions
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              Find quick answers to common questions about our PDF tools and services.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-4 justify-center">
            {faqCategories.map((category) => (
              <a
                key={category.id}
                href={`#${category.id}`}
                className="inline-flex items-center gap-2 px-4 py-2 bg-background rounded-lg border hover:border-primary transition-colors"
              >
                <category.icon className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium">{category.name}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-12">
            {faqCategories.map((category) => (
              <div key={category.id} id={category.id} className="scroll-mt-20">
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10">
                    <category.icon className="h-5 w-5 text-primary" />
                  </div>
                  <h2 className="text-2xl font-bold">{category.name}</h2>
                </div>
                
                <Accordion type="single" collapsible className="space-y-2">
                  {category.faqs.map((faq, index) => (
                    <AccordionItem 
                      key={index} 
                      value={`${category.id}-${index}`}
                      className="bg-background rounded-lg border px-4"
                    >
                      <AccordionTrigger className="text-left font-medium py-4 hover:no-underline">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground pb-4">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <Card className="max-w-2xl mx-auto text-center">
            <CardHeader>
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 mx-auto mb-4">
                <MessageSquare className="h-7 w-7 text-primary" />
              </div>
              <CardTitle className="text-2xl">Still Have Questions?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                Can't find the answer you're looking for? Our support team is here to help.
              </p>
              <Button asChild>
                <Link href="/contact">Contact Support</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </Layout>
  );
}
