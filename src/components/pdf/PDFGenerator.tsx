// components/pdf/PDFGenerator.tsx
"use client";

import React from "react";
import { DynamicInvoicePreview } from "@/components/invoice/DynamicInvoicePreview";
import { InvoiceData } from "@/types/invoice";

interface PDFGeneratorProps {
  data: InvoiceData;
  onDownload: () => void;
}

export function PDFGenerator({ data, onDownload }: PDFGeneratorProps) {
  const generatePDF = async () => {
    try {
      // Create a temporary container with A4 dimensions
      const tempContainer = document.createElement("div");
      tempContainer.style.position = "absolute";
      tempContainer.style.left = "-9999px";
      tempContainer.style.top = "0";
      document.body.appendChild(tempContainer);

      // Render the invoice component for PDF
      const invoiceElement = document.createElement("div");
      invoiceElement.innerHTML = `
        <div id="pdf-invoice-content">
          <!-- The invoice content will be rendered here -->
        </div>
      `;
      tempContainer.appendChild(invoiceElement);

      // You can integrate with libraries like:
      // 1. html2pdf.js
      // 2. jsPDF with html2canvas
      // 3. Puppeteer (server-side)
      // 4. Your custom API endpoint

      const response = await fetch("/api/generate-pdf", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          invoiceData: data,
          html: tempContainer.innerHTML,
        }),
      });

      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `invoice-${data.invoiceDetails.invoiceNumber}.pdf`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
      } else {
        throw new Error("PDF generation failed");
      }

      // Clean up
      document.body.removeChild(tempContainer);
      onDownload();
    } catch (error) {
      console.error("Error generating PDF:", error);
      alert("Failed to generate PDF. Please try again.");
    }
  };

  return (
    <div>
      <button
        onClick={generatePDF}
        className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
      >
        Download PDF
      </button>

      {/* Hidden A4 preview for PDF generation */}
      <div className="hidden">
        <DynamicInvoicePreview data={data} isA4Format={true} />
      </div>
    </div>
  );
}
