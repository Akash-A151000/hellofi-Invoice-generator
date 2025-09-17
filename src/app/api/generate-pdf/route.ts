// app/api/generate-pdf/route.ts
import { NextRequest, NextResponse } from "next/server";
import { InvoiceData } from "@/types/invoice";

export async function POST(request: NextRequest) {
  try {
    const {
      invoiceData,
      format = "a4",
    }: { invoiceData: InvoiceData; format?: string } = await request.json();

    // Generate HTML content
    const htmlContent = generateInvoiceHTML(invoiceData, format === "a4");

    // For this implementation, we'll use puppeteer (you'll need to install it)
    // npm install puppeteer @types/puppeteer
    //
    // If you don't want to use puppeteer, you can use html-pdf or similar libraries
    // Or use client-side PDF generation with libraries like jsPDF

    // Simple approach: Return HTML for now and use client-side conversion
    // You can use libraries like html2pdf.js on the client side

    const response = new NextResponse(htmlContent, {
      headers: {
        "Content-Type": "text/html",
        "Content-Disposition": `inline; filename="invoice-${invoiceData.invoiceDetails.invoiceNumber}.html"`,
      },
    });

    return response;
  } catch (error) {
    console.error("PDF generation error:", error);
    return NextResponse.json(
      { error: "Failed to generate PDF" },
      { status: 500 }
    );
  }
}

