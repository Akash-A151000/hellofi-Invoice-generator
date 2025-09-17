"use client";

import React from "react";
import HelloFiInvoicePDF from "./HelloFiInvoicePDF";

const PDFViewerClient = () => {
  const generatePDF = async () => {
    try {
      const invoiceElement = document.getElementById("invoice-content");
      if (!invoiceElement) {
        console.error("Invoice element not found");
        return;
      }
      const response = await fetch("/api/generate-pdf", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          html: invoiceElement.outerHTML,
        }),
      });

      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "HelloFi-Invoice.pdf";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
      }
    } catch (error) {
      console.error("Error generating PDF:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold mb-4">HelloFi Invoice Preview</h1>
          <button
            onClick={generatePDF}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
          >
            Download PDF
          </button>
        </div>

        <div
          id="invoice-content"
          className="bg-white rounded-lg overflow-hidden"
        >
          <HelloFiInvoicePDF />
        </div>
      </div>
    </div>
  );
};

export default PDFViewerClient;
