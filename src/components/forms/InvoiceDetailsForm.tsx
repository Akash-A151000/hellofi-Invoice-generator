// components/forms/InvoiceDetailsForm.tsx
import React from "react";
import { FormInput, FormSelect } from "@/components/ui/FormInput";
import { InvoiceDetails } from "@/types/invoice";

interface InvoiceDetailsFormProps {
  data: InvoiceDetails;
  onChange: (data: InvoiceDetails) => void;
}

export function InvoiceDetailsForm({
  data,
  onChange,
}: InvoiceDetailsFormProps) {
  const handleChange = (field: keyof InvoiceDetails, value: string) => {
    onChange({ ...data, [field]: value });
  };

  const currencyOptions = [
    { value: "INR", label: "INR" },
    { value: "USD", label: "USD" },
    { value: "EUR", label: "EUR" },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <FormInput
        label="Invoice Number"
        value={data.invoiceNumber}
        onChange={(e) => handleChange("invoiceNumber", e.target.value)}
        placeholder="INV-001"
        required
      />

      <FormInput
        label="Serial Number"
        value={data.serialNumber}
        onChange={(e) => handleChange("serialNumber", e.target.value)}
        placeholder="0001"
        required
      />

      <FormInput
        label="Date"
        type="date"
        value={data.invoiceDate}
        onChange={(e) => handleChange("invoiceDate", e.target.value)}
        required
      />

      <FormSelect
        label="Currency"
        value={data.currency}
        onChange={(e) => handleChange("currency", e.target.value)}
        options={currencyOptions}
        required
      />
    </div>
  );
}