function generateInvoiceHTML(data: InvoiceData, isA4: boolean): string {
  const formatCurrency = (amount: number) =>
    amount.toLocaleString("en-IN", { minimumFractionDigits: 2 });
  const formatDate = (dateString: string) =>
    new Date(dateString).toLocaleDateString("en-GB");

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>Invoice ${data.invoiceDetails.invoiceNumber}</title>
      <style>
        body { 
          font-family: Arial, sans-serif; 
          margin: 0; 
          padding: 20px; 
          background: white;
          color: black;
          font-size: 12px;
        }
        ${isA4 ? "@page { size: A4; margin: 1cm; }" : ""}
        .invoice-container { 
          border: 2px solid black; 
          width: 100%; 
          max-width: 800px;
          margin: 0 auto;
        }
        .header { 
          display: flex; 
          border-bottom: 1px solid black; 
        }
        .company-section { 
          width: 50%; 
          border-right: 1px solid black; 
          padding: 12px; 
        }
        .billing-section { 
          width: 50%; 
          padding: 12px; 
        }
        .company-logo { 
          font-size: 16px; 
          font-weight: bold; 
          color: #16a34a; 
          margin-bottom: 16px; 
        }
        .details-box { 
          border: 1px solid black; 
          padding: 8px; 
          font-size: 11px; 
          line-height: 1.4;
        }
        .details-title { 
          font-weight: bold; 
          text-decoration: underline; 
          margin-bottom: 4px; 
        }
        table { 
          width: 100%; 
          border-collapse: collapse; 
          font-size: 10px; 
        }
        th, td { 
          border: 1px solid black; 
          padding: 4px; 
          text-align: center; 
          vertical-align: top;
        }
        .text-left { 
          text-align: left; 
        }
        .footer { 
          display: flex; 
        }
        .footer-left { 
          width: 50%; 
          border-right: 1px solid black; 
          padding: 8px; 
          font-size: 10px; 
        }
        .footer-right { 
          width: 50%; 
          padding: 8px; 
          font-size: 11px; 
        }
        .terms-title { 
          font-weight: bold; 
          text-decoration: underline; 
          margin-bottom: 4px; 
        }
        .print-button {
          margin: 20px 0;
          text-align: center;
        }
        .print-button button {
          background: #16a34a;
          color: white;
          border: none;
          padding: 10px 20px;
          font-size: 14px;
          cursor: pointer;
          border-radius: 4px;
        }
        @media print {
          .print-button { display: none; }
          body { margin: 0; padding: 0; }
        }
      </style>
      <script src="https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js"></script>
    </head>
    <body>
      <div class="print-button">
        <button onclick="downloadPDF()">Download PDF</button>
        <button onclick="window.print()">Print</button>
      </div>
      
      <div class="invoice-container" id="invoice-content">
        <!-- Header -->
        <div class="header">
          <div class="company-section">
            <div class="company-logo">
              HelloFi Recommerce
            </div>
            <div class="details-box">
              <div class="details-title">Company Details</div>
              <div><strong>${data.companyDetails.name}</strong></div>
              <div>Address: ${data.companyDetails.address}</div>
              <div>Contact: ${data.companyDetails.contact}</div>
              <div>Email: ${data.companyDetails.email}</div>
              <div>GSTIN: ${data.companyDetails.gstin}</div>
            </div>
          </div>
          <div class="billing-section">
            <div style="margin-bottom: 16px; font-size: 11px;">
              <div>Invoice N. ${data.invoiceDetails.invoiceNumber}</div>
              <div>Invoice Date: ${formatDate(
                data.invoiceDetails.invoiceDate
              )}</div>
            </div>
            <div class="details-box">
              <div class="details-title">Billing Address</div>
              <div><strong>Name:</strong> ${
                data.billingAddress.name || "Client Name"
              }</div>
              <div><strong>Address:</strong> ${
                data.billingAddress.address || "Client Address"
              }</div>
              <div><strong>Email:</strong> ${
                data.billingAddress.email || "client@email.com"
              }</div>
              <div><strong>Contact:</strong> ${
                data.billingAddress.contactNumber || "Contact Number"
              }</div>
            </div>
          </div>
        </div>

        <!-- Items Table -->
        <table>
          <thead>
            <tr>
              <th rowspan="2" style="width: 40px;">S.NO.</th>
              <th rowspan="2" style="width: 200px;">PRODUCT</th>
              <th rowspan="2" style="width: 60px;">HSN/SAC</th>
              <th rowspan="2" style="width: 40px;">QTY</th>
              <th rowspan="2" style="width: 40px;">UOM</th>
              <th rowspan="2" style="width: 60px;">RATE</th>
              <th rowspan="2" style="width: 60px;">TOTAL</th>
              <th rowspan="2" style="width: 60px;">DISCOUNT</th>
              <th rowspan="2" style="width: 60px;">GROSS</th>
              ${
                data.billingAddress.isInsideBangalore
                  ? '<th colspan="2">CGST</th><th colspan="2">SGST</th>'
                  : '<th colspan="2">IGST</th>'
              }
            </tr>
            <tr>
              ${
                data.billingAddress.isInsideBangalore
                  ? "<th>Rate</th><th>Amount</th><th>Rate</th><th>Amount</th>"
                  : "<th>Rate</th><th>Amount</th>"
              }
            </tr>
          </thead>
          <tbody>
            ${data.items
              .map((item, index) => {
                // Use the GST amount from the item directly (margin-based calculation)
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

                return `
                <tr>
                  <td>${index + 1}</td>
                  <td class="text-left">
                    <strong>${item.product || "Product Name"}</strong>
                    <br><small>S/N: ${item.serialNumber || "N/A"}</small>
                  </td>
                  <td>${item.hsnSac}</td>
                  <td>${item.qty}</td>
                  <td>${item.uom}</td>
                  <td>₹${formatCurrency(item.rate)}</td>
                  <td>₹${formatCurrency(item.total)}</td>
                  <td>₹${formatCurrency(item.discount)}</td>
                  <td>₹${formatCurrency(item.gross)}</td>
                  ${
                    data.billingAddress.isInsideBangalore
                      ? `<td>9%</td><td>₹${formatCurrency(
                          cgstAmount
                        )}</td><td>9%</td><td>₹${formatCurrency(
                          sgstAmount
                        )}</td>`
                      : `<td>18%</td><td>₹${formatCurrency(igstAmount)}</td>`
                  }
                </tr>
              `;
              })
              .join("")}
            
            <!-- Total Row -->
            <tr style="font-weight: bold;">
              <td colspan="2"><strong>Total</strong></td>
              <td></td>
              <td></td>
              <td></td>
              <td>₹${formatCurrency(
                data.items.reduce((sum, item) => sum + item.qty * item.rate, 0)
              )}</td>
              <td>₹${formatCurrency(
                data.items.reduce((sum, item) => sum + item.total, 0)
              )}</td>
              <td>₹${formatCurrency(
                data.items.reduce((sum, item) => sum + item.discount, 0)
              )}</td>
              <td>₹${formatCurrency(data.grossValue)}</td>
              ${
                data.billingAddress.isInsideBangalore
                  ? `<td>-</td><td>₹${formatCurrency(
                      data.gstCalculation.cgst
                    )}</td><td>-</td><td>₹${formatCurrency(
                      data.gstCalculation.sgst
                    )}</td>`
                  : `<td>-</td><td>₹${formatCurrency(
                      data.gstCalculation.igst
                    )}</td>`
              }
            </tr>
          </tbody>
        </table>

        <!-- Footer -->
        <div class="footer">
          <div class="footer-left">
            <div style="margin-bottom: 12px;">
              <div class="terms-title">Invoice Terms:</div>
              <div>GST is calculated on the marginal value.</div>
              <div>Device is sold with Brand Warranty (Please visit Brand Service Centre incase of any issues).</div>
              <div>Warranty will be void in case of Liquid or Physical Damage.</div>
              <div>We accept BuyBack costs.</div>
              <div>Product taken out of our premises by the buyer in person or buyers representative shall not be taken back</div>
              <div>without any further internal issue assuming it has been physically checked by the said person in our office premises itself.</div>
            </div>
            <div style="margin-bottom: 12px;">
              <div class="terms-title">Bank Details</div>
              <div>Bank: ICICI Bank</div>
              <div>Account: 100805003848</div>
              <div>IFSC: ICIC0001008</div>
              <div>Branch: BANGALOREKORAMANGALA</div>
            </div>
            <div style="color: blue; text-decoration: underline;">
              T&C Applied https://hellofi.in/return-refund-policy (Please Ref to it)
            </div>
          </div>
          <div class="footer-right">
            <div>Gross Value: ₹${formatCurrency(data.grossValue)}</div>
            <div>Tax: ₹${formatCurrency(data.taxAmount)}</div>
            <div style="font-weight: bold; font-size: 14px;">Total: ₹${formatCurrency(
              data.totalAmount
            )}</div>
            <div style="margin-top: 8px;">Paid by Bank Transfer</div>
          </div>
        </div>
      </div>

      <script>
        function downloadPDF() {
          const element = document.getElementById('invoice-content');
          const opt = {
            margin: 10,
            filename: 'invoice-${data.invoiceDetails.invoiceNumber}.pdf',
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2 },
            jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
          };
          
          html2pdf().set(opt).from(element).save();
        }
      </script>
    </body>
    </html>
  `;
}
