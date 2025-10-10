// components/invoice/DynamicInvoicePreview.tsx
import React from "react";
import { InvoiceData } from "@/types/invoice";
import Image from "next/image";

interface AdditionalInfoData {
  invoiceTerms: string;
  bankDetails: string;
  additionalNotes: string;
}

interface DynamicInvoicePreviewProps {
  data: InvoiceData;
  additionalInfo?: AdditionalInfoData;
  isA4Format?: boolean;
}

export function DynamicInvoicePreview({
  data,
  additionalInfo,
  isA4Format = false,
}: DynamicInvoicePreviewProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-GB");
  };

  const formatCurrency = (amount: number) => {
    return amount.toLocaleString("en-IN", { minimumFractionDigits: 2 });
  };

  const formatTextWithBullets = (text: string) => {
    if (!text) return null;

    return text.split("\n").map((line, index) => (
      <div key={index} className="mb-1">
        {line.trim()}
      </div>
    ));
  };

  const defaultInvoiceTerms = `• GST is calculated on the marginal value.
- Device is sold with Brand Warranty (Please visit Brand Service Centre incase of any issues).
- Warranty will be void in case of Liquid or Physical Damage.
- We accept BuyBack costs.
- Product taken out of our premises by the buyer in person or buyers representative shall not be taken back without any further internal issue assuming it has been physically checked by the said person in our office premises itself.`;

  const defaultBankDetails = `• Bank: ICICI Bank
- Account: 100805003848
- IFSC: ICIC0001008
- Branch: BANGALORE, KORAMANGALA`;

  return (
    <div
      className="invoice-preview-container w-[210mm] min-h-[297mm] mx-auto bg-white p-4 pb-1 text-black scale-50 md:scale-75 lg:scale-100 origin-top flex flex-col"
      style={{ fontFamily: "Calibri, sans-serif", fontSize: "14px" }}
    >
      <div className="flex justify-center mb-4">
        <h1 className="font-bold text-4xl">Tax Invoice</h1>
      </div>

      <div className="flex flex-row items-center ">
        <div className="border border-black w-full flex flex-col">
          {/* Header Section */}
          <div className="flex border-b border-black">
            <div className="w-1/2 border-r border-black flex flex-col">
              <div className="h-[30mm] flex items-center justify-center p-4">
                <Image
                  src="/official/Company.PNG"
                  alt="HelloFi Logo"
                  width={130}
                  height={80}
                  className=""
                />
              </div>

              <div className="border-t border-black p-3 h-[48mm] overflow-hidden">
                <div
                  style={{ fontSize: "15px", fontWeight: "bold" }}
                  className="mb-2 underline"
                >
                  Company Details
                </div>
                <div style={{ fontSize: "14px" }} className="leading-tight">
                  <div style={{ fontWeight: "bold" }}>
                    {data.companyDetails.name}
                  </div>
                  <div>
                    <span style={{ fontWeight: "bold" }}>Address:</span>{" "}
                    {data.companyDetails.address}
                  </div>
                  <div>
                    <span style={{ fontWeight: "bold" }}>Contact:</span>{" "}
                    {data.companyDetails.contact}
                  </div>
                  <div>
                    <span style={{ fontWeight: "bold" }}>Email id:</span>{" "}
                    {data.companyDetails.email}
                  </div>
                  <div>
                    <span style={{ fontWeight: "bold" }}>GSTIN:</span>{" "}
                    {data.companyDetails.gstin}
                  </div>
                </div>
              </div>
            </div>

            <div className="w-1/2 flex flex-col">
              <div className="h-[30mm] flex flex-col justify-center p-4">
                <div style={{ fontSize: "15px" }} className="space-y-2">
                  <div>
                    <span style={{ fontWeight: "bold" }}>Invoice N.</span>{" "}
                    <span style={{ fontWeight: "bold" }}>
                      {data.invoiceDetails.invoiceNumber}
                    </span>
                  </div>
                  <div>
                    <span style={{ fontWeight: "bold" }}>Invoice Date:</span>{" "}
                    <span style={{ fontWeight: "bold" }}>
                      {formatDate(data.invoiceDetails.invoiceDate)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="border-t border-black p-3 h-[48mm] overflow-hidden">
                <div
                  style={{ fontSize: "15px", fontWeight: "bold" }}
                  className="mb-2 underline"
                >
                  Billing Address
                </div>
                <div style={{ fontSize: "14px" }} className="leading-tight">
                  <div>
                    <span style={{ fontWeight: "bold" }}>Name:</span>{" "}
                    {data.billingAddress.name || "Client Name"}
                  </div>
                  <div>
                    <span style={{ fontWeight: "bold" }}>Address:</span>{" "}
                    {data.billingAddress.address || "Client Address"}
                  </div>
                  <div>
                    <span style={{ fontWeight: "bold" }}>Email id:</span>{" "}
                    {data.billingAddress.email || "client@email.com"}
                  </div>
                  <div>
                    <span style={{ fontWeight: "bold" }}>Contact Number:</span>{" "}
                    {data.billingAddress.contactNumber || "Contact Number"}
                  </div>
                  {data.billingAddress.gstNumber && (
                    <div>
                      <span style={{ fontWeight: "bold" }}>GSTIN:</span>{" "}
                      {data.billingAddress.gstNumber}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Product Table */}
          <table
            className="w-full border-collapse"
            style={{ fontSize: "12px" }}
          >
            <thead>
              <tr>
                <th
                  style={{
                    borderRight: "1px solid black",
                    padding: "4px",
                    textAlign: "center",
                  }}
                  rowSpan={2}
                >
                  S. NO.
                </th>
                <th
                  style={{
                    borderRight: "1px solid black",
                    padding: "4px",
                    textAlign: "center",
                  }}
                  rowSpan={2}
                >
                  PRODUCT
                </th>
                <th
                  style={{
                    borderRight: "1px solid black",
                    padding: "4px",
                    textAlign: "center",
                  }}
                  rowSpan={2}
                >
                  HSN/SAC
                </th>
                <th
                  style={{
                    borderRight: "1px solid black",
                    padding: "4px",
                    textAlign: "center",
                  }}
                  rowSpan={2}
                >
                  QTY
                </th>
                <th
                  style={{
                    borderRight: "1px solid black",
                    padding: "4px",
                    textAlign: "center",
                  }}
                  rowSpan={2}
                >
                  UOM
                </th>
                <th
                  style={{
                    borderRight: "1px solid black",
                    padding: "4px",
                    textAlign: "center",
                  }}
                  rowSpan={2}
                >
                  RATE
                </th>
                <th
                  style={{
                    borderRight: "1px solid black",
                    padding: "4px",
                    textAlign: "center",
                  }}
                  rowSpan={2}
                >
                  TOTAL
                </th>
                <th
                  style={{
                    borderRight: "1px solid black",
                    padding: "4px",
                    textAlign: "center",
                  }}
                  rowSpan={2}
                >
                  DISCOUNT
                </th>
                <th
                  style={{
                    borderRight: "1px solid black",
                    padding: "4px",
                    textAlign: "center",
                  }}
                  rowSpan={2}
                >
                  GROSS
                </th>

                {data.billingAddress.isInsideBangalore ? (
                  <>
                    <th
                      style={{
                        borderRight: "1px solid black",
                        padding: "4px",
                        textAlign: "center",
                      }}
                      colSpan={2}
                    >
                      CGST
                    </th>
                    <th
                      style={{
                        padding: "4px",
                        textAlign: "center",
                      }}
                      colSpan={2}
                    >
                      SGST
                    </th>
                  </>
                ) : (
                  <th
                    style={{
                      padding: "4px",
                      textAlign: "center",
                    }}
                    colSpan={2}
                  >
                    IGST
                  </th>
                )}
              </tr>
              <tr>
                {data.billingAddress.isInsideBangalore ? (
                  <>
                    <th
                      style={{
                        border: "1px solid black",
                        padding: "4px",
                        textAlign: "center",
                      }}
                    >
                      Rate
                    </th>
                    <th
                      style={{
                        border: "1px solid black",
                        padding: "4px",
                        textAlign: "center",
                      }}
                    >
                      Amount
                    </th>
                    <th
                      style={{
                        border: "1px solid black",
                        padding: "4px",
                        textAlign: "center",
                      }}
                    >
                      Rate
                    </th>
                    <th
                      style={{
                        borderTop: "1px solid black",
                        padding: "4px",
                        textAlign: "center",
                      }}
                    >
                      Amount
                    </th>
                  </>
                ) : (
                  <>
                    <th
                      style={{
                        border: "1px solid black",
                        padding: "4px",
                        textAlign: "center",
                      }}
                    >
                      Rate
                    </th>
                    <th
                      style={{
                        borderTop: "1px solid black",
                        padding: "4px",
                        textAlign: "center",
                      }}
                    >
                      Amount
                    </th>
                  </>
                )}
              </tr>
            </thead>
            <tbody>
              {/* Regular Items with Exchange Items grouped below */}
              {/* Regular Items */}
              {data.items.map((item, index) => {
                const gstAmount = item.gstAmount || 0;
                const cgstAmount = data.billingAddress.isInsideBangalore
                  ? gstAmount / 2
                  : 0;
                const sgstAmount = data.billingAddress.isInsideBangalore
                  ? gstAmount / 2
                  : 0;
                const igstAmount = !data.billingAddress.isInsideBangalore
                  ? gstAmount
                  : 0;

                // Check if this is the last item and there are exchange items
                const isLastItem = index === data.items.length - 1;
                const hasExchangeItems =
                  data.saleType === "exchange" &&
                  data.exchangeItems &&
                  data.exchangeItems.length > 0;
                const totalRowsForThisItem =
                  isLastItem && hasExchangeItems
                    ? 1 + data.exchangeItems.length
                    : 1;

                return (
                  <React.Fragment key={item.id}>
                    {/* Main Product Row */}
                    <tr>
                      <td
                        className="border border-l-0 p-1 text-center"
                        rowSpan={totalRowsForThisItem}
                      >
                        {index + 1}
                      </td>
                      <td className="border border-black p-1 text-left">
                        <div style={{ fontWeight: "bold", fontSize: "12px" }}>
                          {item.product || "Product Name"}
                        </div>
                        <div style={{ fontSize: "11px" }}>
                          S/N:{" "}
                          <span style={{ fontWeight: "bold" }}>
                            {item.serialNumber || "N/A"}
                          </span>
                        </div>
                      </td>
                      <td className="border border-black p-1 text-center">
                        {item.hsnSac ? item.hsnSac.substring(0, 4) : ""}
                      </td>
                      <td className="border border-black p-1 text-center">
                        {item.qty}
                      </td>
                      <td className="border border-black p-1 text-center">
                        {item.uom}
                      </td>
                      <td className="border border-black p-1 text-center">
                        {formatCurrency(item.rate)}
                      </td>
                      <td className="border border-black p-1 text-center">
                        {formatCurrency(item.total)}
                      </td>
                      <td className="border border-black p-1 text-center">
                        {formatCurrency(item.discount)}
                      </td>
                      <td className="border border-black p-1 text-center">
                        {formatCurrency(item.gross)}
                      </td>

                      {data.billingAddress.isInsideBangalore ? (
                        <>
                          <td className="border border-black p-1 text-center">
                            9%
                          </td>
                          <td className="border border-black p-1 text-center">
                            {formatCurrency(cgstAmount)}
                          </td>
                          <td className="border border-black p-1 text-center">
                            9%
                          </td>
                          <td className="border border-r-0 p-1 text-center">
                            {formatCurrency(sgstAmount)}
                          </td>
                        </>
                      ) : (
                        <>
                          <td className="border border-black p-1 text-center">
                            18%
                          </td>
                          <td className="border border-r-0 p-1 text-center">
                            {formatCurrency(igstAmount)}
                          </td>
                        </>
                      )}
                    </tr>

                    {/* Exchange Item Rows - Show ALL exchange items only after the LAST product */}
                    {isLastItem &&
                      hasExchangeItems &&
                      data.exchangeItems.map((exchangeItem, exchIdx) => (
                        <tr
                          key={`exchange-${exchIdx}`}
                          className="bg-orange-50"
                        >
                          <td className="border-l-0 border-b border-black p-1 text-left">
                            <div style={{ fontSize: "12px" }}>
                              Exchange with{" "}
                              <span style={{ fontWeight: "600" }}>
                                {exchangeItem.productName || "Exchange Item"}
                              </span>
                            </div>
                            {exchangeItem.serialNumber && (
                              <div
                                style={{
                                  fontSize: "11px",
                                }}
                              >
                                S/N:{" "}
                                <span style={{ fontWeight: "bold" }}>
                                  {exchangeItem.serialNumber}
                                </span>
                              </div>
                            )}
                          </td>
                          <td className="border-b border-black p-1 text-center"></td>
                          <td className="border-b border-black p-1 text-center"></td>
                          <td className="border-b border-black p-1 text-center"></td>
                          <td className="border-b border-black p-1 text-center"></td>
                          <td className="border-b border-black p-1 text-center"></td>
                          <td className="border-b border-black p-1 text-center"></td>
                          <td className="border-b border-black p-1 text-center"></td>
                          {data.billingAddress.isInsideBangalore ? (
                            <>
                              <td className="border-b border-black p-1 text-center"></td>
                              <td className="border-b border-black p-1 text-center"></td>
                              <td className="border-b border-black p-1 text-center"></td>
                              <td className="border-b border-r-0 p-1 text-center"></td>
                            </>
                          ) : (
                            <>
                              <td className="border-b border-black p-1 text-center"></td>
                              <td className="border-b border-r-0 p-1 text-center"></td>
                            </>
                          )}
                        </tr>
                      ))}
                  </React.Fragment>
                );
              })}

              {/* Total Row */}
              <tr>
                <td
                  className="border border-l-0 p-1 text-center"
                  style={{ fontWeight: "bold" }}
                  colSpan={2}
                >
                  Total
                </td>
                <td className="border border-black p-1"></td>
                <td className="border border-black p-1"></td>
                <td className="border border-black p-1 text-center"></td>
                <td className="border border-black p-1 text-center">
                  {formatCurrency(
                    data.items.reduce(
                      (sum, item) => sum + item.qty * item.rate,
                      0
                    )
                  )}
                </td>
                <td className="border border-black p-1 text-center">
                  {formatCurrency(
                    data.items.reduce((sum, item) => sum + item.total, 0)
                  )}
                </td>
                <td className="border border-black p-1 text-center">
                  {formatCurrency(
                    data.items.reduce((sum, item) => sum + item.discount, 0)
                  )}
                </td>
                <td className="border border-black p-1 text-center">
                  {formatCurrency(data.grossValue)}
                </td>

                {data.billingAddress.isInsideBangalore ? (
                  <>
                    <td className="border border-black p-1 text-center">-</td>
                    <td className="border border-black p-1 text-center">
                      {formatCurrency(data.gstCalculation.cgst)}
                    </td>
                    <td className="border border-black p-1 text-center">-</td>
                    <td className="border border-r-0 p-1 text-center">
                      {formatCurrency(data.gstCalculation.sgst)}
                    </td>
                  </>
                ) : (
                  <>
                    <td className="border border-black p-1 text-center">-</td>
                    <td className="border border-r-0 p-1 text-center">
                      {formatCurrency(data.gstCalculation.igst)}
                    </td>
                  </>
                )}
              </tr>
            </tbody>
          </table>

          {/* Footer Section */}
          <div className="flex flex-grow">
            <div className="w-1/2 border-r border-black p-2">
              <div className="mb-4">
                <div
                  style={{ fontSize: "15px", fontWeight: "bold" }}
                  className="mb-2 underline"
                >
                  Invoice Terms:
                </div>
                <div style={{ fontSize: "13px" }} className="leading-tight">
                  {formatTextWithBullets(
                    additionalInfo?.invoiceTerms || defaultInvoiceTerms
                  )}
                </div>
              </div>

              <div className="mb-4">
                <div
                  style={{ fontSize: "15px", fontWeight: "bold" }}
                  className="mb-2 underline"
                >
                  Bank Details
                </div>
                <div style={{ fontSize: "13px" }}>
                  {formatTextWithBullets(
                    additionalInfo?.bankDetails || defaultBankDetails
                  )}
                </div>
              </div>

              {additionalInfo?.additionalNotes && (
                <div className="mb-4">
                  <div
                    style={{ fontSize: "14px", fontWeight: "bold" }}
                    className="mb-2 underline"
                  >
                    Additional Notes
                  </div>
                  <div style={{ fontSize: "13px" }} className="leading-tight">
                    {formatTextWithBullets(additionalInfo.additionalNotes)}
                  </div>
                </div>
              )}

              <div style={{ fontSize: "12px" }}>
                <span>T&C Applied </span>
                <a
                  href="https://hellofi.in/return-refund-policy"
                  className="underline text-blue-600"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    color: "#2563eb",
                    textDecoration: "underline",
                  }}
                >
                  https://hellofi.in/return-refund-policy
                </a>
              </div>
            </div>

            <div className="w-1/2 p-2 flex flex-col justify-between">
              <div style={{ fontSize: "14px" }} className="space-y-2">
                <div className="flex justify-between">
                  <span style={{ fontWeight: "bold" }}>Gross Value</span>
                  <span>{formatCurrency(data.grossValue)}</span>
                </div>
                <div className="flex justify-between">
                  <span style={{ fontWeight: "bold" }}>Tax</span>
                  <span>{formatCurrency(data.taxAmount)}</span>
                </div>
                <div
                  className="flex justify-between"
                  style={{ fontWeight: "bold" }}
                >
                  <span>Total</span>
                  <span>{formatCurrency(data.totalAmount)}</span>
                </div>

                {data.saleType === "exchange" && (
                  <>
                    <div
                      className="flex justify-between"
                      style={{ color: "#d97706" }}
                    >
                      <span style={{ fontWeight: "bold" }}>Exchange Value</span>
                      <span style={{ fontWeight: "bold" }}>
                        - {formatCurrency(data.exchangeValue)}
                      </span>
                    </div>
                    <div
                      className="flex justify-between border-t pt-2"
                      style={{ fontWeight: "bold", fontSize: "16px" }}
                    >
                      <span>Amount Paid</span>
                      <span>{formatCurrency(data.amountPaid)}</span>
                    </div>
                  </>
                )}

                <div className="flex justify-between mt-3">
                  <span>
                    Paid by {data.billingAddress.paidBy || "Bank Transfer"}
                  </span>
                  <span></span>
                </div>
              </div>
              <div
                className="flex flex-col gap-2 justify-center"
                style={{ fontSize: "14px" }}
              >
                <div className="flex justify-center">
                  <Image
                    src={"/official/Stamp.png"}
                    alt="hellofi stamp"
                    width={100}
                    height={100}
                  />
                </div>
                <div className="flex justify-center">
                  <h6 className="font-bold border-t-2">Authorized Signature</h6>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-auto">
        <div
          style={{ fontSize: "10px", fontStyle: "italic" }}
          className="text-center"
        >
          This is a computer generated invoice and does not require physical
          signature for validity.
          <br />
          For any queries, please contact us at the above mentioned details.
        </div>
      </div>
    </div>
  );
}
