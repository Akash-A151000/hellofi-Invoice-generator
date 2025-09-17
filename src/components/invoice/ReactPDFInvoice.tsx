// components/invoice/ReactPDFInvoice.tsx
import React from "react";
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Image,
  pdf,
} from "@react-pdf/renderer";
import { InvoiceData } from "@/types/invoice";

interface ReactPDFInvoiceProps {
  data: InvoiceData;
}

// Create styles that match the original design
const styles = StyleSheet.create({
  page: {
    flexDirection: "column",
    backgroundColor: "#FFFFFF",
    padding: 15,
    fontFamily: "Helvetica",
    fontSize: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 16,
  },
  invoiceContainer: {
    borderWidth: 1,
    borderColor: "#000000",
    borderStyle: "solid",
    minHeight: 750,
  },
  headerSection: {
    flexDirection: "row",
    borderBottom: 1,
    borderBottomColor: "#000000",
    borderBottomStyle: "solid",
  },
  leftHeader: {
    width: "50%",
    borderRight: 1,
    borderRightColor: "#000000",
    borderRightStyle: "solid",
    flexDirection: "column",
  },
  rightHeader: {
    width: "50%",
    flexDirection: "column",
  },
  logoSection: {
    height: 113, // 30mm
    justifyContent: "center",
    alignItems: "center",
    padding: 15,
  },
  logo: {
    width: 120,
    height: 40,
  },
  companyDetailsSection: {
    borderTop: 1,
    borderTopColor: "#000000",
    borderTopStyle: "solid",
    padding: 15,
    height: 189, // 50mm
  },
  billingDetailsSection: {
    borderTop: 1,
    borderTopColor: "#000000",
    borderTopStyle: "solid",
    padding: 15,
    height: 189, // 50mm
  },
  invoiceDetailsSection: {
    height: 113, // 30mm
    justifyContent: "center",
    padding: 15,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: "bold",
    textDecoration: "underline",
    marginBottom: 8,
  },
  detailText: {
    fontSize: 12,
    marginBottom: 4,
    lineHeight: 1.4,
  },
  boldText: {
    fontWeight: "bold",
  },
  table: {
    display: "flex",
    flexDirection: "column",
    width: "100%",
    marginTop: 0,
  },
  tableRow: {
    flexDirection: "row",
  },
  tableColHeader: {
    width: "7.69%", // 100/13 columns
    borderWidth: 1,
    borderColor: "#000000",
    borderStyle: "solid",
    padding: 4,
    justifyContent: "center",
    alignItems: "center",
    minHeight: 30,
  },
  tableColProduct: {
    width: "15.38%", // Double width for product
    borderWidth: 1,
    borderColor: "#000000",
    borderStyle: "solid",
    padding: 4,
    justifyContent: "center",
    minHeight: 30,
  },
  tableColSNo: {
    width: "7.69%",
    borderWidth: 1,
    borderColor: "#000000",
    borderStyle: "solid",
    padding: 4,
    justifyContent: "center",
    alignItems: "center",
    minHeight: 30,
  },
  tableCellHeader: {
    fontSize: 11,
    fontWeight: "bold",
    textAlign: "center",
  },
  tableCell: {
    fontSize: 11,
    textAlign: "center",
  },
  tableCellLeft: {
    fontSize: 11,
    textAlign: "left",
  },
  footerSection: {
    flexDirection: "row",
  },
  footerLeft: {
    width: "50%",
    borderRight: 1,
    borderRightColor: "#000000",
    borderRightStyle: "solid",
    padding: 12,
  },
  footerRight: {
    width: "50%",
    padding: 12,
  },
  termsText: {
    fontSize: 11,
    lineHeight: 1.3,
    marginBottom: 2,
  },
  bankText: {
    fontSize: 11,
    marginBottom: 2,
  },
  linkText: {
    fontSize: 11,
    textDecoration: "underline",
    color: "#2563eb",
  },
  totalSection: {
    fontSize: 12,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  totalBold: {
    fontWeight: "bold",
  },
});

export const ReactPDFInvoice: React.FC<ReactPDFInvoiceProps> = ({ data }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-GB");
  };

  const formatCurrency = (amount: number) => {
    return amount.toLocaleString("en-IN", { minimumFractionDigits: 2 });
  };

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Title */}
        <Text style={styles.title}>Tax Invoice</Text>

        {/* Main Invoice Container */}
        <View style={styles.invoiceContainer}>
          {/* Header Section */}
          <View style={styles.headerSection}>
            {/* Left side - Company Logo and Details */}
            <View style={styles.leftHeader}>
              {/* Logo Section */}
              <View style={styles.logoSection}>
                <Text
                  style={{ fontSize: 16, fontWeight: "bold", color: "#2563eb" }}
                >
                  HelloFi Recommerce
                </Text>
              </View>

              {/* Company Details */}
              <View style={styles.companyDetailsSection}>
                <Text style={styles.sectionTitle}>Company Details</Text>
                <Text style={[styles.detailText, styles.boldText]}>
                  {data.companyDetails.name}
                </Text>
                <Text style={styles.detailText}>
                  <Text style={styles.boldText}>Address:</Text>{" "}
                  {data.companyDetails.address}
                </Text>
                <Text style={styles.detailText}>
                  <Text style={styles.boldText}>Contact:</Text>{" "}
                  {data.companyDetails.contact}
                </Text>
                <Text style={styles.detailText}>
                  <Text style={styles.boldText}>Email id:</Text>{" "}
                  {data.companyDetails.email}
                </Text>
                <Text style={styles.detailText}>
                  <Text style={styles.boldText}>GSTIN:</Text>{" "}
                  {data.companyDetails.gstin}
                </Text>
              </View>
            </View>

            {/* Right side - Invoice Details and Billing */}
            <View style={styles.rightHeader}>
              {/* Invoice Details */}
              <View style={styles.invoiceDetailsSection}>
                <Text style={styles.detailText}>
                  <Text style={styles.boldText}>Invoice N.</Text>{" "}
                  {data.invoiceDetails.invoiceNumber}
                </Text>
                <Text style={styles.detailText}>
                  <Text style={styles.boldText}>Invoice Date:</Text>{" "}
                  {formatDate(data.invoiceDetails.invoiceDate)}
                </Text>
              </View>

              {/* Billing Address */}
              <View style={styles.billingDetailsSection}>
                <Text style={styles.sectionTitle}>Billing Address</Text>
                <Text style={styles.detailText}>
                  <Text style={styles.boldText}>Name:</Text>{" "}
                  {data.billingAddress.name || "Client Name"}
                </Text>
                <Text style={styles.detailText}>
                  <Text style={styles.boldText}>Address:</Text>{" "}
                  {data.billingAddress.address || "Client Address"}
                </Text>
                <Text style={styles.detailText}>
                  <Text style={styles.boldText}>Email id:</Text>{" "}
                  {data.billingAddress.email || "client@email.com"}
                </Text>
                <Text style={styles.detailText}>
                  <Text style={styles.boldText}>Contact Number:</Text>{" "}
                  {data.billingAddress.contactNumber || "Contact Number"}
                </Text>
              </View>
            </View>
          </View>

          {/* Product Table */}
          <View style={styles.table}>
            {/* Table Header Row */}
            <View style={styles.tableRow}>
              <View style={styles.tableColSNo}>
                <Text style={styles.tableCellHeader}>S. NO.</Text>
              </View>
              <View style={styles.tableColProduct}>
                <Text style={styles.tableCellHeader}>PRODUCT</Text>
              </View>
              <View style={styles.tableColHeader}>
                <Text style={styles.tableCellHeader}>HSN/SAC</Text>
              </View>
              <View style={styles.tableColHeader}>
                <Text style={styles.tableCellHeader}>QTY</Text>
              </View>
              <View style={styles.tableColHeader}>
                <Text style={styles.tableCellHeader}>UOM</Text>
              </View>
              <View style={styles.tableColHeader}>
                <Text style={styles.tableCellHeader}>RATE</Text>
              </View>
              <View style={styles.tableColHeader}>
                <Text style={styles.tableCellHeader}>TOTAL</Text>
              </View>
              <View style={styles.tableColHeader}>
                <Text style={styles.tableCellHeader}>DISCOUNT</Text>
              </View>
              <View style={styles.tableColHeader}>
                <Text style={styles.tableCellHeader}>GROSS</Text>
              </View>
              {data.billingAddress.isInsideBangalore ? (
                <>
                  <View style={styles.tableColHeader}>
                    <Text style={styles.tableCellHeader}>CGST Rate</Text>
                  </View>
                  <View style={styles.tableColHeader}>
                    <Text style={styles.tableCellHeader}>CGST Amount</Text>
                  </View>
                  <View style={styles.tableColHeader}>
                    <Text style={styles.tableCellHeader}>SGST Rate</Text>
                  </View>
                  <View style={styles.tableColHeader}>
                    <Text style={styles.tableCellHeader}>SGST Amount</Text>
                  </View>
                </>
              ) : (
                <>
                  <View style={styles.tableColHeader}>
                    <Text style={styles.tableCellHeader}>IGST Rate</Text>
                  </View>
                  <View style={styles.tableColHeader}>
                    <Text style={styles.tableCellHeader}>IGST Amount</Text>
                  </View>
                </>
              )}
            </View>

            {/* Table Data Rows */}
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

              return (
                <View style={styles.tableRow} key={item.id}>
                  <View style={styles.tableColSNo}>
                    <Text style={styles.tableCell}>{index + 1}</Text>
                  </View>
                  <View style={styles.tableColProduct}>
                    <Text style={[styles.tableCellLeft, styles.boldText]}>
                      {item.product || "Product Name"}
                    </Text>
                    <Text style={[styles.tableCellLeft, { fontSize: 10 }]}>
                      S/N:{" "}
                      <Text style={styles.boldText}>
                        {item.serialNumber || "N/A"}
                      </Text>
                    </Text>
                  </View>
                  <View style={styles.tableColHeader}>
                    <Text style={styles.tableCell}>{item.hsnSac}</Text>
                  </View>
                  <View style={styles.tableColHeader}>
                    <Text style={styles.tableCell}>{item.qty}</Text>
                  </View>
                  <View style={styles.tableColHeader}>
                    <Text style={styles.tableCell}>{item.uom}</Text>
                  </View>
                  <View style={styles.tableColHeader}>
                    <Text style={styles.tableCell}>
                      {formatCurrency(item.rate)}
                    </Text>
                  </View>
                  <View style={styles.tableColHeader}>
                    <Text style={styles.tableCell}>
                      {formatCurrency(item.total)}
                    </Text>
                  </View>
                  <View style={styles.tableColHeader}>
                    <Text style={styles.tableCell}>
                      {formatCurrency(item.discount)}
                    </Text>
                  </View>
                  <View style={styles.tableColHeader}>
                    <Text style={styles.tableCell}>
                      {formatCurrency(item.gross)}
                    </Text>
                  </View>
                  {data.billingAddress.isInsideBangalore ? (
                    <>
                      <View style={styles.tableColHeader}>
                        <Text style={styles.tableCell}>9%</Text>
                      </View>
                      <View style={styles.tableColHeader}>
                        <Text style={styles.tableCell}>
                          {formatCurrency(cgstAmount)}
                        </Text>
                      </View>
                      <View style={styles.tableColHeader}>
                        <Text style={styles.tableCell}>9%</Text>
                      </View>
                      <View style={styles.tableColHeader}>
                        <Text style={styles.tableCell}>
                          {formatCurrency(sgstAmount)}
                        </Text>
                      </View>
                    </>
                  ) : (
                    <>
                      <View style={styles.tableColHeader}>
                        <Text style={styles.tableCell}>18%</Text>
                      </View>
                      <View style={styles.tableColHeader}>
                        <Text style={styles.tableCell}>
                          {formatCurrency(igstAmount)}
                        </Text>
                      </View>
                    </>
                  )}
                </View>
              );
            })}

            {/* Total Row */}
            <View style={styles.tableRow}>
              <View
                style={[styles.tableColSNo, { backgroundColor: "#f0f0f0" }]}
              >
                <Text style={styles.tableCellHeader}>Total</Text>
              </View>
              <View
                style={[styles.tableColProduct, { backgroundColor: "#f0f0f0" }]}
              >
                <Text style={styles.tableCellHeader}></Text>
              </View>
              <View style={styles.tableColHeader}>
                <Text style={styles.tableCell}></Text>
              </View>
              <View style={styles.tableColHeader}>
                <Text style={styles.tableCell}></Text>
              </View>
              <View style={styles.tableColHeader}>
                <Text style={styles.tableCell}></Text>
              </View>
              <View style={styles.tableColHeader}>
                <Text style={styles.tableCell}>
                  {formatCurrency(
                    data.items.reduce(
                      (sum, item) => sum + item.qty * item.rate,
                      0
                    )
                  )}
                </Text>
              </View>
              <View style={styles.tableColHeader}>
                <Text style={styles.tableCell}>
                  {formatCurrency(
                    data.items.reduce((sum, item) => sum + item.total, 0)
                  )}
                </Text>
              </View>
              <View style={styles.tableColHeader}>
                <Text style={styles.tableCell}>
                  {formatCurrency(
                    data.items.reduce((sum, item) => sum + item.discount, 0)
                  )}
                </Text>
              </View>
              <View style={styles.tableColHeader}>
                <Text style={styles.tableCell}>
                  {formatCurrency(data.grossValue)}
                </Text>
              </View>
              {data.billingAddress.isInsideBangalore ? (
                <>
                  <View style={styles.tableColHeader}>
                    <Text style={styles.tableCell}>-</Text>
                  </View>
                  <View style={styles.tableColHeader}>
                    <Text style={styles.tableCell}>
                      {formatCurrency(data.gstCalculation.cgst)}
                    </Text>
                  </View>
                  <View style={styles.tableColHeader}>
                    <Text style={styles.tableCell}>-</Text>
                  </View>
                  <View style={styles.tableColHeader}>
                    <Text style={styles.tableCell}>
                      {formatCurrency(data.gstCalculation.sgst)}
                    </Text>
                  </View>
                </>
              ) : (
                <>
                  <View style={styles.tableColHeader}>
                    <Text style={styles.tableCell}>-</Text>
                  </View>
                  <View style={styles.tableColHeader}>
                    <Text style={styles.tableCell}>
                      {formatCurrency(data.gstCalculation.igst)}
                    </Text>
                  </View>
                </>
              )}
            </View>
          </View>

          {/* Footer Section */}
          <View style={styles.footerSection}>
            {/* Left side - Terms and Bank Details */}
            <View style={styles.footerLeft}>
              <Text style={styles.sectionTitle}>Invoice Terms:</Text>
              <Text style={styles.termsText}>
                GST is calculated on the marginal value.
              </Text>
              <Text style={styles.termsText}>
                Device is sold with Brand Warranty (Please visit Brand Service
                Centre incase of any issues).
              </Text>
              <Text style={styles.termsText}>
                Warranty will be void in case of Liquid or Physical Damage.
              </Text>
              <Text style={styles.termsText}>We accept BuyBack costs.</Text>
              <Text style={styles.termsText}>
                Product taken out of our premises by the buyer in person or
                buyers representative shall not be taken back
              </Text>
              <Text style={styles.termsText}>
                without any further internal issue assuming it has been
                physically checked by the said person in our office
              </Text>
              <Text style={styles.termsText}>premises itself.</Text>

              <Text style={[styles.sectionTitle, { marginTop: 16 }]}>
                Bank Details
              </Text>
              <Text style={styles.bankText}>
                <Text style={styles.boldText}>Bank:</Text> ICICI Bank
              </Text>
              <Text style={styles.bankText}>
                <Text style={styles.boldText}>Account:</Text> 100805003848
              </Text>
              <Text style={styles.bankText}>
                <Text style={styles.boldText}>IFSC:</Text> ICIC0001008
              </Text>
              <Text style={styles.bankText}>
                <Text style={styles.boldText}>Branch:</Text>{" "}
                BANGALOREKORAMANGALA
              </Text>

              <Text style={[styles.linkText, { marginTop: 8 }]}>
                T&C Applied https://hellofi.in/return-refund-policy (Please Ref
                to it)
              </Text>
            </View>

            {/* Right side - Totals */}
            <View style={styles.footerRight}>
              <View style={styles.totalSection}>
                <View style={styles.totalRow}>
                  <Text style={styles.totalBold}>Gross Value</Text>
                  <Text>{formatCurrency(data.grossValue)}</Text>
                </View>
                <View style={styles.totalRow}>
                  <Text style={styles.totalBold}>Tax</Text>
                  <Text>{formatCurrency(data.taxAmount)}</Text>
                </View>
                <View style={styles.totalRow}>
                  <Text style={styles.totalBold}>Total</Text>
                  <Text style={styles.totalBold}>
                    {formatCurrency(data.totalAmount)}
                  </Text>
                </View>
                <View style={[styles.totalRow, { marginTop: 12 }]}>
                  <Text>Paid by Bank Transfer</Text>
                  <Text></Text>
                </View>
              </View>
            </View>
          </View>
        </View>
      </Page>
    </Document>
  );
};
