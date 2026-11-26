// Company facts shown across the site (footer, contact, privacy policy, account deletion).
// The legal name and registered address must match the D-U-N-S record and the
// Google Play / Apple developer accounts exactly.
export const COMPANY = {
  brand: 'EterniRo',
  legalName: 'Eterniro Private Limited',
  // Registered office, as on the D-U-N-S record
  registeredAddress: ['A3-1302 K Town Society, Kiwale', 'Pimpri Chinchwad, Maharashtra 412101', 'India'],
  // Company Identification Number (MCA); shown in the footer when set
  cin: 'U62013PN2026PTC251643',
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
  // The reps' Android app on Google Play (live since 2026-11-26)
  androidUrl: 'https://play.google.com/store/apps/details?id=com.eterniro.fieldforce',
};

// Google's official badge artwork, used unmodified per its badge guidelines
export const GOOGLE_PLAY_BADGE =
  'https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png';
