// Datos de contacto y del sitio en un solo lugar.
export const SITE_URL = 'https://www.caciquesoftwaredev.agency';

// WhatsApp en formato internacional sin signos (código de país + número).
export const WHATSAPP_NUMBER: string =
  import.meta.env.VITE_WHATSAPP_NUMBER || '584141165570';

// Idealmente cambiar por un correo con dominio propio (ej. hola@caciquesoftwaredev.agency).
export const CONTACT_EMAIL = 'dejesusgonzalezalvarez@gmail.com';

export const CTA_LABEL = 'Quiero mi diagnóstico gratis';

export const buildWhatsAppUrl = (message: string): string =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const DEFAULT_WA_MESSAGE =
  'Hola Cacique, quiero un diagnóstico gratis para ordenar mi negocio.';
