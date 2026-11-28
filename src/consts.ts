// Site-wide constants. Update PHONE once a number is confirmed — it is
// conditionally rendered wherever it's used, so leaving it blank is safe.

export const SITE_NAME = 'A2 Commercial Fit Out';
export const SITE_NAME_FULL = 'A2 Commercial Fit Out LTD';
export const SITE_URL = 'https://commercialfitout.co.uk';
export const EMAIL = 'info@commercialfitout.co.uk';
export const PHONE = '';

// Form submissions are delivered by Web3Forms (https://web3forms.com) to the
// inbox the access key is registered with (change it at app.web3forms.com).
// The key is designed to sit in public HTML, so committing it is fine.
// Used by ContactForm and QuoteForm.
export const WEB3FORMS_ACCESS_KEY = '447a2db2-0976-4f34-a818-114ab481e704';

// Spam protection: hCaptcha via Web3Forms' free built-in integration. This
// is Web3Forms' shared free-plan site key, so there's no hCaptcha account
// to set up. Web3Forms verifies the token server-side once "hCaptcha" is
// selected as the captcha in the form's settings at app.web3forms.com.
// (reCAPTCHA is a paid Web3Forms Pro feature, which is why it isn't used.)
export const HCAPTCHA_SITE_KEY = '50b2fe65-b00b-4b9e-ad62-3ba471098be2';

// Google Analytics 4 measurement ID (e.g. 'G-XXXXXXXXXX'). Leave blank to
// disable GA entirely: no script, no CSP exceptions. When set, gtag.js
// still only loads after the visitor accepts analytics cookies.
export const GA_MEASUREMENT_ID = 'G-XY2KW6T7G3';

export const ADDRESS_LOCALITY = 'Maidstone';
export const ADDRESS_REGION = 'Kent';
export const ADDRESS_COUNTRY = 'GB';

export const AREA_SERVED = ['London', 'Kent', 'Essex', 'South East England'];

export const SOCIAL = {
  // Left empty intentionally — no verified social profiles yet.
};

export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/projects', label: 'Projects' },
  { href: '/insights', label: 'Insights' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export const SERVICE_LINKS = [
  { href: '/services/office-fit-out', label: 'Office Fit Out' },
  { href: '/services/office-refurbishment', label: 'Office Refurbishment' },
  { href: '/services/landlord-refurbishment', label: 'Landlord & Cat A Refurbishment' },
  { href: '/services/retail-fit-out', label: 'Retail & Shop Fit Out' },
  { href: '/services/healthcare-fit-out', label: 'Healthcare Fit Out' },
  { href: '/services/industrial-fit-out', label: 'Industrial Fit Out' },
  { href: '/services/higher-education-fit-out', label: 'Higher Education Fit Out' },
];

// Location pages are temporarily removed from the site (see LOCATION_LINKS
// history in git) — LOCATION_LINKS is unused while they're disabled.
