// components/invoice/InvoiceCreationForm.tsx
"use client";

import React, { useState } from "react";
import { InvoiceData, InvoiceItem, GSTCalculation } from "@/types/invoice";
import { InvoiceHeader } from "./InvoiceHeader";
import { InvoiceFormContainer } from "./InvoiceFormContainer";
import { DynamicInvoicePreview } from "./DynamicInvoicePreview";

type ViewMode = "form" | "preview" | "both";

export function InvoiceCreationForm() {
  const [viewMode, setViewMode] = useState<ViewMode>("both");
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const [expandedSections, setExpandedSections] = useState({
    companyDetails: true,
    clientDetails: false,
    invoiceDetails: false,
    invoiceItems: false,
    additionalInfo: false,
  });

  const [invoiceData, setInvoiceData] = useState<InvoiceData>({
    companyDetails: {
      name: "HelloFi Recommerce",
      address:
        "No 28, 1st Floor, 1st Main Road, 1st Block Koramangala, Near to Wipro Park, Bangalore - 560034 Karnataka",
      contact: "8150835583",
      email: "contact@hellofi.in",
      gstin: "29AAGYH3386A1Z4",
    },
    billingAddress: {
      name: "",
      address: "",
      email: "",
      contactNumber: "",
      gstNumber: "", // Initialize the GST number field
      isInsideBangalore: true,
      paidBy: "",
    },
    invoiceDetails: {
      invoiceNumber: "HFI-000640/25-26",
      invoiceDate: new Date().toISOString().split("T")[0],
      serialNumber: "0001",
      currency: "INR",
    },
    items: [
      {
        id: "1",
        product: "",
        serialNumber: "",
        hsnSac: "",
        qty: 1,
        uom: "No",
        rate: 0,
        total: 0,
        discount: 0,
        gstAmount: 0,
        gross: 0,
      },
    ],
    gstCalculation: {
      cgst: 0,
      sgst: 0,
      igst: 0,
      total: 0,
    },
    grossValue: 0,
    taxAmount: 0,
    totalAmount: 0,
    additionalInfo: {
      invoiceTerms:
        "• GST is calculated on the marginal value.\n• Device is sold with Brand Warranty (Please visit Brand Service Centre incase of any issues).\n• Warranty will be void in case of Liquid or Physical Damage.\n• We accept BuyBack costs.\n• Product taken out of our premises by the buyer in person or buyers representative shall not be taken back without any further internal issue assuming it has been physically checked by the said person in our office premises itself.",
      bankDetails:
        "• Bank: ICICI Bank\n• Account: 100805003848\n• IFSC: ICIC0001008\n• Branch: BANGALORE, KORAMANGALA",
      additionalNotes: "",
    },
  });

  const toggleSection = (section: string) => {
    if (section in expandedSections) {
      const key = section as keyof typeof expandedSections;
      setExpandedSections((prev) => ({
        ...prev,
        [key]: !prev[key],
      }));
    }
  };

  // Calculate GST from user-entered GST amounts (margin-based)
  const calculateGSTFromItems = (
    items: InvoiceItem[],
    isInsideBangalore: boolean
  ): GSTCalculation => {
    // Sum up all GST amounts entered by user across all items
    const totalGstAmount = items.reduce(
      (sum, item) => sum + (item.gstAmount || 0),
      0
    );

    if (isInsideBangalore) {
      return {
        cgst: totalGstAmount / 2,
        sgst: totalGstAmount / 2,
        igst: 0,
        total: totalGstAmount,
      };
    } else {
      return {
        cgst: 0,
        sgst: 0,
        igst: totalGstAmount,
        total: totalGstAmount,
      };
    }
  };

  // Update invoice calculations for margin-based GST
  const updateInvoiceCalculations = (
    items: InvoiceItem[],
    isInsideBangalore: boolean
  ) => {
    // Calculate totals from all items
    const grossValue = items.reduce((sum, item) => sum + item.gross, 0);
    const gstCalculation = calculateGSTFromItems(items, isInsideBangalore);

    setInvoiceData((prev) => ({
      ...prev,
      items,
      grossValue, // Total product value after discounts
      gstCalculation,
      taxAmount: gstCalculation.total,
      totalAmount: grossValue + gstCalculation.total, // Product value + GST = Final total
    }));
  };

  // Update item calculation with correct logic
  const updateItemCalculation = <K extends keyof InvoiceItem>(
    index: number,
    field: K,
    value: InvoiceItem[K]
  ) => {
    const newItems = [...invoiceData.items];
    newItems[index] = { ...newItems[index], [field]: value };

    // Recalculate totals for this item
    const item = newItems[index];

    // Total = rate * quantity (this is the base selling price)
    item.total = item.qty * item.rate;

    // Gross = total - discount (product value after discount)
    item.gross = item.total - item.discount;

    // Update all calculations
    updateInvoiceCalculations(
      newItems,
      invoiceData.billingAddress.isInsideBangalore
    );
  };

  const addItem = () => {
    const newItem: InvoiceItem = {
      id: Date.now().toString(),
      product: "",
      serialNumber: "",
      hsnSac: "",
      qty: 1,
      uom: "No",
      rate: 0,
      total: 0,
      discount: 0,
      gstAmount: 0,
      gross: 0,
    };

    updateInvoiceCalculations(
      [...invoiceData.items, newItem],
      invoiceData.billingAddress.isInsideBangalore
    );
  };

  const removeItem = (index: number) => {
    const newItems = invoiceData.items.filter((_, i) => i !== index);
    updateInvoiceCalculations(
      newItems,
      invoiceData.billingAddress.isInsideBangalore
    );
  };

  const handleDataChange = (newData: InvoiceData) => {
    console.log("Invoice data changed:", newData); // Debug log
    setInvoiceData(newData);

    // Recalculate GST if location changed
    if (
      newData.billingAddress.isInsideBangalore !==
      invoiceData.billingAddress.isInsideBangalore
    ) {
      updateInvoiceCalculations(
        newData.items,
        newData.billingAddress.isInsideBangalore
      );
    }
  };

  const handleDownload = async () => {
    setIsGeneratingPDF(true);

    try {
      console.log("Generating PDF using optimized print method...");

      // Create enhanced print-specific styles for perfect output
      const printStyles = `
        @media print {
          /* Hide everything first */
          body * { 
            visibility: hidden !important; 
          }
          
          /* Show only the invoice */
          .invoice-preview-container, 
          .invoice-preview-container * { 
            visibility: visible !important; 
          }
          
          /* Reset the invoice container for perfect print layout */
          .invoice-preview-container { 
            position: absolute !important;
            left: 0 !important;
            top: 0 !important;
            width: 210mm !important;
            min-height: 297mm !important;
            transform: none !important;
            scale: 1 !important;
            margin: 0 !important;
            padding: 5mm !important;
            box-sizing: border-box !important;
            background-color: white !important;
            font-family: 'Calibri', Arial, sans-serif !important;
            font-size: 12px !important;
            color: black !important;
            overflow: visible !important;
          }
          
          /* Remove any parent scaling or transformations */
          .invoice-preview-container.scale-50,
          .invoice-preview-container.md\\:scale-75,
          .invoice-preview-container.lg\\:scale-100 {
            transform: none !important;
            scale: 1 !important;
          }
          
          /* Hide all navigation and UI elements */
          nav, header, .sidebar, .navigation, .menu, button, .download-btn {
            display: none !important;
          }
          
          /* Ensure proper page breaks */
          .invoice-preview-container {
            page-break-inside: avoid !important;
            break-inside: avoid !important;
          }
          
          /* Perfect table formatting */
          .invoice-preview-container table {
            width: 100% !important;
            border-collapse: collapse !important;
            font-size: 11px !important;
          }
          
          .invoice-preview-container th,
          .invoice-preview-container td {
            border: 1px solid black !important;
            padding: 4px !important;
            text-align: center !important;
            font-size: 11px !important;
          }
          
          .invoice-preview-container .text-left {
            text-align: left !important;
          }
          
          /* Ensure proper colors */
          .invoice-preview-container .text-blue-600 {
            color: #2563eb !important;
          }
          
          .invoice-preview-container .bg-white {
            background-color: white !important;
          }
          
          /* Make sure borders are visible */
          .invoice-preview-container .border,
          .invoice-preview-container .border-black {
            border-color: black !important;
          }
          
          /* Image handling */
          .invoice-preview-container img {
            max-width: 100% !important;
            height: auto !important;
          }
        }
        
        @page {
          size: A4 portrait !important;
          margin: 0.5cm !important;
        }
      `;

      // Create and inject the print styles
      const styleElement = document.createElement("style");
      styleElement.id = "invoice-print-styles";
      styleElement.textContent = printStyles;

      // Remove any existing print styles
      const existingStyle = document.getElementById("invoice-print-styles");
      if (existingStyle) {
        existingStyle.remove();
      }

      document.head.appendChild(styleElement);

      // Small delay to ensure styles are applied
      await new Promise((resolve) => setTimeout(resolve, 200));

      // Use the browser's print functionality to save as PDF
      // This will create the exact same output as Chrome's "Save as PDF" option
      const originalTitle = document.title;
      const invoiceNumber = invoiceData.invoiceDetails.invoiceNumber.replace(
        /[^a-zA-Z0-9]/g,
        "_"
      );
      document.title = `Invoice_${invoiceNumber}`;

      // Trigger the print dialog
      window.print();

      // Restore original title
      document.title = originalTitle;

      // Clean up - remove the print styles after a delay
      setTimeout(() => {
        const styleToRemove = document.getElementById("invoice-print-styles");
        if (styleToRemove) {
          styleToRemove.remove();
        }
      }, 1000);

      console.log("Print dialog opened - user can save as PDF");
    } catch (error) {
      console.error("Error opening print dialog:", error);
      alert("Failed to open print dialog. Please try again.");
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <InvoiceHeader
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        onDownload={handleDownload}
      />

      {/* Loading overlay */}
      {isGeneratingPDF && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg flex items-center gap-3">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
            <div className="flex flex-col">
              <span className="font-medium">Opening Print Dialog...</span>
              <span className="text-sm text-gray-500">
                Choose Save as PDF in the print dialog
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1">
        {viewMode === "both" ? (
          <div className="hidden lg:grid lg:grid-cols-2 h-[calc(100vh-80px)]">
            {/* Form Side */}
            <div className="bg-white border-r border-gray-200">
              <InvoiceFormContainer
                data={invoiceData}
                expandedSections={expandedSections}
                onToggleSection={toggleSection}
                onDataChange={handleDataChange}
                onItemChange={updateItemCalculation}
                onAddItem={addItem}
                onRemoveItem={removeItem}
              />
            </div>
            {/* Preview Side */}
            <div className="bg-gray-50 overflow-y-auto">
              <div className="p-4 lg:p-6">
                <DynamicInvoicePreview
                  data={invoiceData}
                  additionalInfo={invoiceData.additionalInfo}
                />
              </div>
            </div>
          </div>
        ) : viewMode === "form" ? (
          <div className="bg-white min-h-[calc(100vh-80px)]">
            <InvoiceFormContainer
              data={invoiceData}
              expandedSections={expandedSections}
              onToggleSection={toggleSection}
              onDataChange={handleDataChange}
              onItemChange={updateItemCalculation}
              onAddItem={addItem}
              onRemoveItem={removeItem}
            />
          </div>
        ) : (
          <div className="bg-gray-50 min-h-[calc(100vh-80px)] overflow-y-auto">
            <div className="p-4 lg:p-6">
              <DynamicInvoicePreview
                data={invoiceData}
                additionalInfo={invoiceData.additionalInfo}
              />
            </div>
          </div>
        )}

        {/* Mobile: Show form or preview based on viewMode */}
        <div className="lg:hidden">
          {viewMode === "form" ? (
            <div className="bg-white min-h-[calc(100vh-80px)]">
              <InvoiceFormContainer
                data={invoiceData}
                expandedSections={expandedSections}
                onToggleSection={toggleSection}
                onDataChange={handleDataChange}
                onItemChange={updateItemCalculation}
                onAddItem={addItem}
                onRemoveItem={removeItem}
              />
            </div>
          ) : (
            <div className="bg-gray-50 min-h-[calc(100vh-80px)] overflow-y-auto">
              <div className="p-4">
                <DynamicInvoicePreview
                  data={invoiceData}
                  additionalInfo={invoiceData.additionalInfo}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
