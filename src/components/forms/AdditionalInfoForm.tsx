// components/forms/AdditionalInfoForm.tsx
import React from "react";
import { FormTextarea } from "@/components/ui/FormInput";

interface AdditionalInfoData {
  invoiceTerms: string;
  bankDetails: string;
  additionalNotes: string;
}

interface AdditionalInfoFormProps {
  data: AdditionalInfoData;
  onChange: (data: AdditionalInfoData) => void;
}

export function AdditionalInfoForm({
  data,
  onChange,
}: AdditionalInfoFormProps) {
  const handleChange = <K extends keyof AdditionalInfoData>(
    field: K,
    value: AdditionalInfoData[K]
  ) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="space-y-4 lg:space-y-6">
      <FormTextarea
        label="Invoice Terms"
        value={data.invoiceTerms}
        onChange={(e) => handleChange("invoiceTerms", e.target.value)}
        rows={6}
        placeholder="Enter invoice terms and conditions..."
      />

      <FormTextarea
        label="Bank Details"
        value={data.bankDetails}
        onChange={(e) => handleChange("bankDetails", e.target.value)}
        rows={4}
        placeholder="Enter bank details..."
      />

      <FormTextarea
        label="Additional Notes"
        value={data.additionalNotes}
        onChange={(e) => handleChange("additionalNotes", e.target.value)}
        rows={3}
        placeholder="Any additional notes or instructions..."
      />
    </div>
  );
}

// Default values to be used when initializing the form
// Removed defaults to prevent re-injection after user edits
