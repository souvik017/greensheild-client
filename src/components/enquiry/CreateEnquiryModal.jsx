import { useEffect, useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import toast from 'react-hot-toast';
import { Modal } from '../Modal/Modal';
import { Field } from '../ui/FormControls';
import { EnquiryForm } from '../EnquiryForm/EnquiryForm';
import { submitEnquiry } from '../../services/api/enquiries';
import { getServiceName } from '../../utils/serviceName';
import { getAdminServices } from '../../services/api/services';
import { useCompany } from '../../context/CompanyContext';
import { SearchableSelect } from '../ui/SearchableSelect';

export const CreateEnquiryModal = ({ isOpen, onClose, onCreated }) => {
  const { t, i18n } = useTranslation();
  const { companies } = useCompany();
  const [selectedServiceId, setSelectedServiceId] = useState('');
  const [companyId, setCompanyId] = useState('greenshield');

  const { data: servicesData } = useQuery({
    queryKey: ['services', 'admin-options'],
    queryFn: () => getAdminServices(),
    enabled: isOpen,
  });

  useEffect(() => {
    if (!isOpen) {
      setSelectedServiceId('');
      setCompanyId('greenshield');
    }
  }, [isOpen]);

  const services = servicesData?.data || [];
  const serviceOptions = services.map((service) => ({
    value: String(service._id),
    label: getServiceName(service, i18n),
  }));
  const selectedService = useMemo(
    () => services.find((service) => String(service._id) === String(selectedServiceId)),
    [services, selectedServiceId]
  );

  const handleCreate = async (payload) => {
    try {
      await submitEnquiry({ ...payload, companyId, source: 'admin' });
      toast.success(t('admin.enquiryCreated'));
      onCreated?.();
      onClose();
    } catch (error) {
      toast.error(error?.response?.data?.message || t('admin.errorGeneric'));
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={t('admin.createEnquiry')} size="xl">
      <div className="space-y-5">
        <Field label="Company" required>
          <SearchableSelect
            options={companies.map((company) => ({ value: company.id, label: company.name }))}
            value={companyId}
            onChange={setCompanyId}
            placeholder="Choose a company"
            searchPlaceholder="Search companies…"
          />
        </Field>
        <Field label={t('admin.service')} hint={t('admin.serviceOptionalHint')}>
          <SearchableSelect
            options={serviceOptions}
            value={selectedServiceId}
            onChange={setSelectedServiceId}
            placeholder={t('admin.noServiceSelected')}
            searchPlaceholder="Search services…"
          />
        </Field>

        <EnquiryForm
          key={selectedServiceId || 'none'}
          serviceId={selectedService?._id}
          serviceSlug={selectedService?.slug}
          serviceName={selectedService ? getServiceName(selectedService, i18n) : undefined}
          category={selectedService?.category}
          categoryFields={selectedService?.enquiryFields || []}
          submitLabel={t('admin.createEnquiry')}
          onSubmit={handleCreate}
          showSuccessState={false}
        />
      </div>
    </Modal>
  );
};
