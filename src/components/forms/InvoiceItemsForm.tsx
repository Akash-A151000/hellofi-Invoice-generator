// components/forms/InvoiceItemsForm.tsx
import React from "react";
import { Plus, Trash2 } from "lucide-react";
import { FormInput, FormSelect } from "@/components/ui/FormInput";
import { InvoiceItem, GSTCalculation } from "@/types/invoice";
import { getHSNOptions } from "@/utils/hsn";

interface InvoiceItemsFormProps {
  items: InvoiceItem[];
  grossValue: number;
  gstCalculation: GSTCalculation;
  totalAmount: number;
  isInsideBangalore: boolean;
  onItemChange: <K extends keyof InvoiceItem>(
    index: number,
    field: K,
    value: InvoiceItem[K]
  ) => void;
  onAddItem: () => void;
  onRemoveItem: (index: number) => void;
}

export function InvoiceItemsForm({
  items,
  grossValue,
  gstCalculation,
  totalAmount,
  isInsideBangalore,
  onItemChange,
  onAddItem,
  onRemoveItem,
}: InvoiceItemsFormProps) {
  const uomOptions = [
    { value: "No", label: "No" },
    { value: "Pcs", label: "Pcs" },
    { value: "Kg", label: "Kg" },
    { value: "Lt", label: "Lt" },
  ];

  const hsnOptions = getHSNOptions();

  // State to track input string values separately from numeric values
  const [inputValues, setInputValues] = React.useState<{
    [key: string]: string;
  }>({});

  // Helper function to get input key
  const getInputKey = (index: number, field: string) => `${index}-${field}`;

  // Helper function to handle number input changes
  const handleNumberChange = (
    index: number,
    field: keyof InvoiceItem,
    value: string
  ) => {
    const inputKey = getInputKey(index, field);

    // Update the input string state
    setInputValues((prev) => ({
      ...prev,
      [inputKey]: value,
    }));

    // Handle empty string
    if (value === "" || value === ".") {
      onItemChange(index, field, 0 as InvoiceItem[typeof field]);
      return;
    }

    // Allow valid decimal patterns
    const validDecimalPattern = /^-?\d*\.?\d*$/;

    if (validDecimalPattern.test(value) && value !== "-" && value !== ".") {
      const numericValue = parseFloat(value);
      if (!isNaN(numericValue)) {
        // For fields that should be integers (like qty), parse as integer
        if (field === "qty") {
          const intValue = Math.max(0, Math.floor(numericValue));
          onItemChange(index, field, intValue as InvoiceItem[typeof field]);
        } else {
          // For decimal fields, parse as float
          onItemChange(
            index,
            field,
            Math.max(0, numericValue) as InvoiceItem[typeof field]
          );
        }
      }
    }
  };

  // Helper function to get display value for inputs
  const getInputValue = (
    index: number,
    field: keyof InvoiceItem,
    itemValue: number | string | undefined
  ): string => {
    const inputKey = getInputKey(index, field);

    // If we have a tracked input value, use it (preserves typing state)
    if (inputValues[inputKey] !== undefined) {
      return inputValues[inputKey];
    }

    // Otherwise, format the item value
    if (itemValue === 0 || itemValue === null || itemValue === undefined) {
      return "";
    }

    return itemValue.toString();
  };

  return (
    <div className="space-y-4">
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
                onChange={(e) => onItemChange(index, "product", e.target.value)}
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
                onChange={(e) => onItemChange(index, "hsnSac", e.target.value)}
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
              onChange={(e) => handleNumberChange(index, "qty", e.target.value)}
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

          {/* GST Breakdown for this item */}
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
        <span className="text-sm lg:text-base">Add Item</span>
      </button>

      {/* GST Summary */}
      <div className="bg-blue-50 rounded-lg p-3 lg:p-4 mt-6">
        <h4 className="font-medium text-gray-900 mb-3 text-sm lg:text-base">
          Tax Summary (Margin-based GST)
        </h4>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4 text-sm">
          <div>
            <span className="text-gray-600 block">
              Gross Value (Product Value):
            </span>
            <p className="font-medium text-sm lg:text-base">
              ₹{grossValue.toLocaleString()}
            </p>
          </div>

          {isInsideBangalore ? (
            <>
              <div>
                <span className="text-gray-600 block">CGST (9%):</span>
                <p className="font-medium text-sm lg:text-base">
                  ₹{gstCalculation.cgst.toLocaleString()}
                </p>
              </div>
              <div>
                <span className="text-gray-600 block">SGST (9%):</span>
                <p className="font-medium text-sm lg:text-base">
                  ₹{gstCalculation.sgst.toLocaleString()}
                </p>
              </div>
            </>
          ) : (
            <div>
              <span className="text-gray-600 block">IGST (18%):</span>
              <p className="font-medium text-sm lg:text-base">
                ₹{gstCalculation.igst.toLocaleString()}
              </p>
            </div>
          )}

          <div>
            <span className="text-gray-600 block">Total Amount:</span>
            <p className="font-bold text-base lg:text-lg text-green-600">
              ₹{totalAmount.toLocaleString()}
            </p>
          </div>
        </div>

        <div className="mt-3 text-xs text-gray-600">
          <p>
            <strong>Note:</strong> GST is calculated on margin value. The GST
            amount is part of your selling price, not added to it. Product value
            = Selling Price - GST Amount.
          </p>
          <p className="mt-1">
            <strong>Example:</strong> Selling Price ₹10,000 - GST ₹400 = Product
            Value ₹9,600. Final invoice total remains ₹10,000.
          </p>
        </div>

        {/* Summary breakdown for verification */}
        <div className="mt-4 p-3 bg-white rounded border text-xs">
          <h5 className="font-medium mb-2">Invoice Summary:</h5>
          <div className="space-y-1">
            <div className="flex justify-between">
              <span>Total Product Value (after discounts):</span>
              <span>₹{grossValue.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Total GST Amount:</span>
              <span>₹{gstCalculation.total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-medium border-t pt-1">
              <span>Final Invoice Total:</span>
              <span>₹{totalAmount.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
