export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: '¿Cuánto cuesta?',
    answer:
      'Una página web tiene un precio estándar de 180 USD e incluye dominio propio y hosting por 1 año con certificado SSL, más la redacción SEO. Para software, automatizaciones o asistentes con IA, te damos un precio claro en el diagnóstico gratis, sin compromiso. Puedes pagar por transferencia local, Zelle, USDT o SWIFT.',
  },
  {
    question: '¿Cuánto tarda?',
    answer:
      'Normalmente pruebas una demo funcional en 3 días, a veces en menos. Si tu proyecto es más complejo puede tardar más, y te lo decimos desde el inicio.',
  },
  {
    question: '¿Necesito saber de tecnología?',
    answer:
      'No. Te lo entregamos fácil de usar, con capacitación en video y soporte por WhatsApp.',
  },
  {
    question: '¿El software es mío? ¿Y si algo falla?',
    answer:
      'Sí, es tuyo y tienes el control total. Al terminar te entregamos todo el código fuente y todas las credenciales, sin mensualidades por licencia. Además tienes 30 días de garantía sin costo después de la entrega.',
  },
];
