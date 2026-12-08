// Everything you may want to change before going live lives here or in .env

export const CONFIG = {
  // Checkout link of the Creative Pack (Whop or other platform)
  checkoutUrl: import.meta.env.VITE_CHECKOUT_URL || 'https://whop.com/checkout/plan_x3I8sE2jscJCi/',
  // Where "Book a call" / custom requests go
  contactEmail: import.meta.env.VITE_CONTACT_EMAIL || 'vitorianogueirax4@gmail.com',
  // WhatsApp number in international format, digits only (e.g. 5511999990000)
  whatsapp: import.meta.env.VITE_WHATSAPP || '5511983538334',
  // Sends quiz leads by email. FormSubmit requires a first-time activation confirmation.
  leadEndpoint: import.meta.env.VITE_LEAD_ENDPOINT || 'https://formsubmit.co/ajax/vitorianogueirax4@gmail.com',
  price: '59,90 USD',
  imageCount: '800+',
}

export const contactHref = (message: string) =>
  CONFIG.whatsapp
    ? `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(message)}`
    : `mailto:${CONFIG.contactEmail}?subject=${encodeURIComponent('Custom creatives — Spinly')}&body=${encodeURIComponent(message)}`
