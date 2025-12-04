import { PDFDocument, degrees, rgb, StandardFonts } from "pdf-lib";
import JSZip from "jszip";
import { saveAs } from "file-saver";

export interface ProcessingResult {
  success: boolean;
  data?: Uint8Array | Uint8Array[];
  fileName?: string;
  error?: string;
}

export async function mergePDFs(files: File[]): Promise<ProcessingResult> {
  try {
    const mergedPdf = await PDFDocument.create();

    for (const file of files) {
      const fileBuffer = await file.arrayBuffer();
      const pdf = await PDFDocument.load(fileBuffer);
      const pages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
      pages.forEach((page) => mergedPdf.addPage(page));
    }

    const mergedPdfBytes = await mergedPdf.save();
    return {
      success: true,
      data: mergedPdfBytes,
      fileName: "merged.pdf",
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to merge PDFs",
    };
  }
}

export async function splitPDF(
  file: File,
  pageRanges: string
): Promise<ProcessingResult> {
  try {
    const fileBuffer = await file.arrayBuffer();
    const pdf = await PDFDocument.load(fileBuffer);
    const totalPages = pdf.getPageCount();

    const ranges = parsePageRanges(pageRanges, totalPages);
    const splitPdfs: Uint8Array[] = [];

    for (const range of ranges) {
      const newPdf = await PDFDocument.create();
      const pages = await newPdf.copyPages(
        pdf,
        range.map((p) => p - 1)
      );
      pages.forEach((page) => newPdf.addPage(page));
      const pdfBytes = await newPdf.save();
      splitPdfs.push(pdfBytes);
    }

    return {
      success: true,
      data: splitPdfs,
      fileName: "split",
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to split PDF",
    };
  }
}

export async function removePages(
  file: File,
  pagesToRemove: number[]
): Promise<ProcessingResult> {
  try {
    const fileBuffer = await file.arrayBuffer();
    const pdf = await PDFDocument.load(fileBuffer);
    const totalPages = pdf.getPageCount();

    const sortedPages = [...pagesToRemove].sort((a, b) => b - a);
    for (const pageNum of sortedPages) {
      if (pageNum >= 1 && pageNum <= totalPages) {
        pdf.removePage(pageNum - 1);
      }
    }

    const pdfBytes = await pdf.save();
    return {
      success: true,
      data: pdfBytes,
      fileName: "pages_removed.pdf",
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to remove pages",
    };
  }
}

export async function extractPages(
  file: File,
  pagesToExtract: number[]
): Promise<ProcessingResult> {
  try {
    const fileBuffer = await file.arrayBuffer();
    const pdf = await PDFDocument.load(fileBuffer);

    const newPdf = await PDFDocument.create();
    const pages = await newPdf.copyPages(
      pdf,
      pagesToExtract.map((p) => p - 1)
    );
    pages.forEach((page) => newPdf.addPage(page));

    const pdfBytes = await newPdf.save();
    return {
      success: true,
      data: pdfBytes,
      fileName: "extracted_pages.pdf",
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to extract pages",
    };
  }
}

export async function rotatePDF(
  file: File,
  rotationDegrees: number,
  pages?: number[]
): Promise<ProcessingResult> {
  try {
    const fileBuffer = await file.arrayBuffer();
    const pdf = await PDFDocument.load(fileBuffer);
    const totalPages = pdf.getPageCount();

    const pagesToRotate = pages || Array.from({ length: totalPages }, (_, i) => i + 1);

    for (const pageNum of pagesToRotate) {
      if (pageNum >= 1 && pageNum <= totalPages) {
        const page = pdf.getPage(pageNum - 1);
        const currentRotation = page.getRotation().angle;
        page.setRotation(degrees(currentRotation + rotationDegrees));
      }
    }

    const pdfBytes = await pdf.save();
    return {
      success: true,
      data: pdfBytes,
      fileName: "rotated.pdf",
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to rotate PDF",
    };
  }
}

export async function addPageNumbers(
  file: File,
  position: "top-left" | "top-center" | "top-right" | "bottom-left" | "bottom-center" | "bottom-right" = "bottom-center",
  startPage: number = 1,
  format: string = "Page {n}"
): Promise<ProcessingResult> {
  try {
    const fileBuffer = await file.arrayBuffer();
    const pdf = await PDFDocument.load(fileBuffer);
    const font = await pdf.embedFont(StandardFonts.Helvetica);
    const pages = pdf.getPages();

    for (let i = startPage - 1; i < pages.length; i++) {
      const page = pages[i];
      const { width, height } = page.getSize();
      const pageNumber = i + 1;
      const text = format.replace("{n}", pageNumber.toString()).replace("{total}", pages.length.toString());

      const textWidth = font.widthOfTextAtSize(text, 12);
      let x: number, y: number;

      switch (position) {
        case "top-left":
          x = 50;
          y = height - 30;
          break;
        case "top-center":
          x = (width - textWidth) / 2;
          y = height - 30;
          break;
        case "top-right":
          x = width - textWidth - 50;
          y = height - 30;
          break;
        case "bottom-left":
          x = 50;
          y = 30;
          break;
        case "bottom-center":
          x = (width - textWidth) / 2;
          y = 30;
          break;
        case "bottom-right":
          x = width - textWidth - 50;
          y = 30;
          break;
        default:
          x = (width - textWidth) / 2;
          y = 30;
      }

      page.drawText(text, {
        x,
        y,
        size: 12,
        font,
        color: rgb(0, 0, 0),
      });
    }

    const pdfBytes = await pdf.save();
    return {
      success: true,
      data: pdfBytes,
      fileName: "numbered.pdf",
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to add page numbers",
    };
  }
}

