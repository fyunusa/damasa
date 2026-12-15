export const publicSiteUrl = "https://damasa.netlify.app/";

const whatsappNumber = "2349128370920";

export const createWhatsAppUrl = (message) =>
  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

export const whatsappUrl = createWhatsAppUrl(
  "Hello Damasa Academy! I'd like to book a free trial lesson.",
);
