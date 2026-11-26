import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Calendar, Search, UserRound } from 'lucide-react';
import { Modal } from '../Modal/Modal';
import { Button } from '../Button/Button';
import { getAppointments } from '../../services/api/appointments';
import { getCustomers } from '../../services/api/business';
import { shortId } from '../../utils/formatId';
import { formatDate } from '../../utils/formatDate';

export const InvoiceAppointmentPickerModal = ({ isOpen, onClose, companyId, onSelect }) => {
  const [search, setSearch] = useState('');
  const [sourceType, setSourceType] = useState('appointment');
  const query = useQuery({
    queryKey: ['invoice-appointment-options', companyId],
    queryFn: () => getAppointments({ companyId }),
    enabled: isOpen && sourceType === 'appointment',
  });
  const customersQuery = useQuery({
    queryKey: ['invoice-customer-options', companyId],
    queryFn: () => getCustomers({ companyId }),
    enabled: isOpen && sourceType === 'customer',
  });
  const appointments = query.data?.data || [];
  const filtered = useMemo(() => {
    const needle = search.trim().toLowerCase();
    if (!needle) return appointments;
    return appointments.filter((appointment) => {
      const name = appointment.enquiryId?.fullName || appointment.customerSnapshot?.name || '';
      const phone = appointment.enquiryId?.phone || appointment.customerSnapshot?.phone || '';
      return `${name} ${phone} ${appointment._id}`.toLowerCase().includes(needle);
    });
  }, [appointments, search]);
  const customers = customersQuery.data?.data || [];
  const filteredCustomers = useMemo(() => {
    const needle = search.trim().toLowerCase();
    if (!needle) return customers;
    return customers.filter((customer) => `${customer.fullName || ''} ${customer.phone || ''} ${customer.email || ''} ${customer.location || ''}`.toLowerCase().includes(needle));
  }, [customers, search]);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Create an invoice" size="lg">
      <div className="space-y-4">
        <div className="flex gap-2 rounded-xl bg-background p-1">
          {[['appointment', 'From appointment'], ['customer', 'For a customer']].map(([value, label]) => (
            <button key={value} type="button" onClick={() => { setSourceType(value); setSearch(''); }} className={`flex-1 rounded-lg px-3 py-2 text-sm font-medium ${sourceType === value ? 'bg-surface text-text-primary shadow-sm' : 'text-text-muted'}`}>{label}</button>
          ))}
        </div>
        <label className="relative block">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search customer, phone or ID" className="w-full rounded-xl border border-border bg-background py-2.5 pl-10 pr-3 text-sm" />
        </label>
        {sourceType === 'customer' ? <>
          {customersQuery.isLoading ? <p className="p-6 text-center text-sm text-text-muted">Loading customers…</p> : null}
          {customersQuery.isError ? <div className="rounded-xl border border-danger/30 bg-danger/5 p-4 text-sm text-danger"><p>Could not load customers.</p><Button className="mt-3" size="sm" variant="outline" onClick={() => customersQuery.refetch()}>Try again</Button></div> : null}
          {!customersQuery.isLoading && !customersQuery.isError && filteredCustomers.length === 0 ? <p className="p-6 text-center text-sm text-text-muted">No matching customers.</p> : null}
          <div className="max-h-[55vh] space-y-2 overflow-y-auto">
            {filteredCustomers.map((customer) => <div key={`${customer.companyId}-${customer._id}`} className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-4 sm:flex-row sm:items-center sm:justify-between"><div className="min-w-0"><p className="truncate font-semibold text-text-primary">{customer.fullName || 'Customer'}</p><p className="mt-1 text-xs text-text-muted">{customer.phone}{customer.email ? ` · ${customer.email}` : ''}</p><p className="mt-1 flex items-center gap-1 text-[11px] text-text-muted"><UserRound size={12}/>{customer.location || (customer.companyId === 'greenshield-pest' ? 'GreenShield Pest Control' : 'GreenShield Home Solutions')}</p></div><Button size="sm" onClick={() => onSelect({ type: 'customer', record: customer })}>Create invoice</Button></div>)}
          </div>
        </> : <>
        {query.isLoading ? <p className="p-6 text-center text-sm text-text-muted">Loading appointments…</p> : null}
        {query.isError ? <div className="rounded-xl border border-danger/30 bg-danger/5 p-4 text-sm text-danger"><p>Could not load appointments.</p><Button className="mt-3" size="sm" variant="outline" onClick={() => query.refetch()}>Try again</Button></div> : null}
        {!query.isLoading && !query.isError && filtered.length === 0 ? <p className="p-6 text-center text-sm text-text-muted">No matching appointments.</p> : null}
        <div className="max-h-[55vh] space-y-2 overflow-y-auto">
          {filtered.map((appointment) => {
            const name = appointment.enquiryId?.fullName || appointment.customerSnapshot?.name || 'Customer';
            const phone = appointment.enquiryId?.phone || appointment.customerSnapshot?.phone || '';
            return (
              <div key={appointment._id} className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <p className="truncate font-semibold text-text-primary">{name}</p>
                  <p className="mt-1 text-xs text-text-muted">{phone}{phone ? ' · ' : ''}{formatDate(appointment.scheduledDate)} at {appointment.scheduledTime}</p>
                  <p className="mt-1 flex items-center gap-1 text-[11px] text-text-muted"><Calendar size={12}/>{shortId(appointment._id)} · {appointment.status}</p>
                </div>
                <Button size="sm" onClick={() => onSelect({ type: 'appointment', record: appointment })}>Create invoice</Button>
              </div>
            );
          })}
        </div>
        </>}
      </div>
    </Modal>
  );
};
