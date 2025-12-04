import type { PDFTool, ToolCategory, FAQ } from "@shared/schema";

// Comprehensive PDF Tools Configuration with SEO
export const pdfTools: PDFTool[] = [
  // ORGANIZE PDF Category
  {
    id: "merge-pdf",
    name: "Merge PDF",
    slug: "merge-pdf",
    description: "Combine multiple PDF files into a single document easily and quickly. Our free online PDF merger tool allows you to join PDF files in any order, creating a unified document perfect for presentations, reports, and document archiving.",
    shortDescription: "Combine multiple PDF files into one document",
    icon: "Combine",
    category: "organize",
    keywords: ["merge pdf", "combine pdf", "join pdf files", "pdf merger", "unite pdf", "concatenate pdf", "pdf combiner online free"],
    features: ["Merge unlimited PDF files", "Drag and drop interface", "Reorder pages before merging", "Instant download", "100% secure processing"],
    metaTitle: "Merge PDF Files Online Free - Combine PDFs | PineToolsHub",
    metaDescription: "Merge PDF files online for free. Combine multiple PDFs into one document instantly. No registration required. Secure, fast, and easy-to-use PDF merger tool.",
    faqs: [
      { question: "How do I merge PDF files online?", answer: "Simply upload your PDF files to our merger tool, arrange them in your desired order, and click merge. Your combined PDF will be ready for download instantly." },
      { question: "Is there a limit to how many PDFs I can merge?", answer: "You can merge up to 20 PDF files at once with our free tool. For larger batches, consider creating multiple merged documents." },
      { question: "Will merging PDFs affect the quality?", answer: "No, our PDF merger preserves the original quality of all documents. Text, images, and formatting remain intact." },
      { question: "Is my data secure when merging PDFs?", answer: "Absolutely. All files are processed securely and automatically deleted from our servers after processing. We never store or share your documents." }
    ]
  },
  {
    id: "split-pdf",
    name: "Split PDF",
    slug: "split-pdf",
    description: "Easily split PDF documents into multiple smaller files. Extract specific pages or divide your PDF into equal parts. Perfect for breaking down large documents, extracting chapters, or creating separate files from multi-page PDFs.",
    shortDescription: "Split PDF into multiple documents",
    icon: "Scissors",
    category: "organize",
    keywords: ["split pdf", "separate pdf pages", "divide pdf", "extract pdf pages", "pdf splitter", "break pdf", "split pdf online free"],
    features: ["Split by page ranges", "Extract individual pages", "Split into equal parts", "Custom page selection", "Maintain original quality"],
    metaTitle: "Split PDF Online Free - Separate PDF Pages | PineToolsHub",
    metaDescription: "Split PDF files online for free. Separate PDF pages, extract specific pages, or divide into multiple documents. Fast, secure PDF splitter tool.",
    faqs: [
      { question: "How can I split a PDF into separate pages?", answer: "Upload your PDF, select the pages you want to extract or specify page ranges, then click split. Each selected range becomes a separate PDF file." },
      { question: "Can I extract specific pages from a PDF?", answer: "Yes! You can select individual pages (e.g., 1, 3, 5) or ranges (e.g., 1-5, 10-15) to extract as separate documents." },
      { question: "Does splitting affect PDF quality?", answer: "No, splitting preserves the original quality. All text, images, and formatting remain exactly as in the original document." },
      { question: "Can I split password-protected PDFs?", answer: "You'll need to unlock the PDF first using our Unlock PDF tool, then you can split it freely." }
    ]
  },
  {
    id: "remove-pages",
    name: "Remove Pages",
    slug: "remove-pages",
    description: "Delete unwanted pages from your PDF documents quickly and easily. Remove single pages, multiple pages, or page ranges from any PDF file. Perfect for cleaning up scanned documents or removing unnecessary content.",
    shortDescription: "Delete pages from PDF files",
    icon: "Trash2",
    category: "organize",
    keywords: ["remove pdf pages", "delete pdf pages", "remove pages from pdf", "pdf page remover", "delete pages online"],
    features: ["Remove single or multiple pages", "Visual page preview", "Undo capability", "Quick processing", "Download instantly"],
    metaTitle: "Remove Pages from PDF Online Free | PineToolsHub",
    metaDescription: "Remove pages from PDF files online for free. Delete unwanted pages from any PDF document quickly and securely. No software installation required.",
    faqs: [
      { question: "How do I remove pages from a PDF?", answer: "Upload your PDF, select the pages you want to delete by clicking on them, then click the remove button. Download your updated PDF instantly." },
      { question: "Can I remove multiple pages at once?", answer: "Yes, you can select and remove multiple pages simultaneously. Hold Ctrl/Cmd to select multiple pages." },
      { question: "Will removing pages affect other content?", answer: "No, only the selected pages are removed. All other pages and their content remain intact and unchanged." },
      { question: "Can I undo page removal?", answer: "Before downloading, you can undo your changes. After download, you'll need to re-upload the original file." }
    ]
  },
  {
    id: "extract-pages",
    name: "Extract Pages",
    slug: "extract-pages",
    description: "Extract specific pages from PDF documents and save them as new files. Select individual pages or ranges to create new PDF documents. Ideal for pulling out specific sections, chapters, or important pages from larger documents.",
    shortDescription: "Extract specific pages from PDFs",
    icon: "FileOutput",
    category: "organize",
    keywords: ["extract pdf pages", "pull pages from pdf", "save pdf pages", "extract pages online", "pdf page extractor"],
    features: ["Extract any page selection", "Create new PDF from pages", "Multiple extraction modes", "Preview before extracting", "Batch extraction support"],
    metaTitle: "Extract Pages from PDF Online Free | PineToolsHub",
    metaDescription: "Extract specific pages from PDF files online. Create new PDFs from selected pages. Free, fast, and secure PDF page extraction tool.",
    faqs: [
      { question: "How do I extract pages from a PDF?", answer: "Upload your PDF, select the pages you want to extract, choose whether to create one file or multiple files, then click extract." },
      { question: "Can I extract pages as separate files?", answer: "Yes, you can extract pages as a single combined PDF or as individual PDF files for each page." },
      { question: "Is there a page limit for extraction?", answer: "You can extract any number of pages from PDFs up to 100MB in size with our free tool." },
      { question: "Does extraction preserve hyperlinks?", answer: "Yes, all hyperlinks, bookmarks, and interactive elements are preserved in the extracted pages." }
    ]
  },
  {
    id: "organize-pdf",
    name: "Organize PDF",
    slug: "organize-pdf",
    description: "Rearrange, reorder, and organize PDF pages with our intuitive drag-and-drop interface. Move pages, delete unwanted ones, and create the perfect document structure. Great for reorganizing scanned documents or presentations.",
    shortDescription: "Rearrange and reorder PDF pages",
    icon: "LayoutGrid",
    category: "organize",
    keywords: ["organize pdf", "reorder pdf pages", "rearrange pdf", "pdf page organizer", "sort pdf pages"],
    features: ["Drag and drop reordering", "Visual page thumbnails", "Rotate individual pages", "Delete while organizing", "Add pages from other PDFs"],
    metaTitle: "Organize PDF Pages Online Free - Reorder PDF | PineToolsHub",
    metaDescription: "Organize and reorder PDF pages online for free. Rearrange pages with drag-and-drop, delete unwanted pages, and create perfectly organized documents.",
    faqs: [
      { question: "How do I reorder pages in a PDF?", answer: "Upload your PDF, drag and drop page thumbnails to your desired order, then save. The new order is applied instantly." },
      { question: "Can I add pages from another PDF?", answer: "Yes, you can upload multiple PDFs and organize pages from all of them into a single document." },
      { question: "Can I rotate pages while organizing?", answer: "Absolutely! Click the rotate button on any page thumbnail to rotate it 90 degrees clockwise." },
      { question: "Is there a maximum file size?", answer: "Our free tool supports PDFs up to 100MB. For larger files, consider splitting them first." }
    ]
  },
  {
    id: "rotate-pdf",
    name: "Rotate PDF",
    slug: "rotate-pdf",
    description: "Rotate PDF pages to the correct orientation instantly. Fix upside-down or sideways pages in your documents. Rotate individual pages, page ranges, or entire documents with a single click.",
    shortDescription: "Rotate PDF pages to correct orientation",
    icon: "RotateCw",
    category: "organize",
    keywords: ["rotate pdf", "rotate pdf pages", "flip pdf", "pdf rotation", "turn pdf pages", "fix pdf orientation"],
    features: ["Rotate 90°, 180°, 270°", "Rotate specific pages", "Rotate entire document", "Visual preview", "Instant processing"],
    metaTitle: "Rotate PDF Pages Online Free | PineToolsHub",
    metaDescription: "Rotate PDF pages online for free. Fix sideways or upside-down pages instantly. Rotate individual pages or entire documents with one click.",
    faqs: [
      { question: "How do I rotate a PDF page?", answer: "Upload your PDF, select the pages to rotate, choose the rotation angle (90°, 180°, or 270°), and click rotate. Download your corrected PDF instantly." },
      { question: "Can I rotate just one page in a PDF?", answer: "Yes, you can select and rotate individual pages without affecting other pages in the document." },
      { question: "What rotation angles are available?", answer: "You can rotate pages 90° clockwise, 90° counter-clockwise (270°), or 180° (upside down)." },
      { question: "Does rotation affect PDF quality?", answer: "No, rotating pages is a lossless operation. All content quality remains unchanged." }
    ]
  },
  {
    id: "add-page-numbers",
    name: "Add Page Numbers",
    slug: "add-page-numbers",
    description: "Add professional page numbers to your PDF documents. Customize position, format, and style of page numbers. Perfect for reports, manuscripts, legal documents, and any multi-page PDF that needs proper pagination.",
    shortDescription: "Add page numbers to PDF documents",
    icon: "Hash",
    category: "organize",
    keywords: ["add page numbers pdf", "pdf pagination", "number pdf pages", "insert page numbers", "pdf page numbering"],
    features: ["Custom number positions", "Multiple format options", "Start from any number", "Skip specific pages", "Font customization"],
    metaTitle: "Add Page Numbers to PDF Online Free | PineToolsHub",
    metaDescription: "Add page numbers to PDF files online for free. Customize position, format, and style. Professional PDF pagination tool for documents and reports.",
    faqs: [
      { question: "How do I add page numbers to a PDF?", answer: "Upload your PDF, choose the position (top/bottom, left/center/right), customize the format, and click add. Your numbered PDF is ready instantly." },
      { question: "Can I start numbering from a specific page?", answer: "Yes, you can specify which page to start numbering from and what number to start with." },
      { question: "What number formats are available?", answer: "We offer Arabic numerals (1, 2, 3), Roman numerals (i, ii, iii), and custom formats like 'Page 1 of 10'." },
      { question: "Can I skip the first page?", answer: "Yes, you can exclude specific pages like title pages or covers from numbering." }
    ]
  },
  {
    id: "add-watermark",
    name: "Add Watermark",
    slug: "add-watermark",
    description: "Add text or image watermarks to your PDF documents to protect your content and establish ownership. Customize opacity, position, rotation, and appearance. Perfect for protecting confidential documents and branding.",
    shortDescription: "Add watermarks to PDF files",
    icon: "Stamp",
    category: "organize",
    keywords: ["add watermark pdf", "pdf watermark", "stamp pdf", "watermark documents", "pdf branding", "protect pdf"],
    features: ["Text or image watermarks", "Adjustable opacity", "Custom positioning", "Rotation control", "Apply to all or specific pages"],
    metaTitle: "Add Watermark to PDF Online Free | PineToolsHub",
    metaDescription: "Add text or image watermarks to PDF files online for free. Protect documents, add branding, customize appearance. Professional PDF watermarking tool.",
    faqs: [
      { question: "How do I add a watermark to a PDF?", answer: "Upload your PDF, choose text or image watermark, customize the appearance (opacity, position, size), and apply. Download your watermarked PDF instantly." },
      { question: "Can I use my company logo as a watermark?", answer: "Yes! Upload your logo image (PNG, JPG) and use it as a watermark with adjustable size and opacity." },
      { question: "What opacity should I use?", answer: "For visible branding, use 30-50% opacity. For subtle protection that doesn't interfere with reading, use 10-20%." },
      { question: "Can I watermark only certain pages?", answer: "Yes, you can choose to apply the watermark to all pages, odd pages, even pages, or specific page ranges." }
    ]
  },
  {
    id: "crop-pdf",
    name: "Crop PDF",
    slug: "crop-pdf",
    description: "Crop PDF pages to remove unwanted margins, borders, or whitespace. Adjust the visible area of your PDF documents precisely. Ideal for resizing scanned documents, removing printer margins, or focusing on specific content.",
    shortDescription: "Crop and resize PDF pages",
    icon: "Crop",
    category: "organize",
    keywords: ["crop pdf", "trim pdf margins", "resize pdf", "pdf crop tool", "remove pdf margins", "cut pdf edges"],
    features: ["Visual cropping interface", "Precise pixel control", "Crop all or specific pages", "Preview before applying", "Maintain aspect ratio option"],
    metaTitle: "Crop PDF Pages Online Free - Remove Margins | PineToolsHub",
    metaDescription: "Crop PDF pages online for free. Remove margins, trim edges, resize documents. Easy visual cropping tool with precise control.",
    faqs: [
      { question: "How do I crop a PDF page?", answer: "Upload your PDF, drag the crop handles to define the area you want to keep, and apply. The cropped PDF downloads instantly." },
      { question: "Can I crop multiple pages at once?", answer: "Yes, you can apply the same crop settings to all pages or customize each page individually." },
      { question: "Does cropping reduce file size?", answer: "Cropping can slightly reduce file size by removing content outside the crop area, though the effect varies by document." },
      { question: "Can I undo the crop after saving?", answer: "Cropping permanently removes content outside the crop area. Keep your original file as a backup." }
    ]
  },

  // OPTIMIZE PDF Category
  {
    id: "compress-pdf",
    name: "Compress PDF",
    slug: "compress-pdf",
    description: "Reduce PDF file size without losing quality. Our advanced compression algorithm optimizes images, fonts, and document structure to create smaller files perfect for email attachments, uploads, and storage.",
    shortDescription: "Reduce PDF file size",
    icon: "Minimize2",
    category: "optimize",
    keywords: ["compress pdf", "reduce pdf size", "pdf compressor", "shrink pdf", "optimize pdf", "make pdf smaller"],
    features: ["Up to 90% size reduction", "Preserve text quality", "Multiple compression levels", "Batch compression", "Fast processing"],
    metaTitle: "Compress PDF Online Free - Reduce PDF Size | PineToolsHub",
    metaDescription: "Compress PDF files online for free. Reduce PDF size by up to 90% while maintaining quality. Fast, secure PDF compression tool for any document.",
    faqs: [
      { question: "How much can I compress a PDF?", answer: "Compression results vary based on content, but typically you can achieve 40-90% size reduction, especially for image-heavy PDFs." },
      { question: "Will compression affect text quality?", answer: "No, text remains sharp and clear. Our compression mainly targets images while preserving document readability." },
      { question: "What compression levels are available?", answer: "We offer three levels: Low (best quality, smaller reduction), Medium (balanced), and High (maximum reduction)." },
      { question: "Can I compress multiple PDFs at once?", answer: "Yes, upload multiple PDFs to compress them all simultaneously with the same settings." }
    ]
  },
  {
    id: "repair-pdf",
    name: "Repair PDF",
    slug: "repair-pdf",
    description: "Fix corrupted or damaged PDF files. Our repair tool can recover content from PDFs that won't open or display correctly. Rescue your important documents when other software fails to read them.",
    shortDescription: "Fix corrupted PDF files",
    icon: "Wrench",
    category: "optimize",
    keywords: ["repair pdf", "fix pdf", "recover pdf", "corrupted pdf", "pdf repair tool", "damaged pdf"],
    features: ["Recover corrupted files", "Fix display errors", "Restore page content", "Multiple repair methods", "High success rate"],
    metaTitle: "Repair PDF Online Free - Fix Corrupted PDFs | PineToolsHub",
    metaDescription: "Repair corrupted or damaged PDF files online for free. Recover content from broken PDFs. Professional PDF repair and recovery tool.",
    faqs: [
      { question: "What types of PDF damage can be repaired?", answer: "We can fix structural corruption, header issues, cross-reference table errors, and many other common PDF problems." },
      { question: "Will I lose any content during repair?", answer: "We aim to recover all content, but severely damaged files may have some unrecoverable elements." },
      { question: "How long does repair take?", answer: "Most repairs complete within seconds to a minute, depending on file size and damage extent." },
      { question: "What if the repair fails?", answer: "If standard repair fails, try our advanced recovery mode. Some files may be too damaged to recover completely." }
    ]
  },
  {
    id: "ocr-pdf",
    name: "OCR PDF",
    slug: "ocr-pdf",
    description: "Convert scanned PDFs into searchable, editable documents using Optical Character Recognition (OCR). Extract text from images and scanned documents. Perfect for digitizing paper documents and making them fully searchable.",
    shortDescription: "Make scanned PDFs searchable",
    icon: "ScanText",
    category: "optimize",
    keywords: ["ocr pdf", "pdf ocr", "scanned pdf to text", "searchable pdf", "text recognition pdf", "extract text from pdf"],
    features: ["Accurate text recognition", "Multiple language support", "Searchable PDF output", "Preserve original layout", "Extract text to file"],
    metaTitle: "OCR PDF Online Free - Scanned PDF to Searchable | PineToolsHub",
    metaDescription: "Convert scanned PDFs to searchable documents with OCR. Free online text recognition for PDF files. Make any PDF searchable and editable.",
    faqs: [
      { question: "What is PDF OCR?", answer: "OCR (Optical Character Recognition) converts scanned images of text into actual searchable, selectable, and editable text within your PDF." },
      { question: "What languages are supported?", answer: "We support major languages including English, Spanish, French, German, Italian, Portuguese, and many more." },
      { question: "How accurate is the OCR?", answer: "Our OCR typically achieves 95-99% accuracy for clear, well-scanned documents. Lower quality scans may have reduced accuracy." },
      { question: "Can I edit the text after OCR?", answer: "Yes! After OCR processing, you can select, copy, and search the text. Use our PDF to Word converter to edit the content." }
    ]
  },

  // CONVERT TO PDF Category
  {
    id: "jpg-to-pdf",
    name: "JPG to PDF",
    slug: "jpg-to-pdf",
    description: "Convert JPG images to PDF documents easily. Combine multiple images into a single PDF, set page size and orientation, adjust margins. Perfect for creating photo albums, portfolios, or document archives from images.",
    shortDescription: "Convert JPG images to PDF",
    icon: "Image",
    category: "convert-to-pdf",
    keywords: ["jpg to pdf", "convert jpg to pdf", "image to pdf", "photo to pdf", "jpeg to pdf", "picture to pdf"],
    features: ["Convert multiple images", "Custom page size", "Adjustable margins", "Image quality options", "Automatic orientation"],
    metaTitle: "JPG to PDF Converter Online Free | PineToolsHub",
    metaDescription: "Convert JPG images to PDF online for free. Combine multiple photos into one PDF. Customize size, margins, and orientation. Fast image to PDF converter.",
    faqs: [
      { question: "How do I convert JPG to PDF?", answer: "Upload your JPG images, arrange them in order, customize settings if needed, and click convert. Your PDF downloads instantly." },
      { question: "Can I combine multiple JPGs into one PDF?", answer: "Yes! Upload multiple images and they'll be combined into a single PDF document with each image on its own page." },
      { question: "What image formats are supported?", answer: "We support JPG, JPEG, PNG, GIF, BMP, and TIFF formats for conversion to PDF." },
      { question: "Will my images lose quality?", answer: "No, we preserve original image quality. You can also choose compression settings to balance quality and file size." }
    ]
  },
  {
    id: "word-to-pdf",
    name: "Word to PDF",
    slug: "word-to-pdf",
    description: "Convert Microsoft Word documents (DOC, DOCX) to PDF format. Preserve formatting, fonts, images, and layout perfectly. Create professional PDF documents from your Word files for sharing and archiving.",
    shortDescription: "Convert Word documents to PDF",
    icon: "FileText",
    category: "convert-to-pdf",
    keywords: ["word to pdf", "convert word to pdf", "doc to pdf", "docx to pdf", "microsoft word to pdf"],
    features: ["Preserve formatting", "Maintain fonts & images", "Hyperlink support", "Table preservation", "Header/footer included"],
    metaTitle: "Word to PDF Converter Online Free | PineToolsHub",
    metaDescription: "Convert Word to PDF online for free. Transform DOC and DOCX files to PDF while preserving formatting. Professional document conversion tool.",
    faqs: [
      { question: "How do I convert Word to PDF?", answer: "Upload your Word document (.doc or .docx), click convert, and download your PDF. All formatting is preserved automatically." },
      { question: "Will my formatting be preserved?", answer: "Yes, we preserve fonts, images, tables, headers, footers, and all formatting from your Word document." },
      { question: "Can I convert multiple Word files?", answer: "Yes, upload multiple documents to convert them all to PDF simultaneously." },
      { question: "Are embedded images included?", answer: "Absolutely! All images, charts, and graphics in your Word document are included in the PDF." }
    ]
  },
  {
    id: "powerpoint-to-pdf",
    name: "PowerPoint to PDF",
    slug: "powerpoint-to-pdf",
    description: "Convert PowerPoint presentations (PPT, PPTX) to PDF format. Preserve slides, animations indicators, and all visual elements. Create shareable PDF versions of your presentations that look great on any device.",
    shortDescription: "Convert PowerPoint to PDF",
    icon: "Presentation",
    category: "convert-to-pdf",
    keywords: ["powerpoint to pdf", "ppt to pdf", "pptx to pdf", "convert presentation to pdf", "slides to pdf"],
    features: ["Full slide preservation", "Maintain animations notes", "Include speaker notes option", "Multiple slides per page", "High-quality output"],
    metaTitle: "PowerPoint to PDF Converter Online Free | PineToolsHub",
    metaDescription: "Convert PowerPoint to PDF online for free. Transform PPT and PPTX presentations to PDF while preserving all slides and formatting.",
    faqs: [
      { question: "How do I convert PowerPoint to PDF?", answer: "Upload your PowerPoint file (.ppt or .pptx), click convert, and download your PDF presentation instantly." },
      { question: "Are slide transitions preserved?", answer: "Static slides are preserved perfectly. Transitions and animations are captured in their final state." },
      { question: "Can I include speaker notes?", answer: "Yes, you can choose to include speaker notes with each slide in the PDF output." },
      { question: "What about embedded videos?", answer: "Videos cannot be included in PDFs, but a placeholder image from the video is shown." }
    ]
  },
  {
    id: "excel-to-pdf",
    name: "Excel to PDF",
    slug: "excel-to-pdf",
    description: "Convert Excel spreadsheets (XLS, XLSX) to PDF format. Preserve cell formatting, formulas results, charts, and data layout. Create professional PDF reports from your Excel files for presentation and archiving.",
    shortDescription: "Convert Excel spreadsheets to PDF",
    icon: "Table",
    category: "convert-to-pdf",
    keywords: ["excel to pdf", "convert excel to pdf", "xls to pdf", "xlsx to pdf", "spreadsheet to pdf"],
    features: ["Preserve cell formatting", "Include charts & graphs", "Multiple sheet support", "Custom page settings", "Print area respect"],
    metaTitle: "Excel to PDF Converter Online Free | PineToolsHub",
    metaDescription: "Convert Excel to PDF online for free. Transform XLS and XLSX spreadsheets to PDF while preserving formatting and charts. Professional conversion tool.",
    faqs: [
      { question: "How do I convert Excel to PDF?", answer: "Upload your Excel file (.xls or .xlsx), select sheets to include, and click convert. Download your formatted PDF instantly." },
      { question: "Are charts and graphs included?", answer: "Yes, all charts, graphs, and visual elements in your Excel file are preserved in the PDF." },
      { question: "What about formulas?", answer: "Formula results are displayed in the PDF. The actual formulas are converted to their calculated values." },
      { question: "Can I convert specific sheets only?", answer: "Yes, you can select which sheets to include in the PDF conversion." }
    ]
  },
  {
    id: "html-to-pdf",
    name: "HTML to PDF",
    slug: "html-to-pdf",
    description: "Convert web pages and HTML content to PDF documents. Capture websites, online articles, or HTML files as portable PDF documents. Perfect for archiving web content, creating offline copies, or generating reports.",
    shortDescription: "Convert HTML and web pages to PDF",
    icon: "Globe",
    category: "convert-to-pdf",
    keywords: ["html to pdf", "webpage to pdf", "convert html to pdf", "website to pdf", "url to pdf", "save webpage as pdf"],
    features: ["URL or HTML file input", "Preserve CSS styling", "Include images", "Custom page size", "Header/footer options"],
    metaTitle: "HTML to PDF Converter Online Free | PineToolsHub",
    metaDescription: "Convert HTML and web pages to PDF online for free. Save websites as PDF documents. Preserve styling, images, and layout. Professional web to PDF tool.",
    faqs: [
      { question: "How do I convert a webpage to PDF?", answer: "Enter the URL or upload your HTML file, customize settings if needed, and click convert. Your PDF downloads instantly." },
      { question: "Are images and CSS preserved?", answer: "Yes, we capture the full visual appearance including images, CSS styling, and layout." },
      { question: "Can I convert password-protected pages?", answer: "No, we can only convert publicly accessible web pages. For protected content, save the HTML locally first." },
      { question: "What about interactive elements?", answer: "Static content is captured. Interactive elements like forms and videos are shown in their current state." }
    ]
  },

  // CONVERT FROM PDF Category
  {
    id: "pdf-to-jpg",
    name: "PDF to JPG",
    slug: "pdf-to-jpg",
    description: "Convert PDF pages to high-quality JPG images. Extract all pages or select specific pages to convert. Perfect for sharing PDF content on social media, creating thumbnails, or using PDF content in presentations.",
    shortDescription: "Convert PDF pages to JPG images",
    icon: "ImageDown",
    category: "convert-from-pdf",
    keywords: ["pdf to jpg", "pdf to image", "convert pdf to jpg", "pdf to jpeg", "extract images from pdf"],
    features: ["High-quality output", "Custom resolution", "All or specific pages", "Batch download", "PNG option available"],
    metaTitle: "PDF to JPG Converter Online Free | PineToolsHub",
    metaDescription: "Convert PDF to JPG images online for free. Extract pages as high-quality images. Customize resolution and select specific pages. Fast PDF to image conversion.",
    faqs: [
      { question: "How do I convert PDF to JPG?", answer: "Upload your PDF, select the pages to convert and quality settings, click convert. Download individual images or all as a ZIP file." },
      { question: "What resolution are the images?", answer: "Default is 150 DPI which is great for web use. You can increase to 300 DPI for print quality." },
      { question: "Can I convert only certain pages?", answer: "Yes, select specific pages or page ranges to convert only the pages you need." },
      { question: "Is PNG format available?", answer: "Yes! You can choose between JPG and PNG output formats based on your needs." }
    ]
  },
  {
    id: "pdf-to-word",
    name: "PDF to Word",
    slug: "pdf-to-word",
    description: "Convert PDF documents to editable Microsoft Word format (DOCX). Preserve text, images, tables, and formatting. Perfect for editing PDF content, updating documents, or repurposing PDF information.",
    shortDescription: "Convert PDF to editable Word documents",
    icon: "FileType",
    category: "convert-from-pdf",
    keywords: ["pdf to word", "convert pdf to word", "pdf to docx", "pdf to doc", "edit pdf in word"],
    features: ["Accurate text extraction", "Table preservation", "Image inclusion", "Format matching", "OCR for scanned PDFs"],
    metaTitle: "PDF to Word Converter Online Free | PineToolsHub",
    metaDescription: "Convert PDF to Word online for free. Transform PDFs to editable DOCX files while preserving formatting. Professional PDF to Word conversion tool.",
    faqs: [
      { question: "How do I convert PDF to Word?", answer: "Upload your PDF, click convert, and download your editable Word document. Text, images, and formatting are preserved." },
      { question: "Will the formatting be preserved?", answer: "We do our best to match the original formatting, though complex layouts may require minor adjustments." },
      { question: "Can I convert scanned PDFs?", answer: "Yes, our OCR technology can extract text from scanned PDFs, though accuracy depends on scan quality." },
      { question: "What Word format is used?", answer: "We output to DOCX format, compatible with Microsoft Word 2007 and later, as well as Google Docs and LibreOffice." }
    ]
  },
  {
    id: "pdf-to-powerpoint",
    name: "PDF to PowerPoint",
    slug: "pdf-to-powerpoint",
    description: "Convert PDF documents to editable PowerPoint presentations (PPTX). Each PDF page becomes a slide. Perfect for transforming reports into presentations or editing presentation content saved as PDF.",
    shortDescription: "Convert PDF to PowerPoint slides",
    icon: "MonitorPlay",
    category: "convert-from-pdf",
    keywords: ["pdf to powerpoint", "pdf to pptx", "convert pdf to ppt", "pdf to slides", "pdf to presentation"],
    features: ["Page-to-slide conversion", "Editable text", "Image extraction", "Layout preservation", "Easy customization"],
    metaTitle: "PDF to PowerPoint Converter Online Free | PineToolsHub",
    metaDescription: "Convert PDF to PowerPoint online for free. Transform PDFs to editable PPTX presentations. Each page becomes a slide. Professional conversion tool.",
    faqs: [
      { question: "How do I convert PDF to PowerPoint?", answer: "Upload your PDF, click convert, and download your PowerPoint file. Each PDF page becomes an editable slide." },
      { question: "Can I edit the slides after conversion?", answer: "Yes! Text and images are editable in PowerPoint, though complex graphics may be converted as images." },
      { question: "Are animations preserved?", answer: "PDFs don't contain animations, so the converted slides are static. You can add animations in PowerPoint." },
      { question: "What about multi-page PDFs?", answer: "Each page of your PDF becomes a separate slide in the PowerPoint presentation." }
    ]
  },
  {
    id: "pdf-to-excel",
    name: "PDF to Excel",
    slug: "pdf-to-excel",
    description: "Convert PDF tables and data to editable Excel spreadsheets (XLSX). Extract tabular data accurately for analysis and manipulation. Perfect for working with financial reports, data tables, and PDF invoices.",
    shortDescription: "Convert PDF tables to Excel spreadsheets",
    icon: "Sheet",
    category: "convert-from-pdf",
    keywords: ["pdf to excel", "pdf to xlsx", "convert pdf to excel", "extract table from pdf", "pdf data to excel"],
    features: ["Accurate table detection", "Data structure preservation", "Multiple table extraction", "Formula-ready output", "Column formatting"],
    metaTitle: "PDF to Excel Converter Online Free | PineToolsHub",
    metaDescription: "Convert PDF to Excel online for free. Extract tables and data from PDFs to editable XLSX spreadsheets. Accurate data extraction and conversion.",
    faqs: [
      { question: "How do I convert PDF to Excel?", answer: "Upload your PDF, our tool detects tables automatically, click convert to get your Excel file with extracted data." },
      { question: "Will table structure be preserved?", answer: "Yes, we detect table boundaries and preserve rows, columns, and cell structure accurately." },
      { question: "Can I convert complex multi-table PDFs?", answer: "Yes, we extract all tables found in the PDF and organize them in separate sheets or areas." },
      { question: "What about merged cells?", answer: "Merged cells are preserved when possible. Complex merges may be simplified for better data usability." }
    ]
  },
  {
    id: "pdf-to-pdfa",
    name: "PDF to PDF/A",
    slug: "pdf-to-pdfa",
    description: "Convert PDFs to PDF/A format for long-term archival. PDF/A is an ISO-standardized version of PDF designed for digital preservation. Ensure your documents remain accessible and viewable for decades to come.",
    shortDescription: "Convert PDF to archival PDF/A format",
    icon: "Archive",
    category: "convert-from-pdf",
    keywords: ["pdf to pdfa", "pdf/a conversion", "archival pdf", "pdf long-term storage", "iso pdf format"],
    features: ["PDF/A-1b compliance", "Font embedding", "Color profile inclusion", "Metadata preservation", "Validation report"],
    metaTitle: "PDF to PDF/A Converter Online Free | PineToolsHub",
    metaDescription: "Convert PDF to PDF/A archival format online for free. Ensure long-term document preservation with ISO-compliant PDF/A conversion.",
    faqs: [
      { question: "What is PDF/A format?", answer: "PDF/A is an ISO-standardized PDF variant for long-term archival. It embeds all fonts and prohibits features that prevent future reproducibility." },
      { question: "Why convert to PDF/A?", answer: "PDF/A ensures your document will be viewable decades from now, regardless of software changes. Required for many legal and governmental archives." },
      { question: "Which PDF/A version is created?", answer: "We create PDF/A-1b compliant files, the most widely accepted and compatible version." },
      { question: "Will my PDF look different?", answer: "The visual appearance remains the same. Some interactive features may be disabled to meet archival standards." }
    ]
  },

  // PDF SECURITY Category
  {
    id: "unlock-pdf",
    name: "Unlock PDF",
    slug: "unlock-pdf",
    description: "Remove password protection from PDF files. Unlock PDFs that require a password to open or have editing restrictions. Access your protected documents when you've forgotten the password or need to remove restrictions.",
    shortDescription: "Remove password from PDF files",
    icon: "Unlock",
    category: "security",
    keywords: ["unlock pdf", "remove pdf password", "pdf unlocker", "decrypt pdf", "unprotect pdf"],
    features: ["Remove open passwords", "Remove edit restrictions", "Remove print restrictions", "Fast processing", "Secure handling"],
    metaTitle: "Unlock PDF Online Free - Remove Password | PineToolsHub",
    metaDescription: "Unlock password-protected PDF files online for free. Remove open passwords and editing restrictions. Secure PDF unlocker tool.",
    faqs: [
      { question: "How do I unlock a PDF?", answer: "Upload your protected PDF, enter the password if required for opening, click unlock. Download the unprotected PDF." },
      { question: "Can I unlock a PDF without the password?", answer: "You need the owner password to unlock. If you've forgotten it, we can only remove permissions (not open passwords) if the file allows." },
      { question: "What restrictions can be removed?", answer: "We can remove printing, copying, and editing restrictions. Open password removal requires knowing the password." },
      { question: "Is this legal?", answer: "Only unlock PDFs you own or have permission to modify. We don't support circumventing security on others' documents." }
    ]
  },
  {
    id: "protect-pdf",
    name: "Protect PDF",
    slug: "protect-pdf",
    description: "Add password protection to your PDF files. Set open passwords and permission passwords to control who can view, print, copy, or edit your documents. Secure sensitive information with strong encryption.",
    shortDescription: "Add password protection to PDFs",
    icon: "Lock",
    category: "security",
    keywords: ["protect pdf", "password protect pdf", "encrypt pdf", "secure pdf", "pdf password"],
    features: ["Open password protection", "Edit permission control", "Print restriction", "Copy prevention", "256-bit encryption"],
    metaTitle: "Protect PDF with Password Online Free | PineToolsHub",
    metaDescription: "Password protect PDF files online for free. Add encryption and set permissions for viewing, editing, printing. Secure your sensitive documents.",
    faqs: [
      { question: "How do I password protect a PDF?", answer: "Upload your PDF, set your desired password(s) and permissions, click protect. Download your secured PDF." },
      { question: "What's the difference between open and permissions password?", answer: "Open password prevents viewing without the password. Permissions password controls what users can do (print, copy, edit) once opened." },
      { question: "How strong is the encryption?", answer: "We use 256-bit AES encryption, the same standard used by banks and government agencies." },
      { question: "Can I restrict printing or copying?", answer: "Yes, you can set permissions to prevent printing, copying text, or making edits, even without an open password." }
    ]
  },
  {
    id: "sign-pdf",
    name: "Sign PDF",
    slug: "sign-pdf",
    description: "Add your signature to PDF documents digitally. Draw your signature, type it, or upload an image. Sign contracts, forms, and agreements without printing. Quick and legally accepted electronic signatures.",
    shortDescription: "Add electronic signatures to PDFs",
    icon: "PenTool",
    category: "security",
    keywords: ["sign pdf", "electronic signature", "e-signature pdf", "pdf signature", "digital signature"],
    features: ["Draw signature", "Type signature", "Upload signature image", "Multiple signatures", "Date stamps"],
    metaTitle: "Sign PDF Online Free - Electronic Signature | PineToolsHub",
    metaDescription: "Sign PDF documents online for free. Add electronic signatures by drawing, typing, or uploading. Quick and secure PDF signing for contracts and forms.",
    faqs: [
      { question: "How do I sign a PDF online?", answer: "Upload your PDF, create your signature (draw, type, or upload), place it on the document, and download your signed PDF." },
      { question: "Are electronic signatures legally valid?", answer: "Yes, electronic signatures are legally binding in most countries under laws like ESIGN Act (US) and eIDAS (EU)." },
      { question: "Can I add multiple signatures?", answer: "Yes, add as many signatures as needed, place them anywhere on any page of your document." },
      { question: "Can I save my signature for future use?", answer: "Yes, save your signature in your browser for quick reuse on future documents." }
    ]
  },
  {
    id: "redact-pdf",
    name: "Redact PDF",
    slug: "redact-pdf",
    description: "Permanently remove sensitive information from PDF documents. Redact text, images, and other content to protect privacy and confidentiality. Perfect for legal documents, medical records, and confidential reports.",
    shortDescription: "Permanently remove sensitive content from PDFs",
    icon: "EyeOff",
    category: "security",
    keywords: ["redact pdf", "censor pdf", "black out pdf text", "remove sensitive info pdf", "pdf redaction"],
    features: ["Text redaction", "Image redaction", "Area redaction", "Permanent removal", "Search and redact"],
    metaTitle: "Redact PDF Online Free - Remove Sensitive Info | PineToolsHub",
    metaDescription: "Redact and permanently remove sensitive information from PDF files online for free. Black out text, images, and confidential data securely.",
    faqs: [
      { question: "How do I redact content in a PDF?", answer: "Upload your PDF, select text or draw boxes over content to redact, click apply. The content is permanently removed and replaced with black bars." },
      { question: "Is redacted content truly removed?", answer: "Yes, redaction permanently removes the underlying data, not just covers it. The information cannot be recovered." },
      { question: "Can I search for text to redact?", answer: "Yes, use our search feature to find and redact all instances of specific words or phrases throughout the document." },
      { question: "What types of content can be redacted?", answer: "You can redact text, images, links, and any visible content area in the document." }
    ]
  },
  {
    id: "compare-pdf",
    name: "Compare PDF",
    slug: "compare-pdf",
    description: "Compare two PDF documents to find differences. Highlight changes in text, images, and formatting between versions. Perfect for contract reviews, document revisions, and quality control.",
    shortDescription: "Compare two PDFs and find differences",
    icon: "GitCompare",
    category: "security",
    keywords: ["compare pdf", "pdf diff", "pdf comparison", "find pdf differences", "compare documents"],
    features: ["Side-by-side comparison", "Highlight differences", "Text change detection", "Visual diff overlay", "Summary report"],
    metaTitle: "Compare PDF Files Online Free | PineToolsHub",
    metaDescription: "Compare two PDF documents online for free. Find differences in text, images, and formatting. Visual PDF comparison and diff tool.",
    faqs: [
      { question: "How do I compare two PDFs?", answer: "Upload both PDF files, click compare. We highlight all differences between the documents in an easy-to-review format." },
      { question: "What differences are detected?", answer: "We detect text changes, additions, deletions, formatting changes, and visual differences between the documents." },
      { question: "Can I compare PDFs with different layouts?", answer: "Yes, though comparison is most accurate when documents have similar structures. We focus on content differences." },
      { question: "Is there a page limit?", answer: "You can compare documents up to 100 pages each with our free tool." }
    ]
  },
  {
    id: "edit-pdf",
    name: "Edit PDF",
    slug: "edit-pdf",
    description: "Edit PDF documents directly in your browser. Add text, images, shapes, and annotations. Modify existing content, highlight important sections, and add comments. The complete PDF editing solution.",
    shortDescription: "Edit PDF content directly",
    icon: "Edit",
    category: "edit",
    keywords: ["edit pdf", "pdf editor", "modify pdf", "change pdf text", "annotate pdf", "pdf markup"],
    features: ["Add/edit text", "Insert images", "Draw shapes", "Highlight text", "Add annotations"],
    metaTitle: "Edit PDF Online Free - PDF Editor | PineToolsHub",
    metaDescription: "Edit PDF documents online for free. Add text, images, shapes, highlights, and annotations. Complete PDF editor in your browser, no software needed.",
    faqs: [
      { question: "How do I edit a PDF online?", answer: "Upload your PDF, use our editing tools to add or modify content, then download your edited document." },
      { question: "Can I edit existing text?", answer: "You can add new text and annotate. For full text editing, convert to Word first, edit, then convert back to PDF." },
      { question: "What can I add to a PDF?", answer: "Add text boxes, images, shapes, arrows, highlights, underlines, strikethroughs, and sticky notes." },
      { question: "Will edits be saved in the PDF?", answer: "Yes, all edits become part of the PDF. Some annotation types can be viewed/edited by PDF readers that support them." }
    ]
  }
];

