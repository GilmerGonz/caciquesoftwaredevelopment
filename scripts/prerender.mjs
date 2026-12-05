// Prerenderiza la home a HTML estático después del build para que Google (y
// cualquier bot) vea el contenido sin ejecutar JavaScript.
import { readFile, writeFile, rm } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

const root = process.cwd();
const distHtml = path.join(root, 'dist', 'index.html');
const ssrDir = path.join(root, 'dist-ssr');
const SITE_URL = 'https://www.caciquesoftwaredev.agency';

const { render, FAQ_ITEMS } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'Cacique Software Development',
    url: `${SITE_URL}/`,
    description:
      'Software a medida y automatización de procesos para dueños de negocio en Latinoamérica: más orden, menos estrés y más tiempo libre.',
    email: 'dejesusgonzalezalvarez@gmail.com',
    areaServed: ['VE', 'CO', 'MX', 'AR', 'CL', 'PE', 'EC', 'PA', 'DO'],
    openingHours: 'Mo-Sa 08:00-19:00',
    knowsAbout: ['Software a medida', 'Automatización de procesos', 'Agentes de IA para WhatsApp', 'Páginas web'],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  },
]
  .map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`)
  .join('\n    ');

let html = await readFile(distHtml, 'utf8');
html = html.replace('<!--app-html-->', render()).replace('<!--jsonld-->', jsonLd);

await writeFile(distHtml, html);
await rm(ssrDir, { recursive: true, force: true });
console.log('✓ Home prerenderizada en dist/index.html');
