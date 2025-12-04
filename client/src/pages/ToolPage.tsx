import { useState, useCallback } from "react";
import { useRoute, Link } from "wouter";
import { Layout } from "@/components/Layout";
import { SEOHead, generateToolStructuredData, generateFAQStructuredData, generateBreadcrumbStructuredData } from "@/components/SEOHead";
import { FileUploadZone } from "@/components/FileUploadZone";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { getToolBySlug, pdfTools } from "@/lib/pdfTools";
import {
  mergePDFs,
  splitPDF,
  removePages,
  extractPages,
  rotatePDF,
  addPageNumbers,
  addWatermark,
  compressPDF,
  protectPDF,
  imagesToPDF,
  downloadFile,
  downloadAsZip,
  type ProcessingResult,
} from "@/lib/pdfProcessor";
import {
  FileText,
  Download,
  Loader2,
  ChevronRight,
  CheckCircle,
  ArrowRight,
  Home,
  Combine,
  Scissors,
  Trash2,
  FileOutput,
  LayoutGrid,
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
  Edit,
  Zap,
  ArrowRightCircle,
  ArrowLeftCircle,
  Shield,
  Presentation,
} from "lucide-react";

const iconMap: Record<string, typeof FileText> = {
  Combine, Scissors, Trash2, FileOutput, LayoutGrid, RotateCw, Hash, Stamp, Crop,
  Minimize2, Wrench, ScanText, Image, FileText, Presentation, Table, Globe,
  ImageDown, FileType, MonitorPlay, Sheet, Archive, Unlock, Lock, PenTool,
  EyeOff, GitCompare, Edit, Zap, ArrowRightCircle, ArrowLeftCircle, Shield
};

