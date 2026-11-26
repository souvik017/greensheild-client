import { createContext, useContext, useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import { getCompanies } from '../services/api/business'

export const COMPANIES = [
  { id: 'greenshield', name: 'GreenShield Home Solutions' },
  { id: 'greenshield-pest', name: 'GreenShield Pest Control' },
]

const CompanyContext = createContext(null)

export function CompanyProvider({ children }) {
  const { data } = useQuery({ queryKey: ['companies'], queryFn: getCompanies })
  const companies = data?.data?.length ? data.data.map((item) => ({ ...item, id: item.id || item.companyId, name: item.name })) : COMPANIES
  const value = useMemo(() => ({ companies }), [companies])
  return <CompanyContext.Provider value={value}>{children}</CompanyContext.Provider>
}

export function useCompany() {
  const context = useContext(CompanyContext)
  if (!context) throw new Error('useCompany must be used inside CompanyProvider')
  return context
}
