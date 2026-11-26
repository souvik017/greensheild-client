import { useEffect, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { Building2 } from 'lucide-react';
import { PageHeader } from '../../components/ui/PageHeader';
import { Button } from '../../components/Button/Button';
import { getCompanies, updateCompanyProfile } from '../../services/api/business';

const blank = { name: '', address: '', phone: '', email: '', website: '', gstin: '', proprietorName: '', authorizedSignatory: '', signatureImageUrl: '', stampImageUrl: '', bankDetails: { bankName: '', branch: '', accountName: '', accountNumber: '', ifsc: '' } };
const fieldClass = 'w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm';

const optimizeImage = async (file, maxSize = 500) => {
  if (!file?.type?.startsWith('image/')) throw new Error('Choose an image file.');
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, maxSize / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return canvas.toDataURL('image/jpeg', 0.72);
};

export const CompanyProfiles = () => {
  const queryClient = useQueryClient();
  const [selected, setSelected] = useState('greenshield');
  const [form, setForm] = useState(blank);
  const [saving, setSaving] = useState(false);
  const query = useQuery({ queryKey: ['companies'], queryFn: getCompanies });
  const companies = query.data?.data || [];

  useEffect(() => {
    const profile = companies.find((item) => item.id === selected || item.companyId === selected);
    if (!profile) return;
    setForm({ ...blank, name: profile.name || '', address: profile.address || '', phone: profile.phone || '', email: profile.email || '', website: profile.website || '', gstin: profile.gstin || '', proprietorName: profile.proprietorName || '', authorizedSignatory: profile.authorizedSignatory || '', signatureImageUrl: profile.signatureImageUrl || '', stampImageUrl: profile.stampImageUrl || '', bankDetails: { ...blank.bankDetails, ...profile.bankDetails } });
  }, [companies, selected]);

  const save = async (event) => {
    event.preventDefault(); setSaving(true);
    try { await updateCompanyProfile(selected, form); toast.success('Company profile saved.'); await queryClient.invalidateQueries({ queryKey: ['companies'] }); }
    catch (error) { toast.error(error?.response?.data?.message || 'Could not save company profile.'); }
    finally { setSaving(false); }
  };
  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }));
  const uploadImage = async (key, label, file) => {
    if (!file) return;
    try { update(key, await optimizeImage(file, key === 'signatureImageUrl' ? 600 : 400)); toast.success(`${label} added.`); }
    catch (error) { toast.error(error.message || 'Could not read image.'); }
  };
  const company = companies.find((item) => item.id === selected || item.companyId === selected);

  return <div className="space-y-6">
    <PageHeader eyebrow="BUSINESS SETTINGS" title="Company profiles" subtitle="Company identity, signatory and banking details are saved here for invoices and quotations." />
    <div className="grid gap-3 sm:grid-cols-2">{companies.map((item) => <button type="button" key={item.id} onClick={() => setSelected(item.id)} className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition ${selected === item.id ? 'border-primary-400 bg-primary-10' : 'border-border bg-surface hover:bg-surface-2'}`}><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-10 text-primary-700"><Building2 size={19} /></span><span><b className="block text-sm">{item.name}</b><small className="text-text-muted">{item.gstin ? 'GSTIN configured' : 'Add billing details'}</small></span></button>)}</div>
    {query.isLoading ? <p className="text-sm text-text-muted">Loading company profiles…</p> : <form onSubmit={save} className="grid gap-4 rounded-3xl border border-border bg-surface p-5 sm:grid-cols-2 lg:grid-cols-3">
      <div className="sm:col-span-2 lg:col-span-3"><h2 className="font-display text-lg font-semibold">{company?.name || 'Company details'}</h2><p className="mt-1 text-xs text-text-muted">These details are saved as a snapshot on new invoices and quotations.</p></div>
      {[['name','Business name','text'],['phone','Business phone','tel'],['email','Business email','email'],['website','Website','url'],['gstin','GSTIN','text'],['address','Business address','textarea'],['proprietorName','Proprietor name','text'],['authorizedSignatory','Authorized signatory','text']].map(([key,label,type]) => <label key={key} className="form-field">{label}{type === 'textarea' ? <textarea required={key === 'name'} rows="2" className={fieldClass} value={form[key]} onChange={(e) => update(key,e.target.value)} /> : <input required={key === 'name'} type={type} className={fieldClass} value={form[key]} onChange={(e) => update(key,e.target.value)} />}</label>)}
      <div className="sm:col-span-2 lg:col-span-3"><h3 className="font-semibold">Signature and company stamp</h3><p className="mt-1 text-xs text-text-muted">Optional images are resized and saved with this company profile for future quotation PDFs.</p></div>
      {[["signatureImageUrl","Authorized signature image"],["stampImageUrl","Company stamp image"]].map(([key,label]) => <label key={key} className="form-field">{label}<input type="file" accept="image/*" className={fieldClass} onChange={(e) => { uploadImage(key,label,e.target.files?.[0]); e.target.value = ''; }} />{form[key] && <span className="flex items-center justify-between text-xs text-primary-700">Image saved for this company<button type="button" className="text-danger" onClick={() => update(key,'')}>Remove</button></span>}</label>)}
      <div className="sm:col-span-2 lg:col-span-3"><h3 className="font-semibold">Bank details for General invoices</h3><p className="mt-1 text-xs text-text-muted">Optional. These fields appear in the General invoice footer.</p></div>
      {[["bankName","Bank name"],["branch","Branch"],["accountName","Account name"],["accountNumber","Account number"],["ifsc","IFSC"]].map(([key,label]) => <label key={key} className="form-field">{label}<input className={fieldClass} value={form.bankDetails?.[key] || ''} onChange={(e) => setForm((current) => ({ ...current, bankDetails: { ...current.bankDetails, [key]: e.target.value } }))} /></label>)}
      <div className="flex justify-end sm:col-span-2 lg:col-span-3"><Button loading={saving}>Save company details</Button></div>
    </form>}
  </div>;
};
