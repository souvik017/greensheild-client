import { useState } from 'react';
import { Modal } from '../Modal/Modal';
import { Button } from '../Button/Button';
import { saveInvoicePayments } from '../../services/api/invoices';
import { paymentTotals } from './PaymentSummary';
import toast from 'react-hot-toast';

const blank = () => ({ date: new Date().toISOString().slice(0, 10), mode: '', amount: '' });

export function PaymentModal({ invoice, onClose, onSaved }) {
  const [payments, setPayments] = useState(() => (invoice.payments || []).map((p) => ({ ...p, date: String(p.date).slice(0, 10) })));
  const [saving, setSaving] = useState(false);
  const { total, paid, balance } = paymentTotals({ ...invoice, payments });
  const update = (index, key, value) => setPayments((current) => current.map((p, i) => i === index ? { ...p, [key]: value } : p));
  const save = async (event) => {
    event.preventDefault();
    if (payments.some((p) => !p.date || !p.mode.trim() || !Number.isFinite(Number(p.amount)) || Number(p.amount) <= 0) || paid > total) {
      toast.error('Enter a date, mode and positive amount within the invoice total.');
      return;
    }
    setSaving(true);
    try {
      const result = await saveInvoicePayments(invoice._id, payments);
      onSaved(result.data);
      onClose();
      toast.success('Payments saved.');
    } catch (error) { toast.error(error?.response?.data?.message || 'Could not save payments.'); }
    finally { setSaving(false); }
  };
  return <Modal isOpen onClose={onClose} title={`Payments for ${invoice.invoiceNumber}`} size="lg"><form onSubmit={save} className="space-y-4">
    {payments.map((payment, index) => <div key={index} className="grid gap-3 rounded-xl border border-border p-3 sm:grid-cols-3">
      {['date', 'mode', 'amount'].map((key) => <label key={key} className="form-field">{key[0].toUpperCase() + key.slice(1)}<input className="rounded-lg border border-border bg-background p-2" required type={key === 'date' ? 'date' : key === 'amount' ? 'number' : 'text'} min={key === 'amount' ? '0.01' : undefined} step={key === 'amount' ? '0.01' : undefined} value={payment[key]} onChange={(e) => update(index, key, e.target.value)} /></label>)}
      <Button type="button" variant="ghost" onClick={() => setPayments(payments.filter((_, i) => i !== index))}>Remove payment</Button>
    </div>)}
    {payments.length < 2 && <Button type="button" variant="outline" onClick={() => setPayments([...payments, blank()])}>Add payment</Button>}
    <div className="space-y-1 text-sm"><p>Total amount · ₹{total.toLocaleString('en-IN')}</p><p>Amount paid · ₹{paid.toLocaleString('en-IN')}</p><p>Balance · ₹{balance.toLocaleString('en-IN')}</p></div>
    <Button type="submit" loading={saving}>Save payments</Button>
  </form></Modal>;
}
