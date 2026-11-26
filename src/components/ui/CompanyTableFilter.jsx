import { Building2 } from 'lucide-react'
import { useCompany } from '../../context/CompanyContext'

export function CompanyTableFilter({ value, onChange, className = '' }) {
  const { companies } = useCompany()
  return (
    <label className={`inline-flex min-h-11 items-center gap-2 rounded-xl border border-border/70 bg-surface px-3 text-sm text-text-secondary ${className}`}>
      <Building2 className="h-4 w-4 shrink-0 text-primary-700" />
      <span className="shrink-0">Company</span>
      <select
        aria-label="Filter this table by company"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="max-w-[min(56vw,16rem)] bg-transparent font-medium text-text-primary outline-none"
      >
        <option value="all">All companies</option>
        {companies.map((company) => <option key={company.id} value={company.id}>{company.name}</option>)}
      </select>
    </label>
  )
}
