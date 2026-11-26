import { Document, Image, Page, StyleSheet, Text, View } from '@react-pdf/renderer'
import homeLogo from '../../../assets/logo.png'
import pestLogo from '../../../assets/logo2.png'

const colors = { ink: '#202820', muted: '#59645d', green: '#176847', line: '#717b74', pale: '#f4f7f5', white: '#ffffff' }
const s = StyleSheet.create({
  page: { paddingTop: 22, paddingHorizontal: 27, paddingBottom: 24, fontFamily: 'Helvetica', fontSize: 8, color: colors.ink },
  copyLabel: { textAlign: 'right', fontSize: 7, marginBottom: 4, color: colors.muted },
  header: { flexDirection: 'row', alignItems: 'center', minHeight: 70, borderBottom: `1 solid ${colors.line}`, paddingBottom: 9 },
  logo: { width: 45, height: 45, objectFit: 'contain', marginRight: 9 },
  company: { flex: 1 }, companyName: { fontSize: 14, fontWeight: 'bold', marginBottom: 4 },
  companyLine: { fontSize: 7.2, lineHeight: 1.35, color: colors.muted, marginBottom: 1 },
  titleBox: { width: 150, alignItems: 'flex-end' }, title: { fontSize: 15, fontWeight: 'bold', color: colors.green, marginBottom: 6 },
  docNumber: { fontSize: 8, fontWeight: 'bold', marginBottom: 3 },
  meta: { flexDirection: 'row', borderWidth: 1, borderTopWidth: 0, borderColor: colors.line },
  metaCell: { flex: 1, padding: 6, borderRightWidth: 1, borderRightColor: colors.line }, metaLast: { borderRightWidth: 0 },
  metaLabel: { color: colors.muted, fontSize: 6.8, marginBottom: 3 }, metaValue: { fontSize: 8, fontWeight: 'bold' },
  parties: { flexDirection: 'row', borderLeftWidth: 1, borderRightWidth: 1, borderBottomWidth: 1, borderColor: colors.line },
  party: { flex: 1, minHeight: 90, padding: 8, borderRightWidth: 1, borderRightColor: colors.line }, partyLast: { borderRightWidth: 0 },
  partyTitle: { fontSize: 8.5, fontWeight: 'bold', marginBottom: 7 }, partyName: { fontSize: 9, fontWeight: 'bold', marginBottom: 4 }, partyLine: { fontSize: 7.3, lineHeight: 1.4, color: colors.muted },
  table: { borderWidth: 1, borderTopWidth: 0, borderColor: colors.line },
  tableRow: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: colors.line, minHeight: 24 },
  tableHead: { backgroundColor: colors.pale, minHeight: 27 },
  cell: { paddingVertical: 6, paddingHorizontal: 4, borderRightWidth: 1, borderRightColor: colors.line, fontSize: 7, lineHeight: 1.3 },
  cellHead: { fontSize: 7, fontWeight: 'bold', textAlign: 'center', paddingVertical: 7 },
  cNo: { width: 27, textAlign: 'center' }, cParticular: { flex: 1, minWidth: 150 }, cHsn: { width: 53, textAlign: 'center' }, cQty: { width: 39, textAlign: 'right' }, cRate: { width: 67, textAlign: 'right' }, cGst: { width: 41, textAlign: 'right' }, cAmount: { width: 72, textAlign: 'right', borderRightWidth: 0 },
  partTitle: { fontSize: 7.5, fontWeight: 'bold', marginBottom: 3 }, partDescription: { fontSize: 7, color: colors.muted, lineHeight: 1.35 },
  summary: { flexDirection: 'row', borderLeftWidth: 1, borderRightWidth: 1, borderBottomWidth: 1, borderColor: colors.line, minHeight: 91 },
  delivery: { flex: 1, padding: 8, borderRightWidth: 1, borderRightColor: colors.line }, deliveryTitle: { fontSize: 8, fontWeight: 'bold', marginBottom: 5 }, deliveryText: { fontSize: 7.2, color: colors.muted, lineHeight: 1.4 },
  totals: { width: 235, padding: 0 }, totalRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6, paddingHorizontal: 8, borderBottomWidth: 1, borderBottomColor: colors.line }, totalLabel: { fontSize: 7.8 }, totalStrong: { fontSize: 8.4, fontWeight: 'bold' }, totalFinal: { paddingVertical: 8, borderBottomWidth: 0 }, finalText: { fontSize: 10, fontWeight: 'bold' },
  words: { flexDirection: 'row', minHeight: 46, borderLeftWidth: 1, borderRightWidth: 1, borderBottomWidth: 1, borderColor: colors.line }, wordsLeft: { flex: 1, padding: 8, borderRightWidth: 1, borderRightColor: colors.line }, wordsTitle: { fontSize: 8, fontWeight: 'bold', marginBottom: 4 }, wordsText: { fontSize: 7.5, lineHeight: 1.35 },
  taxTable: { borderWidth: 1, borderTopWidth: 0, borderColor: colors.line }, taxRow: { flexDirection: 'row', minHeight: 22, borderBottomWidth: 1, borderBottomColor: colors.line }, taxCell: { flex: 1, padding: 5, borderRightWidth: 1, borderRightColor: colors.line, fontSize: 7, textAlign: 'right' }, taxCellFirst: { flex: 1.4, textAlign: 'left' }, taxCellLast: { borderRightWidth: 0 }, taxHead: { backgroundColor: colors.pale, fontWeight: 'bold', textAlign: 'center' },
  bottom: { flexDirection: 'row', minHeight: 150, borderWidth: 1, borderTopWidth: 0, borderColor: colors.line }, terms: { flex: 1.15, padding: 8, borderRightWidth: 1, borderRightColor: colors.line }, termsTitle: { fontSize: 8, fontWeight: 'bold', marginBottom: 5 }, termsText: { fontSize: 7, color: colors.muted, lineHeight: 1.35 }, bank: { marginTop: 7 }, signature: { flex: 1, justifyContent: 'flex-end', alignItems: 'center', padding: 14 }, signatureLine: { width: 135, borderTopWidth: 1, borderTopColor: colors.line, paddingTop: 5, textAlign: 'center', fontSize: 7.5, fontWeight: 'bold' },
  footer: { marginTop: 5, textAlign: 'right', fontSize: 6.4, color: colors.muted },
})

