import { Document, Image, Page, StyleSheet, Text, View } from '@react-pdf/renderer';
import { format } from 'date-fns';
import { PaymentSummary, paymentTotals } from './PaymentSummary';
import { documentCompanyEmail } from '../../utils/companyEmail';
import homeLogo from '../../../assets/logo.png';
import pestLogo from '../../../assets/logo2.png';

const C = { ink: '#202833', muted: '#5c6671', blue: '#176847', pale: '#eaf4ec', line: '#000000', white: '#ffffff' };
const s = StyleSheet.create({
  page: { paddingTop: 28, paddingHorizontal: 34, paddingBottom: 28, fontFamily: 'Helvetica', fontSize: 8, color: C.ink },
  topLabel: { textAlign: 'right', fontSize: 7, color: C.muted, marginBottom: 5 },
  header: { flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1.5, borderBottomColor: C.line, paddingBottom: 10 },
  logo: { width: 48, height: 48, objectFit: 'contain', marginRight: 10 },
  seller: { flex: 1 }, sellerName: { fontSize: 15, fontWeight: 'bold', marginBottom: 4, color: C.ink },
  sellerLine: { fontSize: 7.2, lineHeight: 1.4, color: C.muted },
  invoiceTitle: { width: 150, textAlign: 'right', fontSize: 16, fontWeight: 'bold', color: C.blue },
  banner: { marginTop: 8, paddingVertical: 5, paddingHorizontal: 7, backgroundColor: C.pale, borderWidth: 1, borderColor: C.line, textAlign: 'center', fontSize: 9, fontWeight: 'bold', color: C.blue },
  info: { flexDirection: 'row', borderLeftWidth: 1, borderRightWidth: 1, borderBottomWidth: 1, borderColor: C.line },
  infoCol: { flex: 1, padding: 8, borderRightWidth: 1, borderRightColor: C.line, minHeight: 104 },
  infoColLast: { flex: 1, borderRightWidth: 0 },
  infoTitle: { fontSize: 8, fontWeight: 'bold', color: C.blue, marginBottom: 6 },
  infoLine: { fontSize: 7.1, lineHeight: 1.45, marginBottom: 2 },
  infoLabel: { fontSize: 6.6, color: C.muted },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 3 },
  value: { fontSize: 7.1, fontWeight: 'bold', textAlign: 'right', maxWidth: 105 },
  table: { borderLeftWidth: 1, borderRightWidth: 1, borderColor: C.line },
  tableHead: { flexDirection: 'row', backgroundColor: C.pale, borderBottomWidth: 1, borderColor: C.line, minHeight: 26, alignItems: 'center' },
  tableRow: { flexDirection: 'row', borderBottomWidth: 1, borderColor: C.line, minHeight: 36 },
  cell: { paddingVertical: 6, paddingHorizontal: 4, borderRightWidth: 1, borderRightColor: C.line, fontSize: 7, lineHeight: 1.3 },
  cellHead: { fontSize: 6.8, fontWeight: 'bold', textAlign: 'center', color: C.ink },
  cNo: { width: 27, textAlign: 'center' }, cParticular: { flex: 1 }, cHsn: { width: 52, textAlign: 'center' },
  cQty: { width: 40, textAlign: 'right' }, cRate: { width: 69, textAlign: 'right' }, cTax: { width: 55, textAlign: 'right' }, cTotal: { width: 74, textAlign: 'right', borderRightWidth: 0 },
  itemName: { fontWeight: 'bold', fontSize: 7.3, marginBottom: 3 }, itemDesc: { color: C.muted, fontSize: 6.7 },
  summary: { flexDirection: 'row', borderLeftWidth: 1, borderRightWidth: 1, borderBottomWidth: 1, borderColor: C.line },
  summaryLeft: { flex: 1, padding: 8, borderRightWidth: 1, borderRightColor: C.line, minHeight: 48 },
  summaryRight: { width: 235 }, summaryTitle: { fontSize: 7.5, fontWeight: 'bold', marginBottom: 5 },
  sumRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 4, paddingHorizontal: 8, borderBottomWidth: 1, borderBottomColor: C.line },
  sumText: { fontSize: 7.2 }, totalRow: { backgroundColor: C.pale, borderBottomWidth: 0 }, totalText: { fontSize: 9, fontWeight: 'bold', color: C.blue },
  taxSummary: { flexDirection: 'row', borderLeftWidth: 1, borderRightWidth: 1, borderBottomWidth: 1, borderColor: C.line },
  taxCell: { flex: 1, padding: 6, borderRightWidth: 1, borderRightColor: C.line, fontSize: 7 }, taxCellLast: { borderRightWidth: 0 },
  taxLabel: { color: C.muted, fontSize: 6.5, marginBottom: 3 }, taxValue: { fontWeight: 'bold' },
  footer: { flexDirection: 'row', borderLeftWidth: 1, borderRightWidth: 1, borderBottomWidth: 1, borderColor: C.line, minHeight: 105 },
  terms: { flex: 1, padding: 8, borderRightWidth: 1, borderRightColor: C.line }, termsTitle: { fontSize: 7.5, fontWeight: 'bold', color: C.blue, marginBottom: 5 },
  termsLine: { fontSize: 6.8, lineHeight: 1.4, color: C.muted, marginBottom: 2 },
  sign: { width: 205, padding: 9, justifyContent: 'space-between', alignItems: 'center' }, signFor: { alignSelf: 'flex-start', fontSize: 7.2 },
  signLine: { width: 130, borderTopWidth: 1, borderTopColor: C.line, textAlign: 'center', paddingTop: 5, fontSize: 7 },
  bottom: { marginTop: 5, textAlign: 'center', fontSize: 6.3, color: C.muted },
});

