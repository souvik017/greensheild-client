export const PEST_CONTROL_EMAIL = 'gspc@greenshieldpestcontrol.in';

export function documentCompanyEmail(document = {}) {
  const company = document.companySnapshot || {};
  return document.companyId === 'greenshield-pest' || /pest control/i.test(company.name || '')
    ? PEST_CONTROL_EMAIL
    : company.email || 'greenshieldhomesolutions@gmail.com';
}
