import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Users } from 'lucide-react'
import { PageHeader } from '../../components/ui/PageHeader'
import { CompanyTableFilter } from '../../components/ui/CompanyTableFilter'
import { getCustomers } from '../../services/api/business'

export const Customers = () => {
  const [companyId, setCompanyId] = useState('all')
  const query = useQuery({ queryKey: ['customers', companyId], queryFn: () => getCustomers({ companyId }) })
  const rows = query.data?.data || []
  return <div className="space-y-6"><PageHeader eyebrow="CUSTOMER RELATIONSHIPS" title="Customers" subtitle="Customer profiles are collected from website enquiry forms and grouped by company."/><CompanyTableFilter value={companyId} onChange={setCompanyId}/><div className="overflow-x-auto rounded-3xl border border-border bg-surface"><table className="w-full min-w-[700px] text-left text-sm"><thead className="bg-background text-xs uppercase text-text-muted"><tr>{['Customer','Company','Phone','Email','Location','Enquiries','Last contact'].map((x)=><th key={x} className="px-5 py-4">{x}</th>)}</tr></thead><tbody>{rows.map((customer)=><tr key={customer._id} className="border-t border-border/60"><td className="px-5 py-4 font-medium">{customer.fullName}</td><td className="px-5 py-4">{customer.companyId === 'greenshield-pest' ? 'GreenShield Pest Control' : 'GreenShield Home Solutions'}</td><td className="px-5 py-4">{customer.phone}</td><td className="px-5 py-4">{customer.email || '—'}</td><td className="px-5 py-4">{customer.location || '—'}</td><td className="px-5 py-4">{customer.enquiryCount}</td><td className="px-5 py-4">{new Date(customer.lastContactAt).toLocaleDateString()}</td></tr>)}</tbody></table>{query.isLoading && <p className="p-8 text-center text-sm text-text-muted">Loading customers…</p>}{!query.isLoading && !rows.length && <div className="p-10 text-center"><Users className="mx-auto h-8 w-8 text-text-muted"/><p className="mt-3 text-sm text-text-muted">Website enquiries will create customer records here.</p></div>}</div></div>
}
