import { Link } from "wouter";
import { Layout } from "@/components/Layout";
import { SEOHead } from "@/components/SEOHead";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Calendar, 
  Clock, 
  ArrowRight,
  User,
  FileText,
  Shield,
  Zap,
  BookOpen
} from "lucide-react";

const blogPosts = [
  {
    id: "1",
    slug: "how-to-compress-pdf-files",
    title: "How to Compress PDF Files Without Losing Quality",
    excerpt: "Learn the best techniques to reduce PDF file size while maintaining document quality. Perfect for email attachments and web uploads.",
    category: "Tutorials",
    author: "PineToolsHub Team",
    readTime: 5,
    publishedAt: "2024-11-15",
    image: null,
    featured: true
  },
  {
    id: "2",
    slug: "pdf-security-best-practices",
    title: "PDF Security Best Practices: Protect Your Documents",
    excerpt: "Discover how to secure your PDF files with passwords, encryption, and redaction. Essential tips for protecting sensitive information.",
    category: "Security",
    author: "Security Team",
    readTime: 7,
    publishedAt: "2024-11-10",
    image: null,
    featured: true
  },
  {
    id: "3",
    slug: "merge-pdf-files-guide",
    title: "The Complete Guide to Merging PDF Files",
    excerpt: "Step-by-step instructions for combining multiple PDF documents into one. Tips for organizing pages and maintaining quality.",
    category: "Tutorials",
    author: "PineToolsHub Team",
    readTime: 4,
    publishedAt: "2024-11-05",
    image: null,
    featured: false
  },
  {
    id: "4",
    slug: "convert-images-to-pdf",
    title: "Convert Images to PDF: A Comprehensive Guide",
    excerpt: "Everything you need to know about converting JPG, PNG, and other image formats to PDF. Create professional documents from photos.",
    category: "Tutorials",
    author: "PineToolsHub Team",
    readTime: 6,
    publishedAt: "2024-10-28",
    image: null,
    featured: false
  },
  {
    id: "5",
    slug: "pdf-accessibility-guide",
    title: "Making PDFs Accessible: A Guide for Everyone",
    excerpt: "Learn how to create accessible PDF documents that everyone can read. Best practices for screen readers and assistive technologies.",
    category: "Accessibility",
    author: "PineToolsHub Team",
    readTime: 8,
    publishedAt: "2024-10-20",
    image: null,
    featured: false
  },
  {
    id: "6",
    slug: "electronic-signatures-explained",
    title: "Electronic Signatures Explained: Legal and Practical Aspects",
    excerpt: "Understanding electronic signatures, their legal validity, and how to add them to your PDF documents securely.",
    category: "Business",
    author: "Legal Team",
    readTime: 6,
    publishedAt: "2024-10-15",
    image: null,
    featured: false
  }
];

const categories = ["All", "Tutorials", "Security", "Business", "Accessibility"];

export default function Blog() {
  const featuredPosts = blogPosts.filter(post => post.featured);
  const regularPosts = blogPosts.filter(post => !post.featured);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Tutorials": return FileText;
      case "Security": return Shield;
      case "Business": return Zap;
      case "Accessibility": return BookOpen;
      default: return FileText;
    }
  };

  return (
    <Layout>
      <SEOHead
        title="Blog - PDF Tips, Tutorials & News | PineToolsHub"
        description="Discover PDF tips, tutorials, and best practices on the PineToolsHub blog. Learn how to work with PDFs more efficiently and securely."
        keywords="pdf blog, pdf tutorials, pdf tips, how to pdf, document management tips, pdf best practices, compress pdf tutorial"
        canonicalUrl="https://pinetoolshub.com/blog"
      />

      <section className="py-16 md:py-20 bg-gradient-to-br from-primary/5 via-background to-accent/10">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4">Blog</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              PDF Tips, Tutorials & Insights
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              Stay updated with the latest PDF tips, tutorials, and best practices. 
              Learn how to work with PDF documents more efficiently.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-4">
            {categories.map((category) => (
              <Button
                key={category}
                variant={category === "All" ? "default" : "outline"}
                size="sm"
                className="whitespace-nowrap"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {featuredPosts.length > 0 && (
        <section className="pb-12">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold mb-6">Featured Articles</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {featuredPosts.map((post) => {
                const CategoryIcon = getCategoryIcon(post.category);
                return (
                  <Card key={post.id} className="overflow-hidden hover-elevate">
                    <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                      <CategoryIcon className="h-12 w-12 text-primary/50" />
                    </div>
                    <CardHeader>
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="secondary">{post.category}</Badge>
                        <span className="text-sm text-muted-foreground flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {post.readTime} min read
                        </span>
                      </div>
                      <CardTitle className="text-xl line-clamp-2">
                        <Link href={`/blog/${post.slug}`} className="hover:text-primary transition-colors">
                          {post.title}
                        </Link>
                      </CardTitle>
                      <CardDescription className="line-clamp-2">
                        {post.excerpt}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <User className="h-4 w-4" />
                          <span>{post.author}</span>
                        </div>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Calendar className="h-4 w-4" />
                          <span>{new Date(post.publishedAt).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-6">All Articles</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {regularPosts.map((post) => {
              const CategoryIcon = getCategoryIcon(post.category);
              return (
                <Card key={post.id} className="hover-elevate">
                  <div className="aspect-video bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center">
                    <CategoryIcon className="h-10 w-10 text-muted-foreground/50" />
                  </div>
                  <CardHeader>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="outline" className="text-xs">{post.category}</Badge>
                      <span className="text-xs text-muted-foreground">
                        {post.readTime} min
                      </span>
                    </div>
                    <CardTitle className="text-lg line-clamp-2">
                      <Link href={`/blog/${post.slug}`} className="hover:text-primary transition-colors">
                        {post.title}
                      </Link>
                    </CardTitle>
                    <CardDescription className="text-sm line-clamp-2">
                      {post.excerpt}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Calendar className="h-3 w-3" />
                      <span>{new Date(post.publishedAt).toLocaleDateString()}</span>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Button variant="outline" size="lg">
              Load More Articles
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <Card className="bg-primary text-primary-foreground">
            <CardContent className="py-12">
              <div className="max-w-2xl mx-auto text-center">
                <h2 className="text-2xl md:text-3xl font-bold mb-4">
                  Stay Updated with Our Newsletter
                </h2>
                <p className="text-primary-foreground/80 mb-6">
                  Get the latest PDF tips, tutorials, and product updates delivered to your inbox.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 px-4 py-2 rounded-lg text-foreground bg-background"
                  />
                  <Button variant="secondary">Subscribe</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </Layout>
  );
}