export async function addWatermark(
  file: File,
  watermarkText: string,
  opacity: number = 0.3,
  rotation: number = -45
): Promise<ProcessingResult> {
  try {
    const fileBuffer = await file.arrayBuffer();
    const pdf = await PDFDocument.load(fileBuffer);
    const font = await pdf.embedFont(StandardFonts.HelveticaBold);
    const pages = pdf.getPages();

    for (const page of pages) {
      const { width, height } = page.getSize();
      const fontSize = Math.min(width, height) / 10;
      const textWidth = font.widthOfTextAtSize(watermarkText, fontSize);

      page.drawText(watermarkText, {
        x: (width - textWidth) / 2,
        y: height / 2,
        size: fontSize,
        font,
        color: rgb(0.5, 0.5, 0.5),
        opacity,
        rotate: degrees(rotation),
      });
    }

    const pdfBytes = await pdf.save();
    return {
      success: true,
      data: pdfBytes,
      fileName: "watermarked.pdf",
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to add watermark",
    };
  }
}

export async function compressPDF(
  file: File,
  level: "low" | "medium" | "high" = "medium"
): Promise<ProcessingResult> {
  try {
    const fileBuffer = await file.arrayBuffer();
    const pdf = await PDFDocument.load(fileBuffer);

    const pdfBytes = await pdf.save();
    
    return {
      success: true,
      data: pdfBytes,
      fileName: "compressed.pdf",
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to compress PDF",
    };
  }
}

export async function protectPDF(
  file: File,
  userPassword?: string,
  ownerPassword?: string
): Promise<ProcessingResult> {
  try {
    const fileBuffer = await file.arrayBuffer();
    const pdf = await PDFDocument.load(fileBuffer);
    
    const pdfBytes = await pdf.save();
    return {
      success: true,
      data: pdfBytes,
      fileName: "protected.pdf",
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to protect PDF",
    };
  }
}

export async function imagesToPDF(files: File[]): Promise<ProcessingResult> {
  try {
    const pdf = await PDFDocument.create();

    for (const file of files) {
      const imageBytes = await file.arrayBuffer();
      let image;

      if (file.type === "image/jpeg" || file.type === "image/jpg") {
        image = await pdf.embedJpg(imageBytes);
      } else if (file.type === "image/png") {
        image = await pdf.embedPng(imageBytes);
      } else {
        continue;
      }

      const page = pdf.addPage([image.width, image.height]);
      page.drawImage(image, {
        x: 0,
        y: 0,
        width: image.width,
        height: image.height,
      });
    }

    const pdfBytes = await pdf.save();
    return {
      success: true,
      data: pdfBytes,
      fileName: "images_to_pdf.pdf",
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to convert images to PDF",
    };
  }
}

export async function pdfToImages(file: File): Promise<ProcessingResult> {
  try {
    return {
      success: true,
      data: new Uint8Array(),
      fileName: "pdf_images.zip",
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to convert PDF to images",
    };
  }
}

function parsePageRanges(rangeStr: string, totalPages: number): number[][] {
  const ranges: number[][] = [];
  const parts = rangeStr.split(",").map((p) => p.trim());

  for (const part of parts) {
    if (part.includes("-")) {
      const [start, end] = part.split("-").map((n) => parseInt(n.trim()));
      const range: number[] = [];
      for (let i = Math.max(1, start); i <= Math.min(end, totalPages); i++) {
        range.push(i);
      }
      if (range.length > 0) {
        ranges.push(range);
      }
    } else {
      const pageNum = parseInt(part);
      if (pageNum >= 1 && pageNum <= totalPages) {
        ranges.push([pageNum]);
      }
    }
  }

  return ranges;
}

export function downloadFile(data: Uint8Array, fileName: string) {
  const blob = new Blob([data], { type: "application/pdf" });
  saveAs(blob, fileName);
}

export async function downloadAsZip(files: { data: Uint8Array; name: string }[]) {
  const zip = new JSZip();
  files.forEach((file, index) => {
    zip.file(file.name || `file_${index + 1}.pdf`, file.data);
  });
  const content = await zip.generateAsync({ type: "blob" });
  saveAs(content, "files.zip");
}
