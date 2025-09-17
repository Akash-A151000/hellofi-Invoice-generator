// types/invoice.ts
import { HSNCodeType, ProductCategoryName } from "./product";

export interface InvoiceItem {
  id: string;
  product: string;
  serialNumber?: string;
  productCategory?: ProductCategoryName;
  hsnSac: HSNCodeType | string;
  qty: number;
  uom: string;
  rate: number;
  total: number;
  discount: number;
  gstAmount: number;
  gross: number;
}

export interface CompanyDetails {
  name: string;
  address: string;
  contact: string;
  email: string;
  gstin: string;
}

export interface BillingAddress {
  name: string;
  address: string;
  email: string;
  contactNumber: string;
  isInsideBangalore: boolean;
  gstNumber?: string; // Added GST number field (optional)
  paidBy?: string; // Added payment method field (optional)
}

export interface InvoiceDetails {
  invoiceNumber: string;
  invoiceDate: string;
  serialNumber: string;
  currency: "INR" | "USD" | "EUR";
}

export interface GSTCalculation {
  cgst: number;
  sgst: number;
  igst: number;
  total: number;
}

export interface InvoiceData {
  companyDetails: CompanyDetails;
  billingAddress: BillingAddress;
  invoiceDetails: InvoiceDetails;
  items: InvoiceItem[];
  gstCalculation: GSTCalculation;
  grossValue: number;
  taxAmount: number;
  totalAmount: number;
  additionalInfo?: {
    invoiceTerms: string;
    bankDetails: string;
    additionalNotes: string;
  };
}

export type ViewMode = "form" | "preview" | "both";

export interface FormError {
  field: string;
  message: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: FormError[];
}

export interface SelectOption {
  value: string;
  label: string;
}

// Helper function type for HSN lookup
export type GetHSNDetails = (hsnCode: string) => {
  code: string;
  gstRate: number;
  description: string;
} | null;
