import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { pdf } from '@react-pdf/renderer';
import { Download, Plus, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { PageHeader } from '../../components/ui/PageHeader';
import { CompanyTableFilter } from '../../components/ui/CompanyTableFilter';
import { Button } from '../../components/Button/Button';
import { useCompany } from '../../context/CompanyContext';
import { createQuotation, deleteQuotation, getQuotations, updateQuotationStatus, updateQuotationDocument } from '../../services/api/business';
import { QuotationDocument } from '../../components/quotation/QuotationDocument';
import { RichQuotationDocument } from '../../components/quotation/RichQuotationDocument';
import { QuotationEditor } from '../../components/quotation/QuotationEditor';

export function Quotations() {
  const queryClient = useQueryClient();
  const { companies } = useCompany();
  const [filter, setFilter] = useState('all');
  const [creating, setCreating] = useState(false);
  const [companyId, setCompanyId] = useState('');
  const [html, setHtml] = useState('');
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const query = useQuery({ queryKey: ['quotations', filter], queryFn: () => getQuotations({ companyId: filter }) });
  const refresh = () => queryClient.invalidateQueries({ queryKey: ['quotations'] });
  const save = async (event) => {
    event.preventDefault();
    if (!companyId || !html.replace(/<[^>]*>/g, '').replace(/&nbsp;/g, '').trim() && !html.includes('<img')) return toast.error('Select a company and enter quotation content.');
    setSaving(true);
    try {
      if (editing) await updateQuotationDocument(editing._id, html);
      else await createQuotation({ companyId, documentHtml: html });
      toast.success('Quotation saved.'); setCreating(false); setEditing(null); setCompanyId(''); setHtml(''); refresh();
    } catch (error) { toast.error(error?.response?.data?.message || 'Could not save quotation.'); }
    finally { setSaving(false); }
  };
  const download = async (quote) => {
    try {
      const blob = await pdf(quote.documentHtml ? <RichQuotationDocument quotation={quote} /> : <QuotationDocument quotation={quote} />).toBlob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a'); link.href = url; link.download = `${quote.quoteNumber}.pdf`; link.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch { toast.error('Could not generate this quotation PDF.'); }
  };
  const remove = async (quote) => {
    if (!window.confirm('Delete this quotation?')) return;
    try { await deleteQuotation(quote._id, filter); refresh(); } catch { toast.error('Could not delete quotation.'); }
  };
  const status = async (quote, value) => {
    try { await updateQuotationStatus(quote._id, value, filter); refresh(); } catch { toast.error('Could not update quotation.'); }
  };
  return <div className="space-y-6">
    <PageHeader eyebrow="COMPANY FINANCE" title="Quotations" subtitle="Write and download company quotations." actions={<Button onClick={() => { setCreating(!creating); setEditing(null); setHtml(''); setCompanyId(''); }} leftIcon={<Plus size={16} />}>{creating ? 'Close editor' : 'New quotation'}</Button>} />
    <CompanyTableFilter value={filter} onChange={setFilter} />
    {creating && <form onSubmit={save} className="space-y-4 rounded-2xl border border-border bg-surface p-5">
      <label className="form-field max-w-sm">Issuing company<select required disabled={!!editing} value={companyId} onChange={(e) => setCompanyId(e.target.value)} className="rounded-xl border border-border bg-background p-3"><option value="">Select company</option>{companies.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></label>
      <QuotationEditor key={editing?._id || 'new'} onChange={setHtml} initialContent={editing?.documentHtml || ''} />
      <Button type="submit" loading={saving}>Save quotation</Button>
    </form>}
    <div className="overflow-x-auto rounded-2xl border border-border bg-surface"><table className="w-full text-left text-sm"><thead><tr>{['Quotation', 'Company', 'Date', 'Status', 'Actions'].map((h) => <th key={h} className="p-4">{h}</th>)}</tr></thead><tbody>
      {(query.data?.data || []).map((quote) => <tr key={quote._id} className="border-t border-border"><td className="p-4">{quote.quoteNumber}</td><td className="p-4">{quote.companySnapshot?.name}</td><td className="p-4">{new Date(quote.createdAt).toLocaleDateString()}</td><td className="p-4"><select value={quote.status} onChange={(e) => status(quote, e.target.value)}>{['draft', 'sent', 'accepted', 'declined'].map((s) => <option key={s}>{s}</option>)}</select></td><td className="p-4"><div className="flex gap-2">{quote.documentHtml && <Button variant="outline" size="sm" onClick={() => { setEditing(quote); setCompanyId(quote.companyId); setHtml(quote.documentHtml); setCreating(true); }}>Edit</Button>}<Button variant="outline" size="sm" onClick={() => download(quote)} leftIcon={<Download size={14} />}>PDF</Button><Button variant="ghost" size="sm" onClick={() => remove(quote)} aria-label="Delete quotation"><Trash2 size={14} /></Button></div></td></tr>)}
    </tbody></table>{query.isLoading && <p className="p-4">Loading quotations…</p>}{!query.isLoading && !query.data?.data?.length && <p className="p-4">No quotations yet.</p>}</div>
  </div>;
}
