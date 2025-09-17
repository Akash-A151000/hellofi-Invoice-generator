// components/invoice/InvoicePreview.tsx
import React from "react";
import { InvoiceData } from "@/types/invoice";

interface InvoicePreviewProps {
  data: InvoiceData;
}

export function InvoicePreview({ data }: InvoicePreviewProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-GB");
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      {/* Invoice Header */}
      <div className="bg-gray-50 p-4 lg:p-6 border-b border-gray-200">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <span className="text-green-600 text-xl">🏢</span>
            </div>
            <h2 className="text-xl lg:text-2xl font-bold text-green-600">
              {data.companyDetails.name || "HELLOFI"}
            </h2>
          </div>
          <div className="text-sm lg:text-base text-gray-600">
            <p className="font-semibold">
              Invoice N. {data.invoiceDetails.invoiceNumber}
            </p>
            <p>Invoice Date: {formatDate(data.invoiceDetails.invoiceDate)}</p>
          </div>
        </div>
      </div>

      {/* Company and Billing Details */}
      <div className="p-4 lg:p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Company Details */}
          <div className="border border-gray-200 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-2">
              Company Details
            </h3>
            <div className="text-sm text-gray-600 space-y-1">
              <p className="font-medium">{data.companyDetails.name}</p>
              <p>{data.companyDetails.address}</p>
              <p>Contact: {data.companyDetails.contact}</p>
              <p>Email: {data.companyDetails.email}</p>
              <p>GSTIN: {data.companyDetails.gstin}</p>
            </div>
          </div>

          {/* Billing Address */}
          <div className="border border-gray-200 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-2">
              Billing Address
            </h3>
            <div className="text-sm text-gray-600 space-y-1">
              <p className="font-medium">
                Name: {data.billingAddress.name || "Client Name"}
              </p>
              <p>Address: {data.billingAddress.address || "Client Address"}</p>
              <p>Email: {data.billingAddress.email || "client@email.com"}</p>
              <p>
                Contact: {data.billingAddress.contactNumber || "Contact Number"}
              </p>
            </div>
          </div>
        </div>

        {/* Invoice Details */}
        <div className="mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
            <div>
              <span className="text-gray-600">Serial Number:</span>
              <p className="font-medium">{data.invoiceDetails.serialNumber}</p>
            </div>
            <div>
              <span className="text-gray-600">Date:</span>
              <p className="font-medium">
                {formatDate(data.invoiceDetails.invoiceDate)}
              </p>
            </div>
            <div>
              <span className="text-gray-600">Currency:</span>
              <p className="font-medium">{data.invoiceDetails.currency}</p>
            </div>
          </div>
        </div>

        {/* Items Table */}
        <div className="overflow-x-auto mb-6">
          <table className="w-full border border-gray-200">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="px-2 lg:px-4 py-2 text-left text-xs lg:text-sm font-medium">
                  S.NO.
                </th>
                <th className="px-2 lg:px-4 py-2 text-left text-xs lg:text-sm font-medium">
                  PRODUCT
                </th>
                <th className="px-2 lg:px-4 py-2 text-left text-xs lg:text-sm font-medium">
                  HSN/SAC
                </th>
                <th className="px-2 lg:px-4 py-2 text-left text-xs lg:text-sm font-medium">
                  QTY
                </th>
                <th className="px-2 lg:px-4 py-2 text-left text-xs lg:text-sm font-medium">
                  UOM
                </th>
                <th className="px-2 lg:px-4 py-2 text-left text-xs lg:text-sm font-medium">
                  RATE
                </th>
                <th className="px-2 lg:px-4 py-2 text-left text-xs lg:text-sm font-medium">
                  TOTAL
                </th>
                <th className="px-2 lg:px-4 py-2 text-left text-xs lg:text-sm font-medium">
                  DISCOUNT
                </th>
                <th className="px-2 lg:px-4 py-2 text-left text-xs lg:text-sm font-medium">
                  GROSS
                </th>
                {data.billingAddress.isInsideBangalore ? (
                  <>
                    <th className="px-2 lg:px-4 py-2 text-center text-xs lg:text-sm font-medium">
                      CGST
                    </th>
                    <th className="px-2 lg:px-4 py-2 text-center text-xs lg:text-sm font-medium">
                      SGST
                    </th>
                  </>
                ) : (
                  <th className="px-2 lg:px-4 py-2 text-center text-xs lg:text-sm font-medium">
                    IGST
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              {data.items.map((item, index) => (
                <tr key={item.id} className="border-b border-gray-200">
                  <td className="px-2 lg:px-4 py-2 text-xs lg:text-sm">
                    {index + 1}
                  </td>
                  <td className="px-2 lg:px-4 py-2 text-xs lg:text-sm">
                    {item.product || "Product Name"}
                  </td>
                  <td className="px-2 lg:px-4 py-2 text-xs lg:text-sm">
                    {item.hsnSac}
                  </td>
                  <td className="px-2 lg:px-4 py-2 text-xs lg:text-sm">
                    {item.qty}
                  </td>
                  <td className="px-2 lg:px-4 py-2 text-xs lg:text-sm">
                    {item.uom}
                  </td>
                  <td className="px-2 lg:px-4 py-2 text-xs lg:text-sm">
                    ₹{item.rate.toLocaleString()}
                  </td>
                  <td className="px-2 lg:px-4 py-2 text-xs lg:text-sm">
                    ₹{item.total.toLocaleString()}
                  </td>
                  <td className="px-2 lg:px-4 py-2 text-xs lg:text-sm">
                    ₹{item.discount.toLocaleString()}
                  </td>
                  <td className="px-2 lg:px-4 py-2 text-xs lg:text-sm">
                    ₹{item.gross.toLocaleString()}
                  </td>
                  {data.billingAddress.isInsideBangalore ? (
                    <>
                      <td className="px-2 lg:px-4 py-2 text-center text-xs lg:text-sm">
                        9%
                      </td>
                      <td className="px-2 lg:px-4 py-2 text-center text-xs lg:text-sm">
                        9%
                      </td>
                    </>
                  ) : (
                    <td className="px-2 lg:px-4 py-2 text-center text-xs lg:text-sm">
                      18%
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Summary */}
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Left side - Terms */}
          <div className="flex-1">
            <h4 className="font-semibold text-gray-900 mb-2">Invoice Terms:</h4>
            <div className="text-xs lg:text-sm text-gray-600 space-y-1">
              <p>GST is calculated on the marginal value.</p>
              <p>
                Device is sold with Brand Warranty (Please visit Brand Service
                Centre incase of any issues).
              </p>
              <p>Warranty will be void in case of Liquid or Physical Damage.</p>
              <p>We accept BuyBack costs.</p>
            </div>
          </div>

          {/* Right side - Totals */}
          <div className="w-full lg:w-80">
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Gross Value:</span>
                  <span className="font-medium">
                    ₹{data.grossValue.toLocaleString()}
                  </span>
                </div>

                {data.billingAddress.isInsideBangalore ? (
                  <>
                    <div className="flex justify-between">
                      <span>CGST (9%):</span>
                      <span className="font-medium">
                        ₹{data.gstCalculation.cgst.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>SGST (9%):</span>
                      <span className="font-medium">
                        ₹{data.gstCalculation.sgst.toLocaleString()}
                      </span>
                    </div>
                  </>
                ) : (
                  <div className="flex justify-between">
                    <span>IGST (18%):</span>
                    <span className="font-medium">
                      ₹{data.gstCalculation.igst.toLocaleString()}
                    </span>
                  </div>
                )}

                <div className="border-t border-gray-300 pt-2">
                  <div className="flex justify-between text-base font-bold">
                    <span>Total:</span>
                    <span>₹{data.totalAmount.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