const money = (value) => `INR ${Number(value || 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
const wordsUnderThousand = (value) => {
  const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen']
  const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety']
  if (value < 20) return ones[value]
  if (value < 100) return `${tens[Math.floor(value / 10)]}${value % 10 ? ` ${ones[value % 10]}` : ''}`
  return `${ones[Math.floor(value / 100)]} Hundred${value % 100 ? ` ${wordsUnderThousand(value % 100)}` : ''}`
}
const amountWords = (amount) => {
  let value = Math.round(Number(amount || 0))
  if (!value) return 'Zero Rupees Only'
  const parts = []
  for (const [unit, divisor] of [['Crore', 10000000], ['Lakh', 100000], ['Thousand', 1000]]) {
    const count = Math.floor(value / divisor)
    if (count) parts.push(`${wordsUnderThousand(count)} ${unit}`)
    value %= divisor
  }
  if (value) parts.push(wordsUnderThousand(value))
  return `${parts.join(' ')} Rupees Only`
}
const dateLabel = (date) => date ? new Date(date).toLocaleDateString('en-IN') : '—'

export function PestControlTaxDocument({ data, kind = 'invoice' }) {
  const company = data.companySnapshot || {}
  const logo = data.companyId === 'greenshield-pest' || /pest control/i.test(company.name || '') ? pestLogo : homeLogo
  const customer = data.customerSnapshot || {}
  const items = (data.items?.length ? data.items : [{ description: data.serviceSnapshot?.name || 'Pest control service', quantity: 1, unitPrice: data.totalAmount, amount: data.totalAmount }]).map((item) => ({ ...item, quantity: Number(item.quantity) || 1, amount: Number(item.amount) || (Number(item.quantity) || 1) * Number(item.unitPrice || 0) }))
  const subtotal = Number(data.subtotal) || items.reduce((sum, item) => sum + item.amount, 0)
  const discount = Number(data.discount) || 0
  const taxableAmount = Math.max(0, subtotal - discount)
  const gstRate = Number(data.gstRate) || 0
  const taxAmount = Number(data.gstAmount) || taxableAmount * gstRate / 100
  const total = Number(data.totalAmount) || taxableAmount + taxAmount
  const interState = /\b(andhra pradesh|arunachal pradesh|assam|bihar|chhattisgarh|goa|gujarat|haryana|himachal pradesh|jharkhand|karnataka|kerala|madhya pradesh|maharashtra|manipur|meghalaya|mizoram|nagaland|odisha|punjab|rajasthan|sikkim|tamil nadu|telangana|tripura|uttar pradesh|uttarakhand|delhi|puducherry|ladakh|jammu and kashmir)\b/i.test(customer.location || '')
  const localTaxRate = interState ? 0 : gstRate / 2
  const interstateTaxRate = interState ? gstRate : 0
  const cgst = interState ? 0 : taxAmount / 2
  const sgst = interState ? 0 : taxAmount / 2
  const igst = interState ? taxAmount : 0
  const label = kind === 'invoice' ? 'TAX INVOICE' : 'QUOTATION'
  const number = data.invoiceNumber || data.quoteNumber || ''
  const documentDate = kind === 'invoice' ? data.generatedAt : data.createdAt
  const validity = kind === 'quotation' && data.validUntil ? `Valid until ${dateLabel(data.validUntil)}` : kind === 'invoice' ? `Due date ${dateLabel(data.dueDate)}` : 'Estimate for requested services'
  const terms = Array.isArray(data.terms) && data.terms.length ? data.terms : kind === 'quotation'
    ? ['Quotation is based on the service scope listed above and is valid until the date shown.', 'Treatment will be scheduled after the customer approves this quotation.', 'Applicable taxes are shown separately. Any extra work requires customer approval.']
    : ['Payment is due upon completion of service unless otherwise agreed in writing.', 'Customer must provide safe access to the property for the scheduled treatment.', 'Follow the technician’s preparation and safety instructions before and after service.', 'Any re-treatment warranty applies only to the covered service and stated period.']
  const taxLabel = interState ? 'IGST' : 'CGST / SGST'
  return <Document><Page size="A4" style={s.page}>
    <Text style={s.copyLabel}>{kind === 'invoice' ? 'ORIGINAL FOR RECIPIENT' : 'CUSTOMER COPY'}</Text>
    <View style={s.header}><Image src={logo} style={s.logo}/><View style={s.company}><Text style={s.companyName}>{company.name || 'GreenShield Pest Control'}</Text><Text style={s.companyLine}>{company.address || 'Kolkata, West Bengal, India'}</Text><Text style={s.companyLine}>Contact: {company.phone || '+91 82820 50022'}  |  Email: {company.email || 'greenshieldhomesolutions@gmail.com'}</Text>{company.website ? <Text style={s.companyLine}>Website: {company.website}</Text> : null}{company.gstin ? <Text style={s.companyLine}>GSTIN: {company.gstin}</Text> : null}</View><View style={s.titleBox}><Text style={s.title}>{label}</Text><Text style={s.docNumber}>{number}</Text><Text style={s.companyLine}>{dateLabel(documentDate)}</Text></View></View>
    <View style={s.meta}><View style={s.metaCell}><Text style={s.metaLabel}>{kind === 'invoice' ? 'INVOICE NO.' : 'QUOTATION NO.'}</Text><Text style={s.metaValue}>{number}</Text></View><View style={s.metaCell}><Text style={s.metaLabel}>DATE</Text><Text style={s.metaValue}>{dateLabel(documentDate)}</Text></View><View style={[s.metaCell, s.metaLast]}><Text style={s.metaLabel}>{kind === 'invoice' ? 'DUE / PAYMENT STATUS' : 'VALIDITY'}</Text><Text style={s.metaValue}>{kind === 'invoice' ? (data.paymentStatus || data.status || validity) : validity}</Text></View></View>
    <View style={s.parties}><View style={s.party}><Text style={s.partyTitle}>Bill To</Text><Text style={s.partyName}>{customer.name || 'Customer'}</Text>{customer.location ? <Text style={s.partyLine}>{customer.location}</Text> : null}{customer.phone ? <Text style={s.partyLine}>Contact: {customer.phone}</Text> : null}{customer.email ? <Text style={s.partyLine}>Email: {customer.email}</Text> : null}{customer.gstin ? <Text style={s.partyLine}>GSTIN: {customer.gstin}</Text> : null}</View><View style={[s.party, s.partyLast]}><Text style={s.partyTitle}>Ship To / Service Location</Text><Text style={s.partyName}>{customer.name || 'Customer'}</Text><Text style={s.partyLine}>{customer.location || 'Same as billing address'}</Text>{customer.phone ? <Text style={s.partyLine}>Contact: {customer.phone}</Text> : null}</View></View>
    <View style={s.table}><View style={[s.tableRow, s.tableHead]}><Text style={[s.cell, s.cellHead, s.cNo]}>S.No.</Text><Text style={[s.cell, s.cellHead, s.cParticular]}>Particulars</Text><Text style={[s.cell, s.cellHead, s.cHsn]}>HSN/SAC</Text><Text style={[s.cell, s.cellHead, s.cQty]}>Qty</Text><Text style={[s.cell, s.cellHead, s.cRate]}>Unit price</Text><Text style={[s.cell, s.cellHead, s.cGst]}>GST</Text><Text style={[s.cell, s.cellHead, s.cAmount]}>Amount</Text></View>{items.map((item, index) => <View key={`${item.description}-${index}`} style={s.tableRow} wrap={false}><Text style={[s.cell, s.cNo]}>{index + 1}</Text><View style={[s.cell, s.cParticular]}><Text style={s.partTitle}>{item.description}</Text>{item.details || item.notes ? <Text style={s.partDescription}>{item.details || item.notes}</Text> : null}</View><Text style={[s.cell, s.cHsn]}>{item.hsnSac || '—'}</Text><Text style={[s.cell, s.cQty]}>{item.quantity} NOS</Text><Text style={[s.cell, s.cRate]}>{money(item.unitPrice)}</Text><Text style={[s.cell, s.cGst]}>{gstRate}%</Text><Text style={[s.cell, s.cAmount]}>{money(item.amount)}</Text></View>)}<View style={[s.tableRow, s.tableHead]}><Text style={[s.cell, s.cNo]} /><Text style={[s.cell, s.cParticular, { fontWeight: 'bold' }]}>TOTAL</Text><Text style={[s.cell, s.cHsn]} /><Text style={[s.cell, s.cQty, { fontWeight: 'bold' }]}>{items.reduce((sum, item) => sum + item.quantity, 0)}</Text><Text style={[s.cell, s.cRate]} /><Text style={[s.cell, s.cGst]} /><Text style={[s.cell, s.cAmount, { fontWeight: 'bold' }]}>{money(subtotal)}</Text></View></View>
    <View style={s.summary}><View style={s.delivery}><Text style={s.deliveryTitle}>{kind === 'invoice' ? 'Service / Delivery Terms' : 'Quotation Notes'}</Text><Text style={s.deliveryText}>{data.notes || (kind === 'invoice' ? 'Pest control service at the above premises.' : 'The service will be delivered after approval and appointment confirmation.')}</Text></View><View style={s.totals}><View style={s.totalRow}><Text style={s.totalLabel}>Sub Total</Text><Text style={s.totalStrong}>{money(subtotal)}</Text></View>{discount > 0 ? <View style={s.totalRow}><Text style={s.totalLabel}>Discount</Text><Text style={s.totalStrong}>- {money(discount)}</Text></View> : null}<View style={s.totalRow}><Text style={s.totalLabel}>Tax Amount (+)</Text><Text style={s.totalStrong}>{money(taxAmount)}</Text></View><View style={[s.totalRow, s.totalFinal]}><Text style={s.finalText}>TOTAL AMOUNT</Text><Text style={s.finalText}>{money(total)}</Text></View></View></View>
    <View style={s.words}><View style={s.wordsLeft}><Text style={s.wordsTitle}>Amount in Words</Text><Text style={s.wordsText}>{amountWords(total)}</Text></View><View style={s.wordsLeft}><Text style={s.wordsTitle}>Tax Summary ({taxLabel})</Text><Text style={s.wordsText}>Taxable value: {money(taxableAmount)}</Text><Text style={s.wordsText}>{interState ? `IGST ${interstateTaxRate}%: ${money(igst)}` : `CGST ${localTaxRate}%: ${money(cgst)}  |  SGST ${localTaxRate}%: ${money(sgst)}`}</Text></View></View>
    <View style={s.taxTable}><View style={s.taxRow}><Text style={[s.taxCell, s.taxCellFirst, s.taxHead]}>HSN/SAC</Text><Text style={[s.taxCell, s.taxHead]}>Taxable amount</Text><Text style={[s.taxCell, s.taxHead]}>{interState ? 'IGST' : 'CGST rate'}</Text><Text style={[s.taxCell, s.taxHead]}>{interState ? 'IGST amount' : 'CGST amount'}</Text>{!interState ? <Text style={[s.taxCell, s.taxHead]}>SGST amount</Text> : null}<Text style={[s.taxCell, s.taxCellLast, s.taxHead]}>Total tax</Text></View><View style={s.taxRow}><Text style={[s.taxCell, s.taxCellFirst]}>{items.length === 1 ? (items[0].hsnSac || '—') : '—'}</Text><Text style={s.taxCell}>{money(taxableAmount)}</Text><Text style={s.taxCell}>{interState ? `${gstRate}%` : `${localTaxRate}%`}</Text><Text style={s.taxCell}>{money(interState ? igst : cgst)}</Text>{!interState ? <Text style={s.taxCell}>{money(sgst)}</Text> : null}<Text style={[s.taxCell, s.taxCellLast]}>{money(taxAmount)}</Text></View></View>
    <View style={s.bottom}><View style={s.terms}><Text style={s.termsTitle}>Terms / Declaration</Text>{terms.map((term, index) => <Text key={index} style={s.termsText}>{index + 1}. {term}</Text>)}{company.bankDetails?.bankName ? <View style={s.bank}><Text style={s.termsTitle}>Bank Details</Text><Text style={s.termsText}>{company.bankDetails.bankName} {company.bankDetails.accountNumber ? `| A/C ${company.bankDetails.accountNumber}` : ''} {company.bankDetails.ifsc ? `| IFSC ${company.bankDetails.ifsc}` : ''}</Text></View> : null}</View><View style={s.signature}><Text style={[s.termsText, { marginBottom: 53 }]}>For, {company.name || 'GreenShield Pest Control'}</Text><Text style={s.signatureLine}>Authorised Signatory</Text></View></View>
    <Text style={s.footer}>{company.website || 'GreenShield Pest Control'}  |  {company.email || 'greenshieldhomesolutions@gmail.com'}  |  {company.phone || '+91 82820 50022'}</Text>
  </Page></Document>
}
