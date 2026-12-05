// Single source of truth for Dilawar Export Company contact, social links & enquiry delivery
window.DILAWAR_CONFIG = {
  companyName: 'DILAWAR EXPORT COMPANY',
  brandName: 'Dilawar Marine',
  isoCert: '305025110342Q',

  // Paste your deployed Google Apps Script Web App URL here so every enquiry saves to Excel/Google Sheet before WhatsApp redirect
  sheetsWebhookUrl: 'https://script.google.com/macros/s/AKfycbyKvIOdr4mgH-I7O_enKJtFxvLimowUi4RKsaNeL52B3Rt8avJ6CXmYGhdH3faDT7-PWQ/exec',

  // Optional: Paste Web3Forms access key (https://web3forms.com) if you also want automatic email copies
  web3formsKey: '',

  // Redirect to WhatsApp with pre-filled details on form submit
  redirectToWhatsapp: true,

  phones: [
    { display: '+91 98252 05024', href: 'tel:+919825205024' },
    { display: '+91 88665 47214', href: 'tel:+918866547214' }
  ],
  emails: [
    'sales@dilawarmarine.com',
    'dilawarexport@gmail.com',
    'marineequipmentsupplier@gmail.com'
  ],
  whatsappBase: 'https://wa.me/919825205024',
  brochureUrl: 'downloads/Dilawar-Export-Company-Brochure.pdf',

  // Social icons render ONLY when `url` is non-empty
  socials: [
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      url: 'https://wa.me/919825205024?text=Hello%20Dilawar%20Export%20Company%2C%20I%20would%20like%20to%20enquire%20about%20marine%20parts.'
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/company/dilawar-trading-export-company/'
    },
    {
      id: 'instagram',
      label: 'Instagram',
      url: 'https://www.instagram.com/marine.spare/'
    },
    {
      id: 'facebook',
      label: 'Facebook',
      url: 'https://www.facebook.com/people/Dilawar-exports7214/100066829625663/'
    }
  ]
};
