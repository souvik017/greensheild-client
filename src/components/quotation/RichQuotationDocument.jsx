import { Document, Page, Text, View, Image, Link, StyleSheet } from '@react-pdf/renderer';
import homeLogo from '../../../assets/logo.png';
import pestLogo from '../../../assets/logo2.png';
import { documentCompanyEmail } from '../../utils/companyEmail';

const styles = StyleSheet.create({
  page: { paddingTop: 100, paddingBottom: 65, paddingHorizontal: 42, fontFamily: 'Helvetica', fontSize: 11, color: '#222222' },
  header: { position: 'absolute', top: 22, left: 42, right: 42, height: 65, flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#176847', paddingBottom: 8 },
  logo: { width: 42, height: 42, objectFit: 'contain', marginRight: 10 },
  name: { fontSize: 15, fontFamily: 'Helvetica-Bold', color: '#176847' },
  detail: { fontSize: 8, marginTop: 2 },
  footer: { position: 'absolute', bottom: 20, left: 42, right: 42, borderTopWidth: 1, borderTopColor: '#176847', paddingTop: 6, fontSize: 8, color: '#444444', flexDirection: 'row', justifyContent: 'space-between' },
  paragraph: { marginBottom: 7, lineHeight: 1.35 },
  cell: { borderWidth: 0.6, borderColor: '#777777', padding: 5, flex: 1 },
});

const nodeStyle = (element, inherited = {}) => {
  const tag = element.tagName?.toLowerCase();
  const css = element.style || {};
  const style = { ...inherited };
  if (tag === 'strong' || tag === 'b' || /^h[1-6]$/.test(tag || '')) style.fontFamily = 'Helvetica-Bold';
  if (tag === 'em' || tag === 'i') style.fontStyle = 'italic';
  if (tag === 'u') style.textDecoration = 'underline';
  if (tag === 's' || tag === 'strike') style.textDecoration = 'line-through';
  if (/^h[1-6]$/.test(tag || '')) style.fontSize = [24, 20, 17, 15, 13, 12][Number(tag[1]) - 1];
  if (css.color) style.color = css.color;
  if (css.backgroundColor || tag === 'mark') style.backgroundColor = css.backgroundColor || '#ffff00';
  if (css.fontSize) style.fontSize = parseFloat(css.fontSize) * (css.fontSize.endsWith('px') ? 0.75 : 1);
  if (css.fontFamily) {
    const family = css.fontFamily.replace(/["']/g, '').toLowerCase();
    style.fontFamily = family.includes('courier') ? 'Courier' : family.includes('times') || family.includes('georgia') ? 'Times-Roman' : 'Helvetica';
  }
  if (css.textAlign) style.textAlign = css.textAlign;
  if (css.fontWeight === 'bold' || Number(css.fontWeight) >= 600) style.fontFamily = 'Helvetica-Bold';
  return style;
};

function inline(node, index, inherited = {}) {
  if (node.nodeType === 3) return node.textContent;
  if (node.nodeType === 8) return null;
  if (node.nodeName === 'BR') return '\n';
  if (node.nodeName === 'A' && /^https?:\/\//i.test(node.getAttribute('href') || '')) return <Link key={index} src={node.getAttribute('href')} style={{ textDecoration: 'underline' }}>{node.textContent}</Link>;
  return <Text key={index} style={nodeStyle(node, inherited)}>{Array.from(node.childNodes).map((child, i) => inline(child, i))}</Text>;
}

function block(node, index, prefix = '') {
  if (node.nodeType === 8) return null;
  if (node.nodeType === 3) return node.textContent.trim() ? <Text key={index} style={styles.paragraph}>{node.textContent}</Text> : null;
  const tag = node.tagName.toLowerCase();
  if (node.hasAttribute('data-page-break')) return <View key={index} break />;
  if (tag === 'img') return /^data:image\/(png|jpeg|webp);base64,/i.test(node.src) ? <Image key={index} src={node.src} style={{ width: 230, height: 150, objectFit: 'contain', marginBottom: 7 }} /> : null;
  if (tag === 'hr') return <View key={index} style={{ borderBottomWidth: 1, borderBottomColor: '#777777', marginVertical: 7 }} />;
  if (tag === 'ul' || tag === 'ol') return <View key={index} style={{ marginLeft: 14 }}>{Array.from(node.children).map((child, i) => block(child, i, tag === 'ol' ? `${i + 1}. ` : '• '))}</View>;
  if (tag === 'li') return <View key={index} style={{ flexDirection: 'row', marginBottom: 3 }}><Text>{prefix}</Text><View style={{ flex: 1 }}>{Array.from(node.childNodes).map((child, i) => block(child, i))}</View></View>;
  if (tag === 'table') return <View key={index} style={{ marginBottom: 8 }}>{Array.from(node.querySelectorAll('tr')).map((row, r) => <View key={r} style={{ flexDirection: 'row' }} wrap={false}>{Array.from(row.children).map((cell, c) => <View key={c} style={styles.cell}><Text>{Array.from(cell.childNodes).map((child, i) => inline(child, i))}</Text></View>)}</View>)}</View>;
  if (tag === 'blockquote') return <View key={index} style={{ marginLeft: 15, borderLeftWidth: 2, borderLeftColor: '#777777', paddingLeft: 8 }}>{Array.from(node.childNodes).map((child, i) => block(child, i))}</View>;
  return <Text key={index} style={[styles.paragraph, nodeStyle(node)]}>{prefix}{Array.from(node.childNodes).map((child, i) => inline(child, i))}</Text>;
}

export function RichQuotationDocument({ quotation }) {
  const company = quotation.companySnapshot || {};
  const logo = quotation.companyId === 'greenshield-pest' ? pestLogo : homeLogo;
  const doc = new DOMParser().parseFromString(quotation.documentHtml || '', 'text/html');
  return <Document title={quotation.quoteNumber || 'Quotation'}><Page size="A4" style={styles.page}>
    <View fixed style={styles.header}><Image src={logo} style={styles.logo} /><View><Text style={styles.name}>{company.name || 'GreenShield'}</Text><Text style={styles.detail}>{company.address || ''}</Text><Text style={styles.detail}>{[company.phone, documentCompanyEmail(quotation)].filter(Boolean).join('  |  ')}</Text></View></View>
    {Array.from(doc.body.childNodes).map((node, i) => block(node, i))}
    <View fixed style={styles.footer}><Text>{[company.website, quotation.quoteNumber].filter(Boolean).join('  |  ')}</Text><Text render={({ pageNumber, totalPages }) => `Page ${pageNumber} of ${totalPages}`} /></View>
  </Page></Document>;
}
