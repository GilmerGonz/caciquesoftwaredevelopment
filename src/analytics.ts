// Google Analytics 4 opcional: solo se carga si existe VITE_GA_MEASUREMENT_ID
// y la persona aceptó las cookies. Sin ID configurado, todo esto es un no-op.
const GA_ID = import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let loaded = false;

export const loadAnalytics = (): void => {
  if (!GA_ID || loaded || typeof document === 'undefined') return;
  loaded = true;

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID);
};

export const trackEvent = (name: string, params: Record<string, unknown> = {}): void => {
  if (typeof window === 'undefined' || !window.gtag) return;
  window.gtag('event', name, params);
};
