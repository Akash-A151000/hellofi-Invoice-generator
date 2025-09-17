// components/forms/CompanyDetailsForm.tsx
import React from "react";
import { FormInput, FormTextarea } from "@/components/ui/FormInput";
import { ImageUpload } from "@/components/ui/ImageUpload";
import { CompanyDetails } from "@/types/invoice";

interface CompanyDetailsFormProps {
  data: CompanyDetails;
  onChange: (data: CompanyDetails) => void;
}

export function CompanyDetailsForm({
  data,
  onChange,
}: CompanyDetailsFormProps) {
  const handleChange = (field: keyof CompanyDetails, value: string) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
      {/* Company Logo */}
      <div className="order-1 lg:order-1">
        <ImageUpload
          label="Company Logo"
          type="logo"
          onImageSelect={(file) => console.log("Logo selected:", file)}
        />
      </div>

      {/* Company Signature */}
      <div className="order-2 lg:order-2">
        <ImageUpload
          label="Company Signature"
          type="signature"
          onImageSelect={(file) => console.log("Signature selected:", file)}
        />
      </div>

      {/* Company Details Form */}
      <div className="order-3 lg:order-3 space-y-4">
        <FormInput
          label="Company Name"
          value={data.name}
          onChange={(e) => handleChange("name", e.target.value)}
          placeholder="Name of your company"
          required
        />

        <FormTextarea
          label="Company Address"
          value={data.address}
          onChange={(e) => handleChange("address", e.target.value)}
          rows={3}
          placeholder="Company address"
          required
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormInput
            label="Contact"
            type="tel"
            value={data.contact}
            onChange={(e) => handleChange("contact", e.target.value)}
            placeholder="Contact number"
            required
          />

          <FormInput
            label="Email"
            type="email"
            value={data.email}
            onChange={(e) => handleChange("email", e.target.value)}
            placeholder="Email address"
            required
          />
        </div>

        <FormInput
          label="GSTIN"
          value={data.gstin}
          onChange={(e) => handleChange("gstin", e.target.value)}
          placeholder="GST Identification Number"
          required
        />
      </div>
    </div>
  );
}