const money = (value) => Number(value || 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const dateLabel = (value) => value ? format(new Date(value), 'dd-MMM-yyyy') : '—';
const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
const underThousand = (n) => n < 20 ? ones[n] : n < 100 ? `${tens[Math.floor(n / 10)]}${n % 10 ? ` ${ones[n % 10]}` : ''}` : `${ones[Math.floor(n / 100)]} Hundred${n % 100 ? ` ${underThousand(n % 100)}` : ''}`;
const amountInWords = (amount) => {
  let value = Math.round(Number(amount) || 0);
  if (!value) return 'Zero Rupees Only';
  const parts = [];
  for (const [label, divisor] of [['Crore', 10000000], ['Lakh', 100000], ['Thousand', 1000]]) {
    const unit = Math.floor(value / divisor);
    if (unit) parts.push(`${underThousand(unit)} ${label}`);
    value %= divisor;
  }
  if (value) parts.push(underThousand(value));
  return `${parts.join(' ')} Rupees Only`;
};

export function GeneralInvoiceDocument({ data }) {
  const company = data?.companySnapshot || {};
  const logo = data?.companyId === 'greenshield-pest' || /pest control/i.test(company.name || '') ? pestLogo : homeLogo;
  const customer = data?.customerSnapshot || {};
  const items = data?.items?.length ? data.items : [{ description: data?.serviceSnapshot?.name || 'Service', quantity: 1, unitPrice: data?.totalAmount, amount: data?.totalAmount }];
  const subtotal = Number(data?.subtotal) || items.reduce((sum, item) => sum + (Number(item.amount) || Number(item.quantity || 1) * Number(item.unitPrice || 0)), 0);
  const gstRate = Number(data?.gstRate) || 0;
  const gstAmount = Number(data?.gstAmount) || subtotal * gstRate / 100;
  const total = Number(data?.totalAmount) || subtotal + gstAmount;
  const local = !/\b(andhra pradesh|arunachal pradesh|assam|bihar|chhattisgarh|goa|gujarat|haryana|himachal pradesh|jharkhand|karnataka|kerala|madhya pradesh|maharashtra|manipur|meghalaya|mizoram|nagaland|odisha|punjab|rajasthan|sikkim|tamil nadu|telangana|tripura|uttar pradesh|uttarakhand|delhi|puducherry|ladakh|jammu and kashmir)\b/i.test(customer.location || '');
  const cgst = local ? gstAmount / 2 : 0;
  const sgst = local ? gstAmount / 2 : 0;
  const igst = local ? 0 : gstAmount;
  const terms = Array.isArray(data?.terms) && data.terms.length ? data.terms : ['Prices are in INR. Applicable taxes are shown above.', 'Please contact GreenShield Pest Control for any invoice questions.'];
  const bank = company.bankDetails || {};
  const itemRowHeight = Math.max(52, Math.floor(220 / items.length));
  return (
    <Document>
      <Page size="A4" style={s.page}>
        <Text style={s.topLabel}>{data?.paymentStatus === 'PAID' ? 'PAID INVOICE' : 'ORIGINAL FOR RECIPIENT'}</Text>
        <View style={s.header}>
          <Image src={logo} style={s.logo} />
          <View style={s.seller}>
            <Text style={s.sellerName}>{company.name || 'GreenShield Pest Control'}</Text>
            {company.address ? <Text style={s.sellerLine}>{company.address}</Text> : null}
            {company.phone ? <Text style={s.sellerLine}>Phone: {company.phone}</Text> : null}
            <Text style={s.sellerLine}>Email: {documentCompanyEmail(data)}</Text>
            {(data?.gstNumber || company.gstin) ? <Text style={s.sellerLine}>GSTIN: {data.gstNumber || company.gstin}</Text> : null}
          </View>
          <Text style={s.invoiceTitle}>TAX INVOICE</Text>
        </View>
        <Text style={s.banner}>INVOICE DETAILS AND CUSTOMER INFORMATION</Text>
        <View style={s.info}>
          <View style={s.infoCol}>
            <Text style={s.infoTitle}>Details of Buyer | Billed to</Text>
            <Text style={s.infoLine}>Name: {customer.name || '—'}</Text>
            <Text style={s.infoLine}>Address: {customer.location || '—'}</Text>
            <Text style={s.infoLine}>Phone: {customer.phone || '—'}</Text>
            <Text style={s.infoLine}>GSTIN: {customer.gstin || '—'}</Text>
          </View>
          <View style={s.infoCol}>
            <Text style={s.infoTitle}>Details of Consignee | Shipped to</Text>
            <Text style={s.infoLine}>Name: {customer.name || '—'}</Text>
            <Text style={s.infoLine}>Address: {customer.location || '—'}</Text>
            <Text style={s.infoLine}>Phone: {customer.phone || '—'}</Text>
            <Text style={s.infoLine}>Country: India</Text>
          </View>
          <View style={[s.infoCol, s.infoColLast]}>
            <View style={s.row}><Text style={s.infoLabel}>Invoice No.</Text><Text style={s.value}>{data?.invoiceNumber || '—'}</Text></View>
            <View style={s.row}><Text style={s.infoLabel}>Invoice Date</Text><Text style={s.value}>{dateLabel(data?.generatedAt)}</Text></View>
            <View style={s.row}><Text style={s.infoLabel}>Due Date</Text><Text style={s.value}>{dateLabel(data?.dueDate)}</Text></View>
            <View style={s.row}><Text style={s.infoLabel}>Payment</Text><Text style={s.value}>{data?.paymentStatus || 'UNPAID'}</Text></View>
          </View>
        </View>
        <View style={s.table}>
          <View style={s.tableHead}>
            <Text style={[s.cell, s.cellHead, s.cNo]}>No.</Text><Text style={[s.cell, s.cellHead, s.cParticular]}>Product / Service</Text>
            <Text style={[s.cell, s.cellHead, s.cHsn]}>HSN / SAC</Text><Text style={[s.cell, s.cellHead, s.cQty]}>Qty</Text>
            <Text style={[s.cell, s.cellHead, s.cRate]}>Rate</Text><Text style={[s.cell, s.cellHead, s.cTax]}>Taxable</Text>
            <Text style={[s.cell, s.cellHead, s.cTotal]}>Total</Text>
          </View>
          {items.map((item, index) => {
            const qty = Number(item.quantity) || 1;
            const amount = Number(item.amount) || qty * Number(item.unitPrice || 0);
            return <View key={`${item.description}-${index}`} style={[s.tableRow, { minHeight: itemRowHeight }]} wrap={false}>
              <Text style={[s.cell, s.cNo]}>{index + 1}</Text>
              <View style={[s.cell, s.cParticular]}><Text style={s.itemName}>{item.description || 'Service'}</Text>{item.details || item.notes ? <Text style={s.itemDesc}>{item.details || item.notes}</Text> : null}</View>
              <Text style={[s.cell, s.cHsn]}>{item.hsnSac || '—'}</Text><Text style={[s.cell, s.cQty]}>{qty.toFixed(2)}</Text>
              <Text style={[s.cell, s.cRate]}>{money(item.unitPrice)}</Text><Text style={[s.cell, s.cTax]}>{money(amount)}</Text>
              <Text style={[s.cell, s.cTotal]}>{money(amount + amount * gstRate / 100)}</Text>
            </View>;
          })}
        </View>
        <View style={s.summary}>
          <View style={s.summaryLeft}><Text style={s.summaryTitle}>Total in words</Text><Text style={s.termsLine}>{amountInWords(total)}</Text></View>
          <View style={s.summaryRight}>
            <View style={s.sumRow}><Text style={s.sumText}>Taxable Amount</Text><Text style={s.sumText}>INR {money(subtotal)}</Text></View>
            {local ? <><View style={s.sumRow}><Text style={s.sumText}>Add: CGST ({gstRate / 2}%)</Text><Text style={s.sumText}>INR {money(cgst)}</Text></View><View style={s.sumRow}><Text style={s.sumText}>Add: SGST ({gstRate / 2}%)</Text><Text style={s.sumText}>INR {money(sgst)}</Text></View></> : <View style={s.sumRow}><Text style={s.sumText}>Add: IGST ({gstRate}%)</Text><Text style={s.sumText}>INR {money(igst)}</Text></View>}
            <View style={[s.sumRow, s.totalRow]}><Text style={s.totalText}>Total after tax</Text><Text style={s.totalText}>INR {money(total)}</Text></View>
          </View>
        </View>
        <PaymentSummary invoice={data} />
        <View style={s.taxSummary}>
          <View style={s.summaryLeft}><Text style={s.taxLabel}>Tax summary</Text><Text style={s.taxValue}>{local ? 'CGST + SGST' : 'IGST'}</Text></View>
          <View style={s.summaryLeft}><Text style={s.taxLabel}>Taxable amount</Text><Text style={s.taxValue}>INR {money(subtotal)}</Text></View>
          <View style={s.summaryLeft}><Text style={s.taxLabel}>Total tax</Text><Text style={s.taxValue}>INR {money(gstAmount)}</Text></View>
          <View style={[s.summaryLeft, { borderRightWidth: 0 }]}><Text style={s.taxLabel}>Amount due</Text><Text style={s.taxValue}>INR {money(paymentTotals(data).balance)}</Text></View>
        </View>
        <View style={s.footer}>
          <View style={s.terms}><Text style={s.termsTitle}>Terms / Declaration</Text>{terms.map((term, index) => <Text key={index} style={s.termsLine}>{index + 1}. {term}</Text>)}
            {bank.bankName ? <Text style={[s.termsLine, { marginTop: 6 }]}>Bank: {bank.bankName}{bank.accountNumber ? ` | A/C ${bank.accountNumber}` : ''}{bank.ifsc ? ` | IFSC ${bank.ifsc}` : ''}</Text> : null}
            <Text style={[s.termsLine, { marginTop: 5 }]}>E. & O.E.</Text>
          </View>
          <View style={s.sign}><Text style={s.signFor}>For {company.name || 'GreenShield Pest Control'}</Text><Text style={s.signLine}>Authorised Signatory</Text></View>
        </View>
        {/* <Text style={s.bottom}>{company.website || 'GreenShield Pest Control'}{company.email ? ` | ${company.email}` : ''}{company.phone ? ` | ${company.phone}` : ''}</Text> */}
      </Page>
    </Document>
  );
}
