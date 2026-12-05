import React from 'react';
import { Reveal } from './Reveal';

const SOLUTIONS = [
  {
    title: 'Todo en un solo lugar',
    text: 'Clientes, ventas y pagos en un panel simple, desde tu celular.',
  },
  {
    title: 'Tareas que se hacen solas',
    text: 'Recordatorios, facturas y reportes automáticos. Recuperas horas cada semana.',
  },
  {
    title: 'Atención sin vivir pegado al celular',
    text: 'Un asistente en WhatsApp responde y toma pedidos las 24 horas.',
  },
];

export const SolutionSection: React.FC = () => {
  return (
    <section id="solucion" className="py-16 md:py-24 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <span className="badge mb-4">Qué hacemos</span>
          <h2 className="font-headline font-black text-[clamp(34px,5.5vw,60px)] leading-none m-0 mb-12 max-w-3xl">
            Te devolvemos el control de tu negocio
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-8">
          {SOLUTIONS.map((s, i) => (
            <Reveal key={s.title} delay={i * 110} className="h-full">
              <article className="card !p-7 h-full">
                <span className="font-headline font-black text-5xl text-[#cccccc] block leading-none mb-3">
                  0{i + 1}
                </span>
                <h3 className="font-headline font-bold text-2xl m-0 mb-3">{s.title}</h3>
                <p className="font-body text-[15px] font-light text-[#444444] leading-relaxed m-0">{s.text}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12" delay={100}>
          <div className="bg-white border border-[#0a0a0a] p-6 md:p-8 grid md:grid-cols-[auto_1fr] gap-6 md:gap-12 items-center">
            <div>
              <span className="badge mb-3">¿Solo necesitas tu página web?</span>
              <p className="font-headline font-black text-6xl md:text-7xl leading-none m-0">180 USD</p>
              <p className="font-body text-sm text-[#555555] m-0 mt-1">Precio estándar por página web</p>
            </div>
            <ul className="list-none p-0 m-0 grid sm:grid-cols-2 gap-x-6 gap-y-2 font-body text-[15px] text-[#0a0a0a]">
              <li>✓ Dominio propio por 1 año</li>
              <li>✓ Hosting por 1 año con SSL</li>
              <li>✓ Redacción SEO para aparecer en Google</li>
              <li>✓ Demo funcional en 3 días</li>
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