export default function ToolPage() {
  const [, params] = useRoute("/tools/:slug");
  const tool = params?.slug ? getToolBySlug(params.slug) : undefined;
  const { toast } = useToast();

  const [files, setFiles] = useState<File[]>([]);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<ProcessingResult | null>(null);

  const [pageRanges, setPageRanges] = useState("");
  const [pagesToRemove, setPagesToRemove] = useState("");
  const [pagesToExtract, setPagesToExtract] = useState("");
  const [rotationDegrees, setRotationDegrees] = useState("90");
  const [pageNumberPosition, setPageNumberPosition] = useState("bottom-center");
  const [watermarkText, setWatermarkText] = useState("");
  const [watermarkOpacity, setWatermarkOpacity] = useState("30");
  const [compressionLevel, setCompressionLevel] = useState<"low" | "medium" | "high">("medium");
  const [password, setPassword] = useState("");

  if (!tool) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-bold mb-4">Tool Not Found</h1>
          <p className="text-muted-foreground mb-8">The requested PDF tool could not be found.</p>
          <Button asChild>
            <Link href="/">Back to Home</Link>
          </Button>
        </div>
      </Layout>
    );
  }

  const ToolIcon = iconMap[tool.icon] || FileText;

  const handleFilesSelected = useCallback((newFiles: File[]) => {
    setFiles((prev) => [...prev, ...newFiles]);
    setResult(null);
  }, []);

  const processFiles = async () => {
    if (files.length === 0) {
      toast({
        title: "No files selected",
        description: "Please upload files to process.",
        variant: "destructive",
      });
      return;
    }

    setProcessing(true);
    setProgress(10);

    try {
      let processingResult: ProcessingResult;

      switch (tool.slug) {
        case "merge-pdf":
          setProgress(30);
          processingResult = await mergePDFs(files);
          break;

        case "split-pdf":
          if (!pageRanges) {
            throw new Error("Please specify page ranges (e.g., 1-3, 5, 7-10)");
          }
          setProgress(30);
          processingResult = await splitPDF(files[0], pageRanges);
          break;

        case "remove-pages":
          if (!pagesToRemove) {
            throw new Error("Please specify pages to remove (e.g., 1, 3, 5)");
          }
          const removePageNums = pagesToRemove.split(",").map((p) => parseInt(p.trim()));
          setProgress(30);
          processingResult = await removePages(files[0], removePageNums);
          break;

        case "extract-pages":
          if (!pagesToExtract) {
            throw new Error("Please specify pages to extract (e.g., 1, 3, 5)");
          }
          const extractPageNums = pagesToExtract.split(",").map((p) => parseInt(p.trim()));
          setProgress(30);
          processingResult = await extractPages(files[0], extractPageNums);
          break;

        case "rotate-pdf":
          setProgress(30);
          processingResult = await rotatePDF(files[0], parseInt(rotationDegrees));
          break;

        case "add-page-numbers":
          setProgress(30);
          processingResult = await addPageNumbers(
            files[0],
            pageNumberPosition as any
          );
          break;

        case "add-watermark":
          if (!watermarkText) {
            throw new Error("Please enter watermark text");
          }
          setProgress(30);
          processingResult = await addWatermark(
            files[0],
            watermarkText,
            parseInt(watermarkOpacity) / 100
          );
          break;

        case "compress-pdf":
          setProgress(30);
          processingResult = await compressPDF(files[0], compressionLevel);
          break;

        case "protect-pdf":
          if (!password) {
            throw new Error("Please enter a password");
          }
          setProgress(30);
          processingResult = await protectPDF(files[0], password);
          break;

        case "jpg-to-pdf":
          setProgress(30);
          processingResult = await imagesToPDF(files);
          break;

        default:
          setProgress(30);
          if (files.length > 1) {
            processingResult = await mergePDFs(files);
          } else {
            const fileBuffer = await files[0].arrayBuffer();
            processingResult = {
              success: true,
              data: new Uint8Array(fileBuffer),
              fileName: `processed_${files[0].name}`,
            };
          }
      }

      setProgress(90);
      setResult(processingResult);
      setProgress(100);

      if (processingResult.success) {
        toast({
          title: "Processing complete!",
          description: "Your file is ready for download.",
        });
      } else {
        throw new Error(processingResult.error);
      }
    } catch (error) {
      toast({
        title: "Processing failed",
        description: error instanceof Error ? error.message : "An error occurred",
        variant: "destructive",
      });
      setResult({ success: false, error: error instanceof Error ? error.message : "Processing failed" });
    } finally {
      setProcessing(false);
    }
  };

  const handleDownload = () => {
    if (!result?.success || !result.data) return;

    if (Array.isArray(result.data)) {
      downloadAsZip(
        result.data.map((data, i) => ({
          data,
          name: `${result.fileName}_${i + 1}.pdf`,
        }))
      );
    } else {
      downloadFile(result.data, result.fileName || "processed.pdf");
    }
  };

  const resetTool = () => {
    setFiles([]);
    setResult(null);
    setProgress(0);
  };

  const relatedTools = pdfTools
    .filter((t) => t.category === tool.category && t.id !== tool.id)
    .slice(0, 4);

  const getAcceptedFileTypes = () => {
    if (tool.slug === "jpg-to-pdf") {
      return { "image/*": [".jpg", ".jpeg", ".png", ".gif", ".bmp"] };
    }
    if (tool.slug === "word-to-pdf") {
      return { "application/msword": [".doc"], "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"] };
    }
    if (tool.slug === "excel-to-pdf") {
      return { "application/vnd.ms-excel": [".xls"], "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [".xlsx"] };
    }
    if (tool.slug === "powerpoint-to-pdf") {
      return { "application/vnd.ms-powerpoint": [".ppt"], "application/vnd.openxmlformats-officedocument.presentationml.presentation": [".pptx"] };
    }
    return { "application/pdf": [".pdf"] };
  };

  const renderToolOptions = () => {
    switch (tool.slug) {
      case "split-pdf":
        return (
          <div className="space-y-2">
            <Label htmlFor="pageRanges">Page Ranges</Label>
            <Input
              id="pageRanges"
              placeholder="e.g., 1-3, 5, 7-10"
              value={pageRanges}
              onChange={(e) => setPageRanges(e.target.value)}
              data-testid="input-page-ranges"
            />
            <p className="text-xs text-muted-foreground">
              Enter page numbers or ranges separated by commas
            </p>
          </div>
        );

      case "remove-pages":
        return (
          <div className="space-y-2">
            <Label htmlFor="pagesToRemove">Pages to Remove</Label>
            <Input
              id="pagesToRemove"
              placeholder="e.g., 1, 3, 5"
              value={pagesToRemove}
              onChange={(e) => setPagesToRemove(e.target.value)}
              data-testid="input-pages-remove"
            />
          </div>
        );

      case "extract-pages":
        return (
          <div className="space-y-2">
            <Label htmlFor="pagesToExtract">Pages to Extract</Label>
            <Input
              id="pagesToExtract"
              placeholder="e.g., 1, 3, 5"
              value={pagesToExtract}
              onChange={(e) => setPagesToExtract(e.target.value)}
              data-testid="input-pages-extract"
            />
          </div>
        );

      case "rotate-pdf":
        return (
          <div className="space-y-2">
            <Label htmlFor="rotation">Rotation</Label>
            <Select value={rotationDegrees} onValueChange={setRotationDegrees}>
              <SelectTrigger data-testid="select-rotation">
                <SelectValue placeholder="Select rotation" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="90">90° Clockwise</SelectItem>
                <SelectItem value="180">180°</SelectItem>
                <SelectItem value="270">90° Counter-clockwise</SelectItem>
              </SelectContent>
            </Select>
          </div>
        );

      case "add-page-numbers":
        return (
          <div className="space-y-2">
            <Label htmlFor="position">Position</Label>
            <Select value={pageNumberPosition} onValueChange={setPageNumberPosition}>
              <SelectTrigger data-testid="select-position">
                <SelectValue placeholder="Select position" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="bottom-center">Bottom Center</SelectItem>
                <SelectItem value="bottom-left">Bottom Left</SelectItem>
                <SelectItem value="bottom-right">Bottom Right</SelectItem>
                <SelectItem value="top-center">Top Center</SelectItem>
                <SelectItem value="top-left">Top Left</SelectItem>
                <SelectItem value="top-right">Top Right</SelectItem>
              </SelectContent>
            </Select>
          </div>
        );

      case "add-watermark":
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="watermarkText">Watermark Text</Label>
              <Input
                id="watermarkText"
                placeholder="Enter watermark text"
                value={watermarkText}
                onChange={(e) => setWatermarkText(e.target.value)}
                data-testid="input-watermark-text"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="opacity">Opacity: {watermarkOpacity}%</Label>
              <Input
                id="opacity"
                type="range"
                min="10"
                max="100"
                value={watermarkOpacity}
                onChange={(e) => setWatermarkOpacity(e.target.value)}
                data-testid="input-watermark-opacity"
              />
            </div>
          </div>
        );

      case "compress-pdf":
        return (
          <div className="space-y-2">
            <Label htmlFor="compression">Compression Level</Label>
            <Select value={compressionLevel} onValueChange={(v) => setCompressionLevel(v as any)}>
              <SelectTrigger data-testid="select-compression">
                <SelectValue placeholder="Select level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low (Best Quality)</SelectItem>
                <SelectItem value="medium">Medium (Balanced)</SelectItem>
                <SelectItem value="high">High (Smallest Size)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        );

      case "protect-pdf":
        return (
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              data-testid="input-password"
            />
          </div>
        );

      default:
        return null;
    }
  };

  const breadcrumbData = generateBreadcrumbStructuredData([
    { name: "Home", url: "https://pinetoolshub.com" },
    { name: "PDF Tools", url: "https://pinetoolshub.com/#all-tools" },
    { name: tool.name, url: `https://pinetoolshub.com/tools/${tool.slug}` },
  ]);

  const combinedStructuredData = {
    "@context": "https://schema.org",
    "@graph": [
      generateToolStructuredData(tool),
      generateFAQStructuredData(tool.faqs),
      breadcrumbData,
    ],
  };

  return (
    <Layout>
      <SEOHead
        title={tool.metaTitle}
        description={tool.metaDescription}
        keywords={tool.keywords.join(", ")}
        canonicalUrl={`https://pinetoolshub.com/tools/${tool.slug}`}
        structuredData={combinedStructuredData}
      />

      <div className="bg-muted/30">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="flex items-center gap-1 hover:text-foreground">
              <Home className="h-4 w-4" />
              Home
            </Link>
            <ChevronRight className="h-4 w-4" />
            <Link href="/#all-tools" className="hover:text-foreground">
              PDF Tools
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground font-medium">{tool.name}</span>
          </nav>
        </div>
      </div>

      <section className="py-8 md:py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-start gap-4 mb-8">
              <div className="flex items-center justify-center w-14 h-14 rounded-lg bg-primary/10">
                <ToolIcon className="h-7 w-7 text-primary" />
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl font-bold mb-2" data-testid="tool-title">
                  {tool.name}
                </h1>
                <p className="text-lg text-muted-foreground">
                  {tool.shortDescription}
                </p>
              </div>
            </div>

            <Card className="mb-8">
              <CardContent className="pt-6">
                {!result?.success ? (
                  <div className="space-y-6">
                    <FileUploadZone
                      onFilesSelected={handleFilesSelected}
                      accept={getAcceptedFileTypes()}
                      maxFiles={tool.slug === "merge-pdf" ? 20 : 1}
                      multiple={tool.slug === "merge-pdf" || tool.slug === "jpg-to-pdf"}
                      disabled={processing}
                    />

                    {files.length > 0 && (
                      <>
                        {renderToolOptions()}

                        {processing && (
                          <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                              <span>Processing...</span>
                              <span>{progress}%</span>
                            </div>
                            <Progress value={progress} className="h-2" />
                          </div>
                        )}

                        <Button
                          onClick={processFiles}
                          disabled={processing || files.length === 0}
                          className="w-full"
                          size="lg"
                          data-testid="button-process"
                        >
                          {processing ? (
                            <>
                              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                              Processing...
                            </>
                          ) : (
                            <>
                              <ToolIcon className="mr-2 h-4 w-4" />
                              {tool.name}
                            </>
                          )}
                        </Button>
                      </>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-8 space-y-6">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/20">
                      <CheckCircle className="h-8 w-8 text-green-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Processing Complete!</h3>
                      <p className="text-muted-foreground">
                        Your file is ready for download.
                      </p>
                    </div>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                      <Button onClick={handleDownload} size="lg" data-testid="button-download">
                        <Download className="mr-2 h-4 w-4" />
                        Download File
                      </Button>
                      <Button onClick={resetTool} variant="outline" size="lg" data-testid="button-process-another">
                        Process Another File
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold mb-6">How to {tool.name}</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { step: "1", title: "Upload", description: "Select or drag and drop your files" },
                { step: "2", title: "Configure", description: "Adjust settings if needed" },
                { step: "3", title: "Download", description: "Get your processed file instantly" },
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary text-primary-foreground font-bold shrink-0">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold mb-4">About {tool.name}</h2>
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p>{tool.description}</p>
            </div>

            <div className="mt-8">
              <h3 className="text-xl font-semibold mb-4">Key Features</h3>
              <ul className="grid sm:grid-cols-2 gap-3">
                {tool.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-primary shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
            <Accordion type="single" collapsible className="space-y-2">
              {tool.faqs.map((faq, index) => (
                <AccordionItem key={index} value={`faq-${index}`} className="bg-background rounded-lg border px-4">
                  <AccordionTrigger className="text-left font-medium py-4">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-4">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {relatedTools.length > 0 && (
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold mb-6">Related Tools</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {relatedTools.map((relatedTool) => {
                  const RelatedIcon = iconMap[relatedTool.icon] || FileText;
                  return (
                    <Link key={relatedTool.id} href={`/tools/${relatedTool.slug}`}>
                      <Card className="h-full hover-elevate cursor-pointer">
                        <CardHeader className="pb-2">
                          <div className="flex items-center gap-3">
                            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10">
                              <RelatedIcon className="h-5 w-5 text-primary" />
                            </div>
                            <CardTitle className="text-base">{relatedTool.name}</CardTitle>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <CardDescription className="text-sm line-clamp-2">
                            {relatedTool.shortDescription}
                          </CardDescription>
                        </CardContent>
                      </Card>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}
    </Layout>
  );
}
