import axiosInstance from '../axiosInstance';

export const getDashboardStats = async (companyId = 'all') => {
  const { data } = await axiosInstance.get('/admin/dashboard/stats', { params: { companyId } });
  return data;
};

export const getAppointmentsForDay = async (date, companyId = 'all') => {
  const { data } = await axiosInstance.get('/admin/dashboard/appointments', {
    params: { date, companyId },
  });
  return data;
};
