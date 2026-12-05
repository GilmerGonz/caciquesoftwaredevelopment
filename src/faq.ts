export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: '¿Cuánto cuesta?',
    answer:
      'Depende de lo que necesite tu negocio. En el diagnóstico gratis de 30 minutos entendemos tu caso y te damos una cotización a la medida, sin compromiso.',
  },
  {
    question: '¿En cuánto tiempo lo tengo funcionando?',
    answer:
      'Tienes un prototipo funcional para probar en 3 días. La versión final toma de 1 a 3 semanas según la complejidad, y siempre sabes en qué paso vamos.',
  },
  {
    question: '¿Necesito saber de tecnología?',
    answer:
      'No. Lo hacemos simple: paneles fáciles de usar, capacitación en video y soporte por WhatsApp si te trabas con algo.',
  },
  {
    question: '¿El software es realmente mío?',
    answer:
      'Sí. Te entregamos el código, el repositorio y la documentación. Sin licencias ni mensualidades por usar tu propio sistema.',
  },
  {
    question: '¿Cómo puedo pagar?',
    answer:
      'Como te quede más fácil en Latinoamérica: transferencia bancaria local, Zelle, USDT (Binance) o SWIFT.',
  },
  {
    question: '¿Qué pasa si algo falla después de entregarlo?',
    answer:
      'Tienes 30 días de garantía técnica sin costo adicional, y después seguimos disponibles para soporte y mejoras.',
  },
];
