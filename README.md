# Cacique Software Development

Landing de conversión para dueños de negocio que quieren menos estrés y más orden.

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build + prerender de la home a HTML estático (SEO)
npm run preview
```

## Configuración

Copia `.env.example` a `.env` y ajusta:

- `VITE_WHATSAPP_NUMBER`: WhatsApp de la agencia.
- `VITE_GA_MEASUREMENT_ID` (opcional): Google Analytics 4.

Datos de contacto y textos globales: `src/config.ts`. Preguntas frecuentes: `src/faq.ts`
(también alimentan el schema `FAQPage` para Google).

## SEO

- La home se prerenderiza en el build (`scripts/prerender.mjs`) y se hidrata en el cliente.
- `public/robots.txt` y `public/sitemap.xml`; canonical en `https://www.caciquesoftwaredev.agency/`.
- Registrar el sitio en Google Search Console y enviar el sitemap.

## Deploy

Vercel (`vercel.json` reescribe las rutas a `index.html` para `/privacidad` y `/terminos`).
