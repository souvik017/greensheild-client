import { Text, View } from '@react-pdf/renderer';

export const paymentTotals = (invoice = {}) => {
  const total = Number(invoice.totalAmount) || 0;
  const entries = invoice.payments || [];
  const paid = entries.length ? entries.reduce((sum, payment) => sum + (Number(payment.amount) || 0), 0) : invoice.paymentStatus === 'PAID' ? total : 0;
  return { total, paid: Math.round(paid * 100) / 100, balance: Math.max(0, Math.round((total - paid) * 100) / 100) };
};

export function PaymentSummary({ invoice }) {
  const { total, paid, balance } = paymentTotals(invoice);
  const money = (value) => `INR ${value.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  const rows = [['TOTAL AMOUNT', total], ...(paid > 0 ? [['Amount Paid', paid], ['Balance / Amount to be Paid', balance]] : [])];
  return <View style={{ marginTop: 8, borderWidth: 1, borderColor: '#000000' }} wrap={false}>
    {rows.map(([label, value]) => <View key={label} style={{ flexDirection: 'row', justifyContent: 'space-between', padding: 6, borderBottomWidth: 0.5, borderBottomColor: '#000000' }}><Text>{label}</Text><Text>{money(value)}</Text></View>)}
    {(invoice.payments || []).map((payment, index) => <Text key={index} style={{ padding: 5, fontSize: 7 }}>{new Date(payment.date).toLocaleDateString('en-IN')}  |  {payment.mode}  |  {money(Number(payment.amount))}</Text>)}
  </View>;
}
