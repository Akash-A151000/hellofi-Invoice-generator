// components/forms/InvoiceItemsForm.tsx
import React from "react";
import { Plus, Trash2 } from "lucide-react";
import { FormInput, FormSelect } from "@/components/ui/FormInput";
import { InvoiceItem, ExchangeItem, GSTCalculation } from "@/types/invoice";
import { getHSNOptions } from "@/utils/hsn";

interface InvoiceItemsFormProps {
  saleType: "direct" | "exchange";
  items: InvoiceItem[];
  exchangeItems: ExchangeItem[];
  exchangeValue: number;
  grossValue: number;
  gstCalculation: GSTCalculation;
  totalAmount: number;
  amountPaid: number;
  isInsideBangalore: boolean;
  onSaleTypeChange: (type: "direct" | "exchange") => void;
  onItemChange: <K extends keyof InvoiceItem>(
    index: number,
    field: K,
    value: InvoiceItem[K]
  ) => void;
  onAddItem: () => void;
  onRemoveItem: (index: number) => void;
  onExchangeItemChange: <K extends keyof ExchangeItem>(
    index: number,
    field: K,
    value: ExchangeItem[K]
  ) => void;
  onAddExchangeItem: () => void;
  onRemoveExchangeItem: (index: number) => void;
  onExchangeValueChange: (value: number) => void;
}

