// Everything you may want to change before going live lives here or in .env

export const CONFIG = {
  // Checkout link of the Creative Pack (Whop or other platform)
  checkoutUrl: import.meta.env.VITE_CHECKOUT_URL || '#pricing',
  // Where "Book a call" / custom requests go
  contactEmail: import.meta.env.VITE_CONTACT_EMAIL || 'hello@spinly.co',
  // WhatsApp number in international format, digits only (e.g. 5511999990000)
  whatsapp: import.meta.env.VITE_WHATSAPP || '',
  // Optional: URL that receives quiz leads as JSON (Make, Zapier, Formspree, Google Apps Script...)
  leadEndpoint: import.meta.env.VITE_LEAD_ENDPOINT || '',
  price: 'US$59.90',
  imageCount: '800+',
}

export const contactHref = (message: string) =>
  CONFIG.whatsapp
    ? `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(message)}`
    : `mailto:${CONFIG.contactEmail}?subject=${encodeURIComponent('Custom creatives — Spinly')}&body=${encodeURIComponent(message)}`
