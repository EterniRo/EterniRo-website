// Company facts shown across the site (footer, contact, privacy policy, account deletion).
// The legal name and registered address must match the D-U-N-S record and the
// Google Play / Apple developer accounts exactly.
export const COMPANY = {
  brand: 'EterniRo',
  legalName: 'Eterniro Pvt. Ltd.',
  // TODO before going live: the registered office address exactly as on the D-U-N-S record
  registeredAddress: ['Pune, Maharashtra', 'India'],
  // Company Identification Number (MCA); shown in the footer when set
  cin: '',
  email: 'contact@eterniro.com',
  privacyEmail: 'contact@eterniro.com',
  careersEmail: 'careers@eterniro.com',
  phone: '+91 9511910990',
  website: 'https://eterniro.com',
};

// The legal name without a trailing full stop, for use before "." at the end of a sentence
export const legalNameNoDot = () => COMPANY.legalName.replace(/\.$/, '');

export const PRODUCT = {
  name: 'EterniRo Field Force',
  portalUrl: 'https://mr.eterniro.com',
};
