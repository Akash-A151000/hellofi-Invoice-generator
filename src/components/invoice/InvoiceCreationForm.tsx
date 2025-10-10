// components/invoice/InvoiceCreationForm.tsx
"use client";

import React, { useState } from "react";
import {
  InvoiceData,
  InvoiceItem,
  ExchangeItem,
  GSTCalculation,
} from "@/types/invoice";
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
      gstin: "29AAQFH3388A1Z4",
    },
    billingAddress: {
      name: "",
      address: "",
      email: "",
      contactNumber: "",
      gstNumber: "",
      isInsideBangalore: true,
      paidBy: "",
    },
    invoiceDetails: {
      invoiceNumber: "HFI-000640/25-26",
      invoiceDate: new Date().toISOString().split("T")[0],
      serialNumber: "0001",
      currency: "INR",
    },
    saleType: "direct",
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
    exchangeItems: [],
    exchangeValue: 0,
    gstCalculation: {
      cgst: 0,
      sgst: 0,
      igst: 0,
      total: 0,
    },
    grossValue: 0,
    taxAmount: 0,
    totalAmount: 0,
    amountPaid: 0,
    additionalInfo: {
      invoiceTerms:
        "• GST is calculated on the marginal value.\n• Device is sold with Brand Warranty (Please visit Brand Service Centre incase of any issues).\n• Warranty will be void in case of Liquid or Physical Damage.\n• We accept BuyBack only.\n• Product taken out of our premises by the buyer in person or buyers representative shall not be taken back without any further internal issue assuming it has been physically checked by the said person in our office premises itself.",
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

  const calculateGSTFromItems = (
    items: InvoiceItem[],
    isInsideBangalore: boolean
  ): GSTCalculation => {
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

  const updateInvoiceCalculations = (
    items: InvoiceItem[],
    isInsideBangalore: boolean,
    exchangeValue?: number
  ) => {
    const grossValue = items.reduce((sum, item) => sum + item.gross, 0);
    const gstCalculation = calculateGSTFromItems(items, isInsideBangalore);
    const totalAmount = grossValue + gstCalculation.total;
    const currentExchangeValue =
      exchangeValue !== undefined ? exchangeValue : invoiceData.exchangeValue;
    const amountPaid = totalAmount - currentExchangeValue;

    setInvoiceData((prev) => ({
      ...prev,
      items,
      grossValue,
      gstCalculation,
      taxAmount: gstCalculation.total,
      totalAmount,
      amountPaid: Math.max(0, amountPaid),
    }));
  };

  const updateItemCalculation = <K extends keyof InvoiceItem>(
    index: number,
    field: K,
    value: InvoiceItem[K]
  ) => {
    const newItems = [...invoiceData.items];
    newItems[index] = { ...newItems[index], [field]: value };
    const item = newItems[index];
    item.total = item.qty * item.rate;
    item.gross = item.total - item.discount - (item.gstAmount || 0);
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

  const handleSaleTypeChange = (type: "direct" | "exchange") => {
    setInvoiceData((prev) => {
      const newData = {
        ...prev,
        saleType: type,
        exchangeItems:
          type === "exchange" && prev.exchangeItems.length === 0
            ? [{ id: Date.now().toString(), productName: "", serialNumber: "" }]
            : prev.exchangeItems,
        exchangeValue: type === "direct" ? 0 : prev.exchangeValue,
        amountPaid:
          type === "direct"
            ? prev.totalAmount
            : prev.totalAmount - prev.exchangeValue,
      };
      return newData;
    });
  };

  const handleExchangeItemChange = <K extends keyof ExchangeItem>(
    index: number,
    field: K,
    value: ExchangeItem[K]
  ) => {
    const newExchangeItems = [...invoiceData.exchangeItems];
    newExchangeItems[index] = { ...newExchangeItems[index], [field]: value };
    setInvoiceData((prev) => ({ ...prev, exchangeItems: newExchangeItems }));
  };

  const addExchangeItem = () => {
    const newItem: ExchangeItem = {
      id: Date.now().toString(),
      productName: "",
      serialNumber: "",
    };
    setInvoiceData((prev) => ({
      ...prev,
      exchangeItems: [...prev.exchangeItems, newItem],
    }));
  };

  const removeExchangeItem = (index: number) => {
    const newExchangeItems = invoiceData.exchangeItems.filter(
      (_, i) => i !== index
    );
    setInvoiceData((prev) => ({
      ...prev,
      exchangeItems:
        newExchangeItems.length > 0
          ? newExchangeItems
          : prev.saleType === "exchange"
          ? [{ id: Date.now().toString(), productName: "", serialNumber: "" }]
          : [],
    }));
  };

  const handleExchangeValueChange = (value: number) => {
    const exchangeValue = Math.max(0, value);
    const amountPaid = Math.max(0, invoiceData.totalAmount - exchangeValue);
    setInvoiceData((prev) => ({
      ...prev,
      exchangeValue,
      amountPaid,
    }));
  };

  const handleDataChange = (newData: InvoiceData) => {
    console.log("Invoice data changed:", newData);
    setInvoiceData(newData);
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

      const printStyles = `
        @media print {
          body * { 
            visibility: hidden !important; 
          }
          
          .invoice-preview-container, 
          .invoice-preview-container * { 
            visibility: visible !important; 
          }
          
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
          
          .invoice-preview-container.scale-50,
          .invoice-preview-container.md\\:scale-75,
          .invoice-preview-container.lg\\:scale-100 {
            transform: none !important;
            scale: 1 !important;
          }
          
          nav, header, .sidebar, .navigation, .menu, button, .download-btn {
            display: none !important;
          }
          
          .invoice-preview-container {
            page-break-inside: avoid !important;
            break-inside: avoid !important;
          }
          
          .invoice-preview-container table {
            width: 100% !important;
            border-collapse: collapse !important;
            font-size: 11px !important;
          }
          
          .invoice-preview-container th,
          .invoice-preview-container td {
            padding: 4px !important;
            text-align: center !important;
            font-size: 11px !important;
          }
          
          /* Default borders for all cells */
          .invoice-preview-container th,
          .invoice-preview-container td {
            border: 1px solid black !important;
          }
          
          /* Remove left border for first column (S.NO) */
          .invoice-preview-container td.border-l-0 {
            border-left: none !important;
          }
          
          /* Remove right border for last column */
          .invoice-preview-container td.border-r-0,
          .invoice-preview-container th.border-r-0 {
            border-right: none !important;
          }
          
          /* Exchange item rows - only bottom border, no vertical borders */
          .invoice-preview-container tr.bg-orange-50 td {
            border-left: none !important;
            border-right: none !important;
            border-top: none !important;
            border-bottom: 1px solid black !important;
          }
          
          /* First column in exchange rows should have no left border */
          .invoice-preview-container tr.bg-orange-50 td:first-child {
            border-left: none !important;
          }
          
          /* Last column in exchange rows should have no right border */
          .invoice-preview-container tr.bg-orange-50 td:last-child {
            border-right: none !important;
          }
          
          /* Orange background for exchange rows */
          .invoice-preview-container tr.bg-orange-50 {
            background-color: #fff7ed !important;
          }
          
          .invoice-preview-container .text-left {
            text-align: left !important;
          }
          
          .invoice-preview-container .text-blue-600 {
            color: #2563eb !important;
          }
          
          .invoice-preview-container .bg-white {
            background-color: white !important;
          }
          
          .invoice-preview-container .border,
          .invoice-preview-container .border-black {
            border-color: black !important;
          }
          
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

      const styleElement = document.createElement("style");
      styleElement.id = "invoice-print-styles";
      styleElement.textContent = printStyles;

      const existingStyle = document.getElementById("invoice-print-styles");
      if (existingStyle) {
        existingStyle.remove();
      }

      document.head.appendChild(styleElement);

      await new Promise((resolve) => setTimeout(resolve, 200));

      const originalTitle = document.title;
      const invoiceNumber = invoiceData.invoiceDetails.invoiceNumber.replace(
        /[^a-zA-Z0-9]/g,
        "_"
      );
      document.title = `Invoice_${invoiceNumber}`;

      window.print();

      document.title = originalTitle;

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

      <div className="flex-1">
        {viewMode === "both" ? (
          <div className="hidden lg:grid lg:grid-cols-2 h-[calc(100vh-80px)]">
            <div className="bg-white border-r border-gray-200">
              <InvoiceFormContainer
                data={invoiceData}
                expandedSections={expandedSections}
                onToggleSection={toggleSection}
                onDataChange={handleDataChange}
                onItemChange={updateItemCalculation}
                onAddItem={addItem}
                onRemoveItem={removeItem}
                onSaleTypeChange={handleSaleTypeChange}
                onExchangeItemChange={handleExchangeItemChange}
                onAddExchangeItem={addExchangeItem}
                onRemoveExchangeItem={removeExchangeItem}
                onExchangeValueChange={handleExchangeValueChange}
              />
            </div>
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
              onSaleTypeChange={handleSaleTypeChange}
              onExchangeItemChange={handleExchangeItemChange}
              onAddExchangeItem={addExchangeItem}
              onRemoveExchangeItem={removeExchangeItem}
              onExchangeValueChange={handleExchangeValueChange}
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
                onSaleTypeChange={handleSaleTypeChange}
                onExchangeItemChange={handleExchangeItemChange}
                onAddExchangeItem={addExchangeItem}
                onRemoveExchangeItem={removeExchangeItem}
                onExchangeValueChange={handleExchangeValueChange}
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
