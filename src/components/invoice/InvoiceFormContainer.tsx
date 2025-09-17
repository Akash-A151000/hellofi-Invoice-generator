// components/invoice/InvoiceFormContainer.tsx
import React from "react";
import { Accordion } from "@/components/ui/Accordion";
import { FormSelect } from "@/components/ui/FormInput";
import { CompanyDetailsForm } from "@/components/forms/CompanyDetailsForm";
import { ClientDetailsForm } from "@/components/forms/ClientDetailsForm";
import { InvoiceDetailsForm } from "@/components/forms/InvoiceDetailsForm";
import { InvoiceItemsForm } from "@/components/forms/InvoiceItemsForm";
import { AdditionalInfoForm } from "@/components/forms/AdditionalInfoForm";
import { InvoiceData, InvoiceItem } from "@/types/invoice";

interface InvoiceFormContainerProps {
  data: InvoiceData;
  expandedSections: Record<string, boolean>;
  onToggleSection: (section: string) => void;
  onDataChange: (data: InvoiceData) => void;
  onItemChange: <K extends keyof InvoiceItem>(
    index: number,
    field: K,
    value: InvoiceItem[K]
  ) => void;
  onAddItem: () => void;
  onRemoveItem: (index: number) => void;
}

export function InvoiceFormContainer({
  data,
  expandedSections,
  onToggleSection,
  onDataChange,
  onItemChange,
  onAddItem,
  onRemoveItem,
}: InvoiceFormContainerProps) {
  const templateOptions = [{ value: "default", label: "Default" }];

  return (
    <div className="p-4 lg:p-6 overflow-y-auto">
      <div className="max-w-4xl mx-auto space-y-4 lg:space-y-6">
        {/* Invoice Template Selector */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <h2 className="text-base lg:text-lg font-medium text-gray-900">
            Invoice Template
          </h2>
          <div className="w-full sm:w-auto">
            <FormSelect
              label=""
              value="default"
              onChange={() => {}}
              options={templateOptions}
              className="min-w-[150px]"
            />
          </div>
        </div>

        {/* Client Details */}
        <Accordion
          title="Client Details"
          isExpanded={expandedSections.clientDetails}
          onToggle={() => onToggleSection("clientDetails")}
        >
          <ClientDetailsForm
            data={data.billingAddress}
            onChange={(billingAddress) =>
              onDataChange({ ...data, billingAddress })
            }
          />
        </Accordion>

        {/* Invoice Details */}
        <Accordion
          title="Invoice Details"
          isExpanded={expandedSections.invoiceDetails}
          onToggle={() => onToggleSection("invoiceDetails")}
        >
          <InvoiceDetailsForm
            data={data.invoiceDetails}
            onChange={(invoiceDetails) =>
              onDataChange({ ...data, invoiceDetails })
            }
          />
        </Accordion>

        {/* Invoice Items */}
        <Accordion
          title="Invoice Items"
          isExpanded={expandedSections.invoiceItems}
          onToggle={() => onToggleSection("invoiceItems")}
        >
          <InvoiceItemsForm
            items={data.items}
            grossValue={data.grossValue}
            gstCalculation={data.gstCalculation}
            totalAmount={data.totalAmount}
            isInsideBangalore={data.billingAddress.isInsideBangalore}
            onItemChange={onItemChange}
            onAddItem={onAddItem}
            onRemoveItem={onRemoveItem}
          />
        </Accordion>

        {/* Additional Information */}
        <Accordion
          title="Additional Information"
          isExpanded={expandedSections.additionalInfo}
          onToggle={() => onToggleSection("additionalInfo")}
        >
          <AdditionalInfoForm
            data={data.additionalInfo}
            onChange={(additionalInfo) =>
              onDataChange({ ...data, additionalInfo })
            }
          />
        </Accordion>
      </div>
    </div>
  );
}
