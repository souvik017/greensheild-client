import axiosInstance from '../axiosInstance';

export const getCompanies = async () => (await axiosInstance.get('/admin/companies')).data;
export const updateCompanyProfile = async (id, profile) => (await axiosInstance.patch(`/admin/companies/${id}`, profile)).data;
export const getCustomers = async (params = {}) => (await axiosInstance.get('/admin/customers', { params })).data;
export const getQuotations = async (params = {}) => (await axiosInstance.get('/admin/quotations', { params })).data;
export const createQuotation = async (payload) => (await axiosInstance.post('/admin/quotations', payload)).data;
export const updateQuotationDocument = async (id, documentHtml) => (await axiosInstance.patch(`/admin/quotations/${id}/document`, { documentHtml })).data;
export const updateQuotationStatus = async (id, status, companyId = 'all') => (await axiosInstance.patch(`/admin/quotations/${id}/status`, { status }, { params: { companyId } })).data;
export const deleteQuotation = async (id, companyId = 'all') => (await axiosInstance.delete(`/admin/quotations/${id}`, { params: { companyId } })).data;
export const getInventory = async (params = {}) => (await axiosInstance.get('/admin/inventory', { params })).data;
export const createInventoryItem = async (payload) => (await axiosInstance.post('/admin/inventory', payload)).data;
export const updateInventoryItem = async (id, payload) => (await axiosInstance.patch(`/admin/inventory/${id}`, payload)).data;
export const addInventoryMovement = async (id, payload) => (await axiosInstance.post(`/admin/inventory/${id}/movements`, payload)).data;
export const getExpenses = async (params = {}) => (await axiosInstance.get('/admin/expenses', { params })).data;
export const createExpense = async (payload) => (await axiosInstance.post('/admin/expenses', payload)).data;
export const updateExpense = async (id, payload) => (await axiosInstance.patch(`/admin/expenses/${id}`, payload)).data;
export const deleteExpense = async (id, companyId = 'all') => (await axiosInstance.delete(`/admin/expenses/${id}`, { params: { companyId } })).data;
