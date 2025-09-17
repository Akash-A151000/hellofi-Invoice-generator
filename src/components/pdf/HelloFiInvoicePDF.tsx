import React from "react";

const HelloFiInvoicePDF = () => {
  return (
    <div className="w-[210mm] min-h-[297mm] mx-auto bg-white p-4 font-sans text-black">
      <div className="flex flex-row items-center ">
        {/* Main Invoice Container with Border */}
        <div className="border-2 border-black w-full">
          {/* Header Section */}
          <div className="flex border-b border-black">
            {/* Left side - Company Logo and Details */}
            <div className="w-1/2 border-r border-black p-3">
              {/* HelloFi Logo */}
              <div className="mb-4">
                <div className="text-2xl font-bold text-green-600 flex items-center">
                  <span className="text-blue-400 mr-1">📱</span>
                  <span className="text-green-500">HELLOFI</span>
                </div>
              </div>

              {/* Company Details Box */}
              <div className="border border-black p-2">
                <div className="text-xs font-bold mb-1 underline">
                  Company Details
                </div>
                <div className="text-xs leading-tight">
                  <div className="font-semibold">HelloFi Recommerce</div>
                  <div>
                    Address: #28, 1st Floor, 2nd Main Road, Above Land Corner
                  </div>
                  <div>
                    Koramangala 1st Block, Near to Wipro Park Bangalore - 560034
                  </div>
                  <div>Karnataka</div>
                  <div>Contact: 8150835583</div>
                  <div>Email id: contact@hellofi.in</div>
                  <div>GSTIN: 29AAGYH3386A1Z4</div>
                </div>
              </div>
            </div>

            {/* Right side - Tax Invoice and Billing */}
            <div className="w-1/2 p-3">
              <div className="text-xs mb-4">
                <div>Invoice N. HFI-000640/25-26</div>
                <div>Invoice Date: 21/07/2025</div>
              </div>

              {/* Billing Address Box */}
              <div className="border border-black p-2">
                <div className="text-xs font-bold mb-1 underline">
                  Billing Address
                </div>
                <div className="text-xs leading-tight">
                  <div>
                    <strong>Name:</strong> Suman Sarkar
                  </div>
                  <div>
                    <strong>Address:</strong> H Block, Mahalya Nagar, H14/4, 3rd
                    Floor, Above Gulshan Store,
                  </div>
                  <div>Opp Hitesh Mehta Park, New Delhi, 110017.</div>
                  <div>
                    <strong>Email id:</strong> oct04as@icloud.com
                  </div>
                  <div>
                    <strong>Contact Number:</strong> 9205584705
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Product Table */}
          <table className="w-full border-collapse text-xs">
            <thead>
              {/* First Header Row */}
              <tr>
                <th
                  className="border border-black p-1 text-center w-12"
                  rowSpan={3}
                >
                  S. NO.
                </th>
                <th
                  className="border border-black p-1 text-center w-60"
                  rowSpan={3}
                >
                  PRODUCT
                </th>
                <th
                  className="border border-black p-1 text-center w-16"
                  rowSpan={3}
                >
                  HSN/SAC
                </th>
                <th
                  className="border border-black p-1 text-center w-12"
                  rowSpan={3}
                >
                  QTY
                </th>
                <th
                  className="border border-black p-1 text-center w-12"
                  rowSpan={3}
                >
                  UOM
                </th>
                <th
                  className="border border-black p-1 text-center w-16"
                  rowSpan={3}
                >
                  RATE
                </th>
                <th
                  className="border border-black p-1 text-center w-16"
                  rowSpan={3}
                >
                  TOTAL
                </th>
                <th
                  className="border border-black p-1 text-center w-16"
                  rowSpan={3}
                >
                  DISCOUNT
                </th>
                <th
                  className="border border-black p-1 text-center w-16"
                  rowSpan={3}
                >
                  GROSS
                </th>
                <th className="border border-black p-1 text-center" colSpan={2}>
                  IGST
                </th>
                {/* <th className="border border-black p-1 text-center" colSpan={2}>
                  SGST
                </th> */}
              </tr>
              {/* Second Header Row */}
              <tr>
                <th className="border border-black p-1 text-center w-12">
                  Rate
                </th>
                <th className="border border-black p-1 text-center w-16">
                  Amount
                </th>
                {/* <th className="border border-black p-1 text-center w-12">
                  Rate
                </th>
                <th className="border border-black p-1 text-center w-16">
                  Amount
                </th> */}
              </tr>
              {/* Third Header Row */}
            </thead>
            <tbody>
              {/* First Data Row - with all the numerical values */}

              {/* Second Data Row - Product details */}
              <tr>
                <td className="border border-black p-1 text-center">1</td>
                <td className="border border-black p-1 text-left">
                  <div className="font-bold">
                    MacBook Pro M4 Max 14 1TB/36GB
                  </div>
                  <div className="text-xs">
                    S/N: <span className="font-bold">DXXHH4QKT0</span>
                  </div>
                </td>

                <td className="border border-black p-1 text-center">8471</td>
                <td className="border border-black p-1 text-center">1</td>
                <td className="border border-black p-1 text-center">No</td>
                <td className="border border-black p-1 text-center">349999</td>
                <td className="border border-black p-1 text-center">349999</td>
                <td className="border border-black p-1 text-center">
                  130914.25
                </td>
                <td className="border border-black p-1 text-center">
                  219084.75
                </td>
                <td className="border border-black p-1 text-center">18%</td>
                <td className="border border-black p-1 text-center">915.25</td>
                {/* <td className="border border-black p-1 text-center">0%</td>
                <td className="border border-black p-1 text-center">0.00</td> */}

                {/* <td className="border border-black p-1 text-center"></td>
              <td className="border border-black p-1 text-center"></td>
              <td className="border border-black p-1 text-center"></td>
              <td className="border border-black p-1 text-center"></td>
              <td className="border border-black p-1 text-center"></td>
              <td className="border border-black p-1 text-center"></td>
              <td className="border border-black p-1 text-center"></td>
              <td className="border border-black p-1 text-center"></td>
              <td className="border border-black p-1 text-center"></td>
              <td className="border border-black p-1 text-center"></td>
              <td className="border border-black p-1 text-center"></td> */}
              </tr>

              {/* Total Row */}
              <tr>
                <td
                  className="border border-black p-1 text-center font-bold"
                  colSpan={2}
                >
                  Total
                </td>

                <td className="border border-black p-1"></td>
                <td className="border border-black p-1 "></td>
                <td className="border border-black p-1 text-center"></td>
                <td className="border border-black p-1 text-center">
                  3,49,999.00
                </td>
                <td className="border border-black p-1 text-center">
                  3,49,999.00
                </td>
                <td className="border border-black p-1 text-center"></td>
                <td className="border border-black p-1 text-center">
                  2,19,084.75
                </td>
                <td className="border border-black p-1 text-center">-</td>
                <td className="border border-black p-1 text-center">915.25</td>
                {/* <td className="border border-black p-1"></td>
                <td className="border border-black p-1"></td> */}
              </tr>
            </tbody>
          </table>

          {/* Footer Section */}
          <div className="flex">
            {/* Left side - Terms and Bank Details */}
            <div className="w-1/2 border-r border-black p-2">
              <div className="mb-3">
                <div className="text-xs font-bold mb-1 underline">
                  Invoice Terms:
                </div>
                <div className="text-xs leading-tight">
                  <div>GST is calculated on the marginal value.</div>
                  <div>
                    Device is sold with Brand Warranty (Please visit Brand
                    Service Centre incase of any issues).
                  </div>
                  <div>
                    Warranty will be void in case of Liquid or Physical Damage.
                  </div>
                  <div>We accept BuyBack costs.</div>
                  <div>
                    Product taken out of our premises by the buyer in person or
                    buyers representative shall not be taken back
                  </div>
                  <div>
                    without any further internal issue assuming it has been
                    physically checked by the said person in our office
                  </div>
                  <div>premises itself.</div>
                </div>
              </div>

              <div className="mb-3">
                <div className="text-xs font-bold mb-1 underline">
                  Bank Details
                </div>
                <div className="text-xs">
                  <div>Bank: ICICI Bank</div>
                  <div>Account: 100805003848</div>
                  <div>IFSC: ICIC0001008</div>
                  <div>Branch: BANGALOREKORAMANGALA</div>
                </div>
              </div>

              <div className="text-xs">
                <span className="underline text-blue-600">
                  T&C Applied https://hellofi.in/return-refund-policy (Please
                  Ref to it)
                </span>
              </div>
            </div>

            {/* Right side - Totals */}
            <div className="w-1/2 p-2 flex flex-col">
              <div className="text-xs space-y-1">
                <div className="flex justify-between">
                  <span>Gross Value</span>
                  <span>2,19,084.75</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax</span>
                  <span>915.25</span>
                </div>
                <div className="flex justify-between font-bold">
                  <span>Total</span>
                  <span>2,20,000.00</span>
                </div>
                <div className="flex justify-between mt-2">
                  <span>Paid by Bank Transfer</span>
                  <span></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelloFiInvoicePDF;
