import React from 'react';
import { buildWhatsAppUrl, DEFAULT_WA_MESSAGE } from '../config';
import { trackEvent } from '../analytics';

export const WhatsAppFloat: React.FC = () => {
  return (
    <a
      href={buildWhatsAppUrl(DEFAULT_WA_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent('click_whatsapp', { location: 'floating_button' })}
      aria-label="Escribir por WhatsApp"
      className="fixed bottom-4 right-4 z-40 flex items-center gap-2 bg-[#25D366] text-[#0a0a0a] font-body font-bold text-sm px-4 py-3 rounded-full shadow-[0_4px_14px_rgba(0,0,0,0.3)] no-underline hover:brightness-95 transition"
    >
      <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
        <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.9L2 22l5.25-1.38A9.9 9.9 0 1 0 12.04 2Zm5.8 14.1c-.25.7-1.45 1.33-2 1.4-.52.08-1.17.11-1.9-.12a17 17 0 0 1-1.72-.64c-3.03-1.3-5-4.35-5.15-4.55-.15-.2-1.23-1.63-1.23-3.1 0-1.48.78-2.2 1.05-2.5.27-.3.6-.37.8-.37h.57c.18 0 .43-.07.67.52.25.6.85 2.07.92 2.22.08.15.12.33.03.52-.1.2-.15.32-.3.5-.15.17-.31.38-.45.51-.15.15-.3.3-.13.6.17.3.75 1.23 1.62 2 1.1.98 2.03 1.28 2.33 1.43.3.15.47.12.65-.07.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.72.82 2.02.97.3.15.5.22.57.35.07.12.07.72-.18 1.42Z" />
      </svg>
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
};
