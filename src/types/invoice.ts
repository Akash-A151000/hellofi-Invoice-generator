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

// Exchange Item interface with optional serial number
export interface ExchangeItem {
  id: string;
  productName: string;
  serialNumber?: string; // NEW: Added optional serial number field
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
  gstNumber?: string;
  paidBy?: string;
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
  saleType: "direct" | "exchange";
  items: InvoiceItem[];
  exchangeItems: ExchangeItem[];
  exchangeValue: number;
  gstCalculation: GSTCalculation;
  grossValue: number;
  taxAmount: number;
  totalAmount: number;
  amountPaid: number;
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

export type GetHSNDetails = (hsnCode: string) => {
  code: string;
  gstRate: number;
  description: string;
} | null;