export function InvoiceItemsForm({
  saleType,
  items,
  exchangeItems,
  exchangeValue,
  grossValue,
  gstCalculation,
  totalAmount,
  amountPaid,
  isInsideBangalore,
  onSaleTypeChange,
  onItemChange,
  onAddItem,
  onRemoveItem,
  onExchangeItemChange,
  onAddExchangeItem,
  onRemoveExchangeItem,
  onExchangeValueChange,
}: InvoiceItemsFormProps) {
  const uomOptions = [
    { value: "No", label: "No" },
    { value: "Pcs", label: "Pcs" },
    { value: "Kg", label: "Kg" },
    { value: "Lt", label: "Lt" },
  ];

  const hsnOptions = getHSNOptions();

  const [inputValues, setInputValues] = React.useState<{
    [key: string]: string;
  }>({});

  // Add state for exchange value input
  const [exchangeValueInput, setExchangeValueInput] =
    React.useState<string>("");

  const getInputKey = (index: number, field: string) => `${index}-${field}`;

  const handleNumberChange = (
    index: number,
    field: keyof InvoiceItem,
    value: string
  ) => {
    const inputKey = getInputKey(index, field);

    setInputValues((prev) => ({
      ...prev,
      [inputKey]: value,
    }));

    if (value === "" || value === ".") {
      onItemChange(index, field, 0 as InvoiceItem[typeof field]);
      return;
    }

    const validDecimalPattern = /^-?\d*\.?\d*$/;

    if (validDecimalPattern.test(value) && value !== "-" && value !== ".") {
      const numericValue = parseFloat(value);
      if (!isNaN(numericValue)) {
        if (field === "qty") {
          const intValue = Math.max(0, Math.floor(numericValue));
          onItemChange(index, field, intValue as InvoiceItem[typeof field]);
        } else {
          onItemChange(
            index,
            field,
            Math.max(0, numericValue) as InvoiceItem[typeof field]
          );
        }
      }
    }
  };

  // Handle exchange value input change
  const handleExchangeValueChange = (value: string) => {
    // Only allow valid decimal patterns (numbers, dot, empty)
    const validDecimalPattern = /^-?\d*\.?\d*$/;

    // If the value doesn't match the pattern, don't update the state
    if (value !== "" && !validDecimalPattern.test(value)) {
      return;
    }

    setExchangeValueInput(value);

    if (value === "" || value === ".") {
      onExchangeValueChange(0);
      return;
    }

    if (validDecimalPattern.test(value) && value !== "-" && value !== ".") {
      const numericValue = parseFloat(value);
      if (!isNaN(numericValue)) {
        onExchangeValueChange(Math.max(0, numericValue));
      }
    }
  };

  // Get display value for exchange input
  const getExchangeValueDisplay = (): string => {
    if (exchangeValueInput !== "") {
      return exchangeValueInput;
    }

    if (exchangeValue === 0) {
      return "";
    }

    return exchangeValue.toString();
  };

  const getInputValue = (
    index: number,
    field: keyof InvoiceItem,
    itemValue: number | string | undefined
  ): string => {
    const inputKey = getInputKey(index, field);

    if (inputValues[inputKey] !== undefined) {
      return inputValues[inputKey];
    }

    if (itemValue === 0 || itemValue === null || itemValue === undefined) {
      return "";
    }

    return itemValue.toString();
  };

  return (
    <div className="space-y-4">
      {/* Sale Type Selection */}
      <div className="space-y-2">
        <h4 className="font-medium text-gray-900">Sale Type</h4>
        <div className="flex flex-col sm:flex-row gap-3">
          <div
            onClick={() => onSaleTypeChange("direct")}
            className={`flex items-center gap-3 px-4 py-3 border-2 rounded-lg cursor-pointer transition-all ${
              saleType === "direct"
                ? "border-green-500 bg-green-50 ring-2 ring-green-200"
                : "border-gray-300 bg-white hover:border-gray-400"
            }`}
          >
            <span className="text-sm font-medium text-gray-900">
              Direct Sale
            </span>
          </div>

          <div
            onClick={() => onSaleTypeChange("exchange")}
            className={`flex items-center gap-3 px-4 py-3 border-2 rounded-lg cursor-pointer transition-all ${
              saleType === "exchange"
                ? "border-orange-500 bg-orange-50 ring-2 ring-orange-200"
                : "border-gray-300 bg-white hover:border-gray-400"
            }`}
          >
            <span className="text-sm font-medium text-gray-900">Exchange</span>
          </div>
        </div>
      </div>

      {/* Regular Items */}
      <div className="space-y-4">
        <h4 className="font-medium text-gray-900">Products</h4>
        {items.map((item, index) => (
          <div
            key={item.id}
            className="border border-gray-200 rounded-lg p-3 lg:p-4 bg-white"
          >
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-medium text-gray-900 text-sm lg:text-base">
                Item {index + 1}
              </h4>
              {items.length > 1 && (
                <button
                  type="button"
                  onClick={() => onRemoveItem(index)}
                  className="text-red-600 hover:text-red-700 p-1 transition-colors"
                  aria-label={`Remove item ${index + 1}`}
                  title={`Remove item ${index + 1}`}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
              <div className="sm:col-span-2">
                <FormInput
                  label="Product"
                  value={item.product}
                  onChange={(e) =>
                    onItemChange(index, "product", e.target.value)
                  }
                  placeholder="Product name"
                  required
                />
              </div>

              <div className="sm:col-span-2">
                <FormInput
                  label="Serial Number"
                  value={item.serialNumber || ""}
                  onChange={(e) =>
                    onItemChange(index, "serialNumber", e.target.value)
                  }
                  placeholder="Enter serial number"
                />
              </div>

              <div className="sm:col-span-2">
                <FormSelect
                  label="HSN/SAC Code"
                  value={item.hsnSac}
                  onChange={(e) =>
                    onItemChange(index, "hsnSac", e.target.value)
                  }
                  options={[
                    { value: "", label: "Select HSN Code" },
                    ...hsnOptions,
                  ]}
                  required
                />
              </div>

              <FormInput
                label="Quantity"
                type="number"
                value={getInputValue(index, "qty", item.qty)}
                onChange={(e) =>
                  handleNumberChange(index, "qty", e.target.value)
                }
                min="1"
                step="1"
                placeholder="1"
                required
              />

              <FormSelect
                label="UOM"
                value={item.uom}
                onChange={(e) => onItemChange(index, "uom", e.target.value)}
                options={uomOptions}
              />

              <FormInput
                label="Rate"
                type="number"
                value={getInputValue(index, "rate", item.rate)}
                onChange={(e) =>
                  handleNumberChange(index, "rate", e.target.value)
                }
                min="0"
                step="0.01"
                placeholder="0.00"
                required
              />

              <FormInput
                label="Discount"
                type="number"
                value={getInputValue(index, "discount", item.discount)}
                onChange={(e) =>
                  handleNumberChange(index, "discount", e.target.value)
                }
                min="0"
                step="0.01"
                placeholder="0.00"
              />

              <FormInput
                label={
                  isInsideBangalore
                    ? "GST Amount (CGST+SGST)"
                    : "GST Amount (IGST)"
                }
                type="number"
                value={getInputValue(index, "gstAmount", item.gstAmount || 0)}
                onChange={(e) =>
                  handleNumberChange(index, "gstAmount", e.target.value)
                }
                min="0"
                step="0.01"
                placeholder="0.00"
              />

              <FormInput
                label="Total"
                type="number"
                value={item.total.toFixed(2)}
                readOnly
                className="bg-gray-50"
              />

              <FormInput
                label="Gross (After Discount)"
                type="number"
                value={item.gross.toFixed(2)}
                readOnly
                className="bg-gray-50"
              />
            </div>

            {item.gstAmount && item.gstAmount > 0 && (
              <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                <h5 className="text-sm font-medium text-gray-700 mb-2">
                  GST Breakdown for this item:
                </h5>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 text-xs">
                  {isInsideBangalore ? (
                    <>
                      <div>
                        <span className="text-gray-600">CGST (9%):</span>
                        <p className="font-medium">
                          ₹{((item.gstAmount || 0) / 2).toFixed(2)}
                        </p>
                      </div>
                      <div>
                        <span className="text-gray-600">SGST (9%):</span>
                        <p className="font-medium">
                          ₹{((item.gstAmount || 0) / 2).toFixed(2)}
                        </p>
                      </div>
                    </>
                  ) : (
                    <div>
                      <span className="text-gray-600">IGST (18%):</span>
                      <p className="font-medium">
                        ₹{(item.gstAmount || 0).toFixed(2)}
                      </p>
                    </div>
                  )}
                  <div>
                    <span className="text-gray-600">Product Value:</span>
                    <p className="font-medium">₹{item.gross.toFixed(2)}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Final Amount:</span>
                    <p className="font-medium">
                      ₹{(item.gross + (item.gstAmount || 0)).toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}

        <button
          type="button"
          onClick={onAddItem}
          className="flex items-center justify-center gap-2 px-4 py-3 border border-dashed border-gray-300 rounded-lg text-gray-600 hover:text-gray-900 hover:border-gray-400 transition-colors w-full"
        >
          <Plus className="h-4 w-4" />
          <span className="text-sm lg:text-base">Add Product</span>
        </button>
      </div>

      {/* Exchange Items Section - Only show if exchange type */}
      {saleType === "exchange" && (
        <div className="space-y-4 mt-6 border-t-2 border-orange-200 pt-6">
          <div className="flex items-center justify-between">
            <h4 className="font-medium text-gray-900">Exchange Items</h4>
            <span className="text-sm text-gray-600">
              Serial numbers optional
            </span>
          </div>

          {exchangeItems.map((item, index) => (
            <div
              key={item.id}
              className="border border-orange-200 rounded-lg p-3 lg:p-4 bg-orange-50"
            >
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-medium text-orange-900 text-sm lg:text-base">
                  Exchange Item {index + 1}
                </h4>
                {exchangeItems.length > 1 && (
                  <button
                    type="button"
                    onClick={() => onRemoveExchangeItem(index)}
                    className="text-red-600 hover:text-red-700 p-1 transition-colors"
                    aria-label={`Remove exchange item ${index + 1}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 lg:gap-4">
                <FormInput
                  label="Exchange Product Name"
                  value={item.productName}
                  onChange={(e) =>
                    onExchangeItemChange(index, "productName", e.target.value)
                  }
                  placeholder="Enter product name"
                  required
                />

                <FormInput
                  label="Serial Number (Optional)"
                  value={item.serialNumber || ""}
                  onChange={(e) =>
                    onExchangeItemChange(index, "serialNumber", e.target.value)
                  }
                  placeholder="Enter serial number"
                />
              </div>
            </div>
          ))}

          <button
            type="button"
            onClick={onAddExchangeItem}
            className="flex items-center justify-center gap-2 px-4 py-3 border border-dashed border-orange-300 rounded-lg text-orange-600 hover:text-orange-900 hover:border-orange-400 transition-colors w-full bg-orange-50"
          >
            <Plus className="h-4 w-4" />
            <span className="text-sm lg:text-base">Add Exchange Item</span>
          </button>

          {/* Exchange Value Input - FIXED */}
          <div className="mt-4 p-4 bg-orange-50 border border-orange-200 rounded-lg">
            <FormInput
              label="Total Exchange Value"
              type="text"
              value={getExchangeValueDisplay()}
              onChange={(e) => handleExchangeValueChange(e.target.value)}
              placeholder="0.00"
              required
            />
            <p className="text-xs text-gray-600 mt-2">
              Enter the total value of all exchange items
            </p>
          </div>
        </div>
      )}

      {/* Summary */}
      <div className="bg-blue-50 rounded-lg p-3 lg:p-4 mt-6">
        <h4 className="font-medium text-gray-900 mb-3 text-sm lg:text-base">
          Invoice Summary
        </h4>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Gross Value:</span>
            <span className="font-medium">₹{grossValue.toLocaleString()}</span>
          </div>

          {isInsideBangalore ? (
            <>
              <div className="flex justify-between">
                <span className="text-gray-600">CGST (9%):</span>
                <span className="font-medium">
                  ₹{gstCalculation.cgst.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">SGST (9%):</span>
                <span className="font-medium">
                  ₹{gstCalculation.sgst.toLocaleString()}
                </span>
              </div>
            </>
          ) : (
            <div className="flex justify-between">
              <span className="text-gray-600">IGST (18%):</span>
              <span className="font-medium">
                ₹{gstCalculation.igst.toLocaleString()}
              </span>
            </div>
          )}

          <div className="flex justify-between border-t border-gray-300 pt-2">
            <span className="font-medium">Total Amount:</span>
            <span className="font-bold text-base lg:text-lg text-green-600">
              ₹{totalAmount.toLocaleString()}
            </span>
          </div>

          {saleType === "exchange" && (
            <>
              <div className="flex justify-between text-orange-600">
                <span className="font-medium">Exchange Value:</span>
                <span className="font-bold">
                  - ₹{exchangeValue.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between border-t border-gray-300 pt-2">
                <span className="font-bold">Amount to be Paid:</span>
                <span className="font-bold text-base lg:text-lg text-blue-600">
                  ₹{amountPaid.toLocaleString()}
                </span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
