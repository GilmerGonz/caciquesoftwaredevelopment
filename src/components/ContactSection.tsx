import React, { useState } from 'react';
import { CTA_LABEL, CONTACT_EMAIL, buildWhatsAppUrl, DEFAULT_WA_MESSAGE } from '../config';
import { trackEvent } from '../analytics';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [details, setDetails] = useState('');
  const [consent, setConsent] = useState(false);
  const [sent, setSent] = useState(false);

  const message = () =>
    `Hola Cacique, soy ${name}.\n` +
    `Mi WhatsApp: ${phone}\n` +
    `Lo que más me quita tiempo o me estresa: ${details || 'Quiero un diagnóstico gratis para ordenar mi negocio.'}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !consent) return;
    trackEvent('generate_lead', { method: 'whatsapp_form' });
    window.open(buildWhatsAppUrl(message()), '_blank', 'noopener');
    setSent(true);
  };

  const inputClass =
    'w-full bg-white border border-[#0a0a0a] p-3.5 font-body text-base text-[#0a0a0a] focus:outline-none focus:ring-2 focus:ring-[#0a0a0a]';
  const labelClass = 'block font-body text-xs font-semibold uppercase tracking-wider text-[#0a0a0a] mb-1.5';

  return (
    <section id="diagnostico" className="bg-[#0a0a0a] py-16 md:py-24 px-4 sm:px-8">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-start">
        <div className="text-[#F5F5F5]">
          <h2 className="font-headline font-black text-[clamp(36px,6vw,66px)] leading-none m-0 mb-5">
            Empieza a tener orden esta semana
          </h2>
          <p className="font-body text-lg font-light text-[#cccccc] leading-relaxed mb-6">
            Cuéntanos qué te estresa de tu negocio. En una llamada gratis de 30 minutos te decimos cómo
            resolverlo y cuánto costaría.
          </p>
          <ul className="list-none p-0 m-0 space-y-2 font-body text-[15px] text-[#F5F5F5]">
            <li>✓ Respuesta en menos de 24 horas</li>
            <li>✓ Prototipo funcional en 3 días</li>
            <li>✓ Sin compromiso</li>
          </ul>
        </div>

        <div className="bg-[#F5F5F5] border-2 border-[#F5F5F5] p-6 md:p-8">
          {sent ? (
            <div role="status">
              <h3 className="font-headline font-black text-3xl m-0 mb-3">¡Listo!</h3>
              <p className="font-body text-[15px] text-[#333333] leading-relaxed mb-4">
                Se abrió WhatsApp con tu mensaje. Solo pulsa enviar y te respondemos en menos de 24 horas.
              </p>
              <a
                href={buildWhatsAppUrl(message())}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full"
              >
                Abrir WhatsApp de nuevo
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="lead-name" className={labelClass}>
                  Tu nombre *
                </label>
                <input
                  id="lead-name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Ej. Carlos Mendoza"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="lead-phone" className={labelClass}>
                  Tu WhatsApp *
                </label>
                <input
                  id="lead-phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  placeholder="+58 412 1234567"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="lead-details" className={labelClass}>
                  ¿Qué te quita más tiempo? (opcional)
                </label>
                <textarea
                  id="lead-details"
                  rows={3}
                  placeholder="Ej. Llevo pedidos por WhatsApp y se me pierden."
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  className={inputClass}
                />
              </div>
              <label className="flex items-start gap-3 font-body text-[13px] text-[#444444] leading-snug cursor-pointer">
                <input
                  type="checkbox"
                  required
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 w-4 h-4 accent-[#0a0a0a]"
                />
                <span>
                  Acepto que usen mis datos para contactarme según la{' '}
                  <a href="/privacidad" target="_blank" rel="noopener noreferrer" className="underline text-[#0a0a0a]">
                    Política de Privacidad
                  </a>
                  .
                </span>
              </label>
              <button type="submit" className="btn-primary w-full">
                {CTA_LABEL}
              </button>
              <p className="font-body text-xs text-[#555555] text-center m-0">
                ¿Prefieres escribir directo?{' '}
                <a
                  href={buildWhatsAppUrl(DEFAULT_WA_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('click_whatsapp', { location: 'contact_form' })}
                  className="underline text-[#0a0a0a] font-semibold"
                >
                  WhatsApp
                </a>{' '}
                o{' '}
                <a href={`mailto:${CONTACT_EMAIL}`} className="underline text-[#0a0a0a] font-semibold">
                  correo
                </a>
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
