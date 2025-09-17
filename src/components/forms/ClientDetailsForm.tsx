// components/forms/ClientDetailsForm.tsx
import React from "react";
import { FormInput, FormTextarea, RadioGroup } from "@/components/ui/FormInput";
import { BillingAddress } from "@/types/invoice";

interface ClientDetailsFormProps {
  data: BillingAddress;
  onChange: (data: BillingAddress) => void;
}

export function ClientDetailsForm({ data, onChange }: ClientDetailsFormProps) {
  const handleChange = <K extends keyof BillingAddress>(
    field: K,
    value: BillingAddress[K]
  ) => {
    onChange({ ...data, [field]: value });
  };

  const locationOptions = [
    { value: "true", label: "Inside Bangalore (CGST + SGST)" },
    { value: "false", label: "Outside Bangalore (IGST)" },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormInput
          label="Client Name"
          value={data.name}
          onChange={(e) => handleChange("name", e.target.value)}
          placeholder="Client name"
          required
        />

        <FormInput
          label="Contact Number"
          type="tel"
          value={data.contactNumber}
          onChange={(e) => handleChange("contactNumber", e.target.value)}
          placeholder="Contact number"
          required
        />
      </div>

      <FormInput
        label="Email"
        type="email"
        value={data.email}
        onChange={(e) => handleChange("email", e.target.value)}
        placeholder="Client email"
        required
      />

      <FormInput
        label="Client GST Number (Optional)"
        value={data.gstNumber || ""}
        onChange={(e) => handleChange("gstNumber", e.target.value)}
        placeholder="Enter GST number (leave blank if not applicable)"
      />

      <FormTextarea
        label="Address"
        value={data.address}
        onChange={(e) => handleChange("address", e.target.value)}
        rows={3}
        placeholder="Client address"
        required
      />

      <RadioGroup
        label="Location"
        name="location"
        options={locationOptions}
        value={data.isInsideBangalore.toString()}
        onChange={(value) =>
          handleChange("isInsideBangalore", value === "true")
        }
        required
      />

      <FormInput
        label="Payment Method"
        value={data.paidBy || ""}
        onChange={(e) => handleChange("paidBy", e.target.value)}
        placeholder="e.g., Bank Transfer, Cash, UPI, etc."
      />
    </div>
  );
}
