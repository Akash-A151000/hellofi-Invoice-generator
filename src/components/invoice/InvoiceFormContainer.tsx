// components/invoice/InvoiceFormContainer.tsx
import React from "react";
import { Accordion } from "@/components/ui/Accordion";
import { FormSelect } from "@/components/ui/FormInput";
import { CompanyDetailsForm } from "@/components/forms/CompanyDetailsForm";
import { ClientDetailsForm } from "@/components/forms/ClientDetailsForm";
import { InvoiceDetailsForm } from "@/components/forms/InvoiceDetailsForm";
import { InvoiceItemsForm } from "@/components/forms/InvoiceItemsForm";
import { AdditionalInfoForm } from "@/components/forms/AdditionalInfoForm";
import { InvoiceData, InvoiceItem, ExchangeItem } from "@/types/invoice";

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
  // Exchange-related props
  onSaleTypeChange: (type: "direct" | "exchange") => void;
  onExchangeItemChange: <K extends keyof ExchangeItem>(
    index: number,
    field: K,
    value: ExchangeItem[K]
  ) => void;
  onAddExchangeItem: () => void;
  onRemoveExchangeItem: (index: number) => void;
  onExchangeValueChange: (value: number) => void;
}

export function InvoiceFormContainer({
  data,
  expandedSections,
  onToggleSection,
  onDataChange,
  onItemChange,
  onAddItem,
  onRemoveItem,
  onSaleTypeChange,
  onExchangeItemChange,
  onAddExchangeItem,
  onRemoveExchangeItem,
  onExchangeValueChange,
}: InvoiceFormContainerProps) {
  const templateOptions = [{ value: "default", label: "Default" }];

  // Provide default values for additionalInfo if it doesn't exist
  const additionalInfo = data.additionalInfo || {
    invoiceTerms:
      "• GST is calculated on the marginal value.\n• Device is sold with Brand Warranty (Please visit Brand Service Centre incase of any issues).\n• Warranty will be void in case of Liquid or Physical Damage.\n• We accept BuyBack costs.\n• Product taken out of our premises by the buyer in person or buyers representative shall not be taken back without any further internal issue assuming it has been physically checked by the said person in our office premises itself.",
    bankDetails:
      "• Bank: ICICI Bank\n• Account: 100805003848\n• IFSC: ICIC0001008\n• Branch: BANGALORE, KORAMANGALA",
    additionalNotes: "",
  };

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

        {/* Company Details */}
        <Accordion
          title="Company Details"
          isExpanded={expandedSections.companyDetails}
          onToggle={() => onToggleSection("companyDetails")}
        >
          <CompanyDetailsForm
            data={data.companyDetails}
            onChange={(companyDetails) =>
              onDataChange({ ...data, companyDetails })
            }
          />
        </Accordion>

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
            saleType={data.saleType}
            items={data.items}
            exchangeItems={data.exchangeItems}
            exchangeValue={data.exchangeValue}
            grossValue={data.grossValue}
            gstCalculation={data.gstCalculation}
            totalAmount={data.totalAmount}
            amountPaid={data.amountPaid}
            isInsideBangalore={data.billingAddress.isInsideBangalore}
            onSaleTypeChange={onSaleTypeChange}
            onItemChange={onItemChange}
            onAddItem={onAddItem}
            onRemoveItem={onRemoveItem}
            onExchangeItemChange={onExchangeItemChange}
            onAddExchangeItem={onAddExchangeItem}
            onRemoveExchangeItem={onRemoveExchangeItem}
            onExchangeValueChange={onExchangeValueChange}
          />
        </Accordion>

        {/* Additional Information */}
        <Accordion
          title="Additional Information"
          isExpanded={expandedSections.additionalInfo}
          onToggle={() => onToggleSection("additionalInfo")}
        >
          <AdditionalInfoForm
            data={additionalInfo}
            onChange={(newAdditionalInfo) =>
              onDataChange({ ...data, additionalInfo: newAdditionalInfo })
            }
          />
        </Accordion>
      </div>
    </div>
  );
}