// Tool categories for navigation and organization
export const toolCategories: ToolCategory[] = [
  {
    id: "organize",
    name: "Organize PDF",
    description: "Arrange, merge, split, and organize your PDF documents",
    icon: "LayoutGrid",
    tools: pdfTools.filter(t => t.category === "organize")
  },
  {
    id: "optimize",
    name: "Optimize PDF",
    description: "Compress, repair, and enhance your PDF files",
    icon: "Zap",
    tools: pdfTools.filter(t => t.category === "optimize")
  },
  {
    id: "convert-to-pdf",
    name: "Convert to PDF",
    description: "Convert images, documents, and files to PDF format",
    icon: "ArrowRightCircle",
    tools: pdfTools.filter(t => t.category === "convert-to-pdf")
  },
  {
    id: "convert-from-pdf",
    name: "Convert from PDF",
    description: "Convert PDF to Word, Excel, images, and more",
    icon: "ArrowLeftCircle",
    tools: pdfTools.filter(t => t.category === "convert-from-pdf")
  },
  {
    id: "security",
    name: "PDF Security",
    description: "Protect, unlock, sign, and secure your PDFs",
    icon: "Shield",
    tools: pdfTools.filter(t => t.category === "security")
  },
  {
    id: "edit",
    name: "Edit PDF",
    description: "Edit, annotate, and modify PDF content",
    icon: "Edit",
    tools: pdfTools.filter(t => t.category === "edit")
  }
];

export function getToolBySlug(slug: string): PDFTool | undefined {
  return pdfTools.find(t => t.slug === slug);
}

export function getToolsByCategory(categoryId: string): PDFTool[] {
  return pdfTools.filter(t => t.category === categoryId);
}

export function getAllTools(): PDFTool[] {
  return pdfTools;
}

export function getCategoryById(categoryId: string): ToolCategory | undefined {
  return toolCategories.find(c => c.id === categoryId);
}
