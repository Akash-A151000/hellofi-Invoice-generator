// components/forms/ClientDetailsForm.tsx
import React from "react";
import { FormInput, FormTextarea } from "@/components/ui/FormInput";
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

      {/* Custom Radio Group with Better Styling */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">
          Location <span className="text-red-500">*</span>
        </label>
        <div className="flex flex-col sm:flex-row gap-3">
          <div
            onClick={() => handleChange("isInsideBangalore", true)}
            className={`flex items-center gap-3 px-4 py-3 border-2 rounded-lg cursor-pointer transition-all ${
              data.isInsideBangalore
                ? "border-blue-500 bg-blue-50 ring-2 ring-blue-200"
                : "border-gray-300 bg-white hover:border-gray-400"
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                data.isInsideBangalore
                  ? "border-blue-500 bg-blue-500"
                  : "border-gray-300 bg-white"
              }`}
            >
              {data.isInsideBangalore && (
                <div className="w-2.5 h-2.5 rounded-full bg-white"></div>
              )}
            </div>
            <span className="text-sm font-medium text-gray-900">
              Inside Bangalore (CGST + SGST)
            </span>
          </div>

          <div
            onClick={() => handleChange("isInsideBangalore", false)}
            className={`flex items-center gap-3 px-4 py-3 border-2 rounded-lg cursor-pointer transition-all ${
              !data.isInsideBangalore
                ? "border-blue-500 bg-blue-50 ring-2 ring-blue-200"
                : "border-gray-300 bg-white hover:border-gray-400"
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                !data.isInsideBangalore
                  ? "border-blue-500 bg-blue-500"
                  : "border-gray-300 bg-white"
              }`}
            >
              {!data.isInsideBangalore && (
                <div className="w-2.5 h-2.5 rounded-full bg-white"></div>
              )}
            </div>
            <span className="text-sm font-medium text-gray-900">
              Outside Bangalore (IGST)
            </span>
          </div>
        </div>
      </div>

      <FormInput
        label="Payment Method"
        value={data.paidBy || ""}
        onChange={(e) => handleChange("paidBy", e.target.value)}
        placeholder="e.g., Bank Transfer, Cash, UPI, etc."
      />
    </div>
  );
}
