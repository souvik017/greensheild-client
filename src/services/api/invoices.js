import axiosInstance from '../axiosInstance';

export const createInvoice = async (appointmentId, invoiceData) => {
  const { data } = await axiosInstance.post(`/admin/appointments/${appointmentId}/invoice`, invoiceData);
  return data;
};

export const createStandaloneInvoice = async (invoiceData) => {
  const { data } = await axiosInstance.post('/admin/invoices', invoiceData);
  return data;
};

export const getInvoices = async (params = {}) => {
  const { data } = await axiosInstance.get('/admin/invoices', { params });
  return data;
};

export const getInvoiceById = async (id) => {
  const { data } = await axiosInstance.get(`/admin/invoices/${id}`);
  return data;
};

export const updateInvoicePaymentStatus = async (id, paymentStatus, companyId = 'all') => {
  const { data } = await axiosInstance.patch(`/admin/invoices/${id}/payment-status`, { paymentStatus }, { params: { companyId } });
  return data;
};

export const saveInvoicePayments = async (id, payments) => {
  const { data } = await axiosInstance.patch(`/admin/invoices/${id}/payment-status`, { payments });
  return data;
};

export const deleteInvoice = async (id, companyId = 'all') => {
  const { data } = await axiosInstance.delete(`/admin/invoices/${id}`, { params: { companyId } });
  return data;
};
