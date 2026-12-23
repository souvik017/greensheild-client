import { Document, Page, Text, View, Image, StyleSheet } from '@react-pdf/renderer';
import homeLogo from '../../../assets/logo.png';
import pestLogo from '../../../assets/logo2.png';
import { documentCompanyEmail } from '../../utils/companyEmail';

const green = '#176847';
const paleGreen = '#e7f3ec';
const ink = '#18231d';
const muted = '#5c6a61';
const styles = StyleSheet.create({
  page: { paddingTop: 0, paddingHorizontal: 42, paddingBottom: 42, fontFamily: 'Helvetica', fontSize: 7.8, color: ink, lineHeight: 1.2 },
  banner: { marginHorizontal: -42, marginBottom: 13, paddingHorizontal: 42, paddingTop: 20, paddingBottom: 15, backgroundColor: green, borderBottomWidth: 7, borderBottomColor: '#91c9a7', color: '#fff', flexDirection: 'row', alignItems: 'center' },
  logo: { width: 42, height: 42, objectFit: 'contain', marginRight: 12, backgroundColor: '#fff' },
  brand: { fontSize: 18, fontWeight: 'bold', letterSpacing: 0.5 },
  tagline: { fontSize: 9, marginTop: 4, color: '#e1f1e8' },
  bannerMeta: { position: 'absolute', right: 42, top: 24, textAlign: 'right', color: '#fff', fontSize: 8, lineHeight: 1.4 },
  meta: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  recipient: { marginBottom: 6, lineHeight: 1.25 },
  subject: { color: green, fontSize: 9.5, fontWeight: 'bold', marginBottom: 7 },
  section: { marginTop: 7, marginBottom: 4, color: green, fontSize: 10, fontWeight: 'bold' },
  intro: { marginBottom: 5, lineHeight: 1.25 },
  table: { borderWidth: 0.7, borderColor: '#8bbd9d', marginTop: 3, marginBottom: 5 },
  tr: { flexDirection: 'row', borderBottomWidth: 0.6, borderBottomColor: '#9bc8aa', minHeight: 20 },
  th: { backgroundColor: paleGreen, fontWeight: 'bold' },
  td: { padding: 4, borderRightWidth: 0.6, borderRightColor: '#9bc8aa', fontSize: 7.5, lineHeight: 1.2 },
  cellLast: { borderRightWidth: 0 },
  c1: { flex: 2 }, c2: { flex: 1 }, c3: { flex: 3 }, c4: { flex: 1, textAlign: 'right' },
  text: { marginBottom: 2, lineHeight: 1.2 },
  subhead: { fontWeight: 'bold', marginTop: 3, marginBottom: 2 },
  bullet: { marginLeft: 10, marginBottom: 1, lineHeight: 1.2 },
  priceStrong: { fontWeight: 'bold', color: green, backgroundColor: paleGreen },
  note: { marginTop: 5, fontSize: 7.5, color: muted, fontStyle: 'italic' },
  pageFooter: { position: 'absolute', left: 42, right: 42, bottom: 20, borderTopWidth: 0.7, borderTopColor: '#87948b', paddingTop: 5, flexDirection: 'row', justifyContent: 'space-between', fontSize: 7, color: muted },
  term: { marginBottom: 3, fontSize: 7.3, lineHeight: 1.15 },
  highlight: { color: green, fontWeight: 'bold', marginBottom: 4 },
  acceptance: { marginTop: 12, borderWidth: 0.8, borderColor: green },
  acceptanceHead: { backgroundColor: green, color: '#fff', padding: 7, fontWeight: 'bold' },
  acceptanceBody: { padding: 9 },
  signatureRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 17 },
  signature: { width: '45%', borderTopWidth: 0.7, borderTopColor: ink, paddingTop: 5 },
  signatureImage: { width: 100, height: 40, objectFit: 'contain', marginBottom: 3 },
  stampImage: { width: 52, height: 52, objectFit: 'contain', marginTop: 6 },
  closing: { marginTop: 10, textAlign: 'center', color: green, fontWeight: 'bold' },
});
const money = (value) => `₹${Number(value || 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}/-`;
const dateLabel = (value) => value ? new Date(value).toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' }) : '—';
const bengaliImage = (text) => {
  if (!text || typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  if (!context) return null;
  const width = 900;
  const padding = 12;
  const lineHeight = 30;
  context.font = '18px "Nirmala UI", "Noto Sans Bengali", sans-serif';
  const lines = [];
  let current = '';
  text.split(/\s+/).forEach((word) => {
    const candidate = current ? `${current} ${word}` : word;
    if (current && context.measureText(candidate).width > width - padding * 2) {
      lines.push(current);
      current = word;
    } else current = candidate;
  });
  if (current) lines.push(current);
  canvas.width = width;
  canvas.height = Math.max(lineHeight + padding * 2, lines.length * lineHeight + padding * 2);
  const draw = canvas.getContext('2d');
  draw.font = '18px "Nirmala UI", "Noto Sans Bengali", sans-serif';
  draw.fillStyle = ink;
  draw.textBaseline = 'top';
  lines.forEach((line, index) => draw.fillText(line, padding, padding + index * lineHeight));
  return { src: canvas.toDataURL('image/png'), width: 510, height: canvas.height * (510 / width) };
};

const Table = ({ headers, rows, widths }) => <View style={styles.table}>
  <View style={[styles.tr, styles.th]}>{headers.map((h, i) => <Text key={`${h}-${i}`} style={[styles.td, { flex: widths[i] || 1 }, i === headers.length - 1 && styles.cellLast]}>{h}</Text>)}</View>
  {rows.map((row, ri) => <View key={ri} style={[styles.tr, row.strong && styles.priceStrong]}>{row.cells.map((cell, ci) => <Text key={ci} style={[styles.td, { flex: widths[ci] || 1 }, ci === row.cells.length - 1 && styles.cellLast]}>{cell || '—'}</Text>)}</View>)}
</View>;

export function QuotationDocument({ quotation = {} }) {
  const company = quotation.companySnapshot || {};
  const isPestControl = quotation.companyId === 'greenshield-pest' || /pest control/i.test(company.name || '');
  const logo = isPestControl ? pestLogo : homeLogo;
  const customer = quotation.customerSnapshot || {};
  const properties = quotation.properties || [];
  const pricing = quotation.pricingOptions || [];
  const terms = quotation.includeTerms === false ? [] : (quotation.termsAndConditions || []).filter((term) => typeof term === 'string' || term.text).map((term) => typeof term === 'string' ? { title: '', text: term } : term);
  const warranty = quotation.warranty || {};
  const bengaliTermsImage = bengaliImage(warranty.termsBengali);
  const date = quotation.createdAt || new Date();
  const location = [customer.address, customer.city, customer.district, customer.pinCode].filter(Boolean).join(', ') || customer.location || '';
  const items = pricing.length ? pricing : (quotation.items || []).map((item, i) => ({ optionName: item.description, quantity: item.quantity, rate: item.unitPrice, subtotal: item.amount, totalWithGst: item.amount, pricingModel: 'Fixed Price', warrantyIncluded: false, index: i }));
  const optionTotal = (option) => Number(option.totalWithGst ?? ((Number(option.subtotal) || 0) + (Number(option.gstAmount) || 0)));
  const scope = quotation.scopeItems || [];
  const intro = quotation.introduction || quotation.notes;
  const subject = quotation.subject || 'Quotation for Pest Management Services';
  const pageHeader = () => <View style={styles.pageFooter} fixed><Text>{company.name || 'GreenShield Pest Control'}  |  {company.phone || ''}  |  {documentCompanyEmail(quotation)}  |  {company.website || ''}</Text><Text render={({ pageNumber, totalPages }) => `Page ${pageNumber} of ${totalPages}`} /></View>;

  return <Document title={`Quotation ${quotation.quoteNumber || ''}`} author={company.name || 'GreenShield'}>
    <Page size="A4" style={styles.page}>
      <View style={styles.banner} fixed><Image src={logo} style={styles.logo} /><View><Text style={styles.brand}>{company.name || (isPestControl ? 'GREENSHIELD PEST CONTROL' : 'GREENSHIELD HOME SOLUTIONS')}</Text><Text style={styles.tagline}>Professional Pest Management Services</Text></View><Text style={styles.bannerMeta}>{company.phone || ''}{company.website ? `\n${company.website}` : ''}</Text></View>
      <View style={styles.meta}><Text><Text style={{ fontWeight: 'bold' }}>Quotation No.:</Text> {quotation.quoteNumber || 'Draft'}</Text><Text><Text style={{ fontWeight: 'bold' }}>Date:</Text> {dateLabel(date)}  |  <Text style={{ fontWeight: 'bold' }}>Valid until:</Text> {dateLabel(quotation.validUntil)}</Text></View>
      <View style={styles.recipient}><Text>To,</Text><Text style={{ fontWeight: 'bold' }}>{customer.name || 'Customer'}</Text>{location ? <Text>{location}</Text> : null}{customer.phone ? <Text>{customer.phone}</Text> : null}{customer.email ? <Text>{customer.email}</Text> : null}{customer.mapsLink ? <Text>Property map: {customer.mapsLink}</Text> : null}</View>
      <Text style={styles.subject}>Subject: {subject}</Text>
      <Text style={styles.text}>Dear {customer.name || 'Sir/Madam'},</Text>
      {intro ? <Text style={styles.intro}>{intro}</Text> : <Text style={styles.intro}>Thank you for giving {company.name || 'GreenShield Pest Control'} the opportunity to submit this quotation. We are pleased to propose the following pest management services for your property.</Text>}
      <Text style={styles.section}>1. Property Details</Text>
      <Table headers={['Property', 'Approx. Area', 'Property Type / Remarks']} widths={[2, 1.1, 2.9]} rows={properties.length ? properties.map((p) => ({ cells: [p.propertyName, p.area ? `${p.area} ${p.areaUnit || ''}` : '', [customer.propertyType, p.remarks].filter(Boolean).join(' - ')] })) : [{ cells: [customer.propertyType || 'Property', '', location] }]} />
      <Text style={styles.section}>2. Property and Treatment Details</Text>
      {properties.flatMap((property) => (property.services || []).map((service, index) => <View key={`${property.propertyName}-${index}`} wrap={false}><Text style={styles.subhead}>{property.propertyName ? `${property.propertyName}: ` : ''}{service.treatmentName || service.category || 'Treatment'}</Text><Text style={styles.text}>Category: {service.category || '—'}  |  Treatment: {service.treatmentType || '—'}  |  Area: {service.treatmentArea ? `${service.treatmentArea} ${service.areaUnit || ''}` : '—'}  |  Pest: {service.pestType || '—'}</Text>{service.description ? <Text style={styles.text}>{service.description}</Text> : null}{service.instructions ? <Text style={styles.text}>Special instructions: {service.instructions}</Text> : null}</View>))}
      <Text style={styles.section}>3. Scope of Services</Text>
      {scope.filter((item) => item.title || item.description).map((item, i) => <View key={i} wrap={false}><Text style={styles.subhead}>{String.fromCharCode(97 + i)}. {item.title || 'Service'}</Text>{item.description ? <Text style={styles.bullet}>• {item.description}</Text> : null}<Text style={styles.text}>Frequency: {item.frequency || 'As scheduled'}  |  Visits: {item.visits || 'As agreed'}{item.remarks ? `  |  ${item.remarks}` : ''}</Text></View>)}
      <Text style={styles.section}>4. Commercial Summary</Text>
      <Table headers={['Description', 'Quantity / Model', 'Warranty', 'Amount']} widths={[2.4, 1.4, 1.1, 1.1]} rows={items.flatMap((option, i) => {
        const subtotal = Number(option.subtotal ?? option.amount) || 0;
        const tax = Number(option.gstAmount ?? (subtotal * (Number(quotation.gstRate) || 0) / 100));
        const rows = [{ cells: [option.optionName || `Option ${i + 1}`, `${option.quantity || 1} × ${money(option.rate)} ${option.pricingModel || ''}`, option.warrantyIncluded ? `With ${option.warrantyDuration || ''}` : 'Without warranty', money(subtotal)] }];
        if (quotation.gstApplicable !== false && quotation.gstDisplay !== 'without-gst') rows.push({ cells: [`Option ${i + 1} GST @ ${quotation.gstRate || 0}%`, '', '', money(tax)] });
        if (quotation.gstApplicable !== false && quotation.gstDisplay !== 'without-gst') rows.push({ cells: [`Option ${i + 1} total including GST`, '', '', money(optionTotal(option))], strong: true });
        return rows;
      })} />
      {quotation.gstApplicable !== false && quotation.gstNumber ? <Text style={styles.note}>GSTIN: {quotation.gstNumber}</Text> : null}
      {pageHeader(1)}
    </Page>
    <Page size="A4" style={styles.page}>
      <View style={styles.banner} fixed><Image src={logo} style={styles.logo} /><View><Text style={styles.brand}>{company.name || (isPestControl ? 'GREENSHIELD PEST CONTROL' : 'GREENSHIELD HOME SOLUTIONS')}</Text><Text style={styles.tagline}>Professional Pest Management Services</Text></View><Text style={styles.bannerMeta}>{company.phone || ''}{company.website ? `\n${company.website}` : ''}</Text></View>
      <Text style={styles.section}>5. Warranty Information</Text>
      {quotation.includeWarranty !== false && warranty.available ? <><Text style={styles.text}>Warranty duration: {warranty.duration || '—'}  |  Start: {dateLabel(warranty.startDate)}  |  End: {dateLabel(warranty.endDate)}</Text>{warranty.coverage ? <Text style={styles.text}>Coverage: {warranty.coverage}</Text> : null}<Text style={styles.text}>Free re-treatment: {warranty.freeRetreatment ? 'Included, subject to warranty terms' : 'Not included'}</Text>{warranty.termsEnglish ? <Text style={styles.term}>{warranty.termsEnglish}</Text> : null}{bengaliTermsImage ? <><Text style={styles.term}>Warranty terms (Bengali):</Text><Image src={bengaliTermsImage.src} style={{ width: bengaliTermsImage.width, height: bengaliTermsImage.height, marginBottom: 4 }} /></> : null}</> : <Text style={styles.text}>No warranty is included unless specified in a pricing option.</Text>}
      <Text style={styles.section}>6. Payment Information</Text>
      <Text style={styles.text}>Payment terms: {quotation.payment?.terms || 'As agreed'}  |  Advance: {quotation.payment?.advanceValue ?? 0} {quotation.payment?.advanceType === 'amount' ? 'INR' : '%'}  |  Remaining: {quotation.payment?.remainingValue ?? 0} {quotation.payment?.remainingType === 'amount' ? 'INR' : '%'}</Text>
      <Text style={styles.text}>Payment method: {quotation.payment?.method || 'As agreed'}</Text>
      {quotation.payment?.notes ? <Text style={styles.text}>{quotation.payment.notes}</Text> : null}
      {quotation.includeTerms !== false ? <><Text style={styles.section}>7. Terms & Conditions</Text>{terms.map((term, index) => <Text key={index} style={styles.term}>{index + 1}. {term.title ? <Text style={{ fontWeight: 'bold' }}>{term.title}: </Text> : null}{term.text}</Text>)}</> : null}
      <Text style={styles.intro}>{quotation.closingMessage || 'We value the trust you place in us and look forward to serving you. Please contact us for any clarification.'}</Text>
      <Text style={styles.text}>Yours sincerely,</Text>
      <View style={{ marginTop: 10, marginBottom: 12 }}>{company.signatureImageUrl ? <Image src={company.signatureImageUrl} style={styles.signatureImage} /> : null}<Text style={{ fontWeight: 'bold' }}>{quotation.proprietorName || company.proprietorName || 'Authorized Representative'}</Text><Text>{company.authorizedSignatory || 'Proprietor'}, {company.name || 'GreenShield Pest Control'}</Text><Text>{company.phone || ''}</Text><Text>{company.website || ''}</Text>{company.stampImageUrl ? <Image src={company.stampImageUrl} style={styles.stampImage} /> : null}</View>
      {quotation.includeClientAcceptance !== false ? <View style={styles.acceptance} wrap={false}><Text style={styles.acceptanceHead}>CLIENT ACCEPTANCE</Text><View style={styles.acceptanceBody}><Text>I have read and agree to the above quotation and terms & conditions.</Text><Text style={{ marginTop: 10 }}><Text style={{ fontWeight: 'bold' }}>Client Name: </Text>{customer.name || '____________________________'}</Text><View style={styles.signatureRow}><Text style={styles.signature}>Signature</Text><Text style={styles.signature}>Date</Text></View></View></View> : null}
      <Text style={styles.closing}>PROTECT YOUR HOME. <Text style={{ fontWeight: 'normal' }}>Thank you for choosing {company.name || 'GreenShield Pest Control'}.</Text></Text>
      {pageHeader(2)}
    </Page>
  </Document>;
}
