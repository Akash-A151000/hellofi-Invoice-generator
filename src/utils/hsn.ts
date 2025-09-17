// utils/hsn.ts
import {
  HSN_CODES,
  PRODUCT_CATEGORIES,
  type HSNCodeType,
} from "@/types/product";
import { type SelectOption } from "@/types/invoice";

export const getHSNDetails = (hsnCode: string) => {
  return HSN_CODES[hsnCode as HSNCodeType] || null;
};

export const getGSTRate = (hsnCode: string): number => {
  const details = getHSNDetails(hsnCode);
  return details?.gstRate || 18; // Default to 18% if not found
};

export const getProductCategoryOptions = (): SelectOption[] => {
  return PRODUCT_CATEGORIES.map((category) => ({
    value: category.hsnCode,
    label: `${category.name} (${category.hsnCode} - ${category.gstRate}%)`,
  }));
};

export const getHSNOptions = (): SelectOption[] => {
  return Object.values(HSN_CODES).map((hsn) => ({
    value: hsn.code,
    label: `${hsn.code} - ${hsn.description} (${hsn.gstRate}%)`,
  }));
};

export const calculateItemGST = (
  grossAmount: number,
  hsnCode: string,
  isInsideBangalore: boolean
) => {
  const gstRate = getGSTRate(hsnCode) / 100;
  const totalGst = grossAmount * gstRate;

  if (isInsideBangalore) {
    return {
      cgst: totalGst / 2,
      sgst: totalGst / 2,
      igst: 0,
      total: totalGst,
      rate: gstRate * 100,
    };
  } else {
    return {
      cgst: 0,
      sgst: 0,
      igst: totalGst,
      total: totalGst,
      rate: gstRate * 100,
    };
  }
};
