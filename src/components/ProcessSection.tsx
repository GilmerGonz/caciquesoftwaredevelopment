import React from 'react';
import { CTA_LABEL } from '../config';
import { Reveal } from './Reveal';

const STEPS = [
  {
    title: 'Conversamos 30 minutos',
    text: 'Nos cuentas qué te estresa. Es gratis.',
  },
  {
    title: 'Pruebas tu prototipo en 3 días',
    text: 'Ves tu sistema funcionando antes de decidir.',
  },
  {
    title: 'Lo lanzamos y te acompañamos',
    text: 'Entrega final, capacitación y 30 días de garantía.',
  },
];

export const ProcessSection: React.FC = () => {
  return (
    <section id="proceso" className="bg-white border-y border-[#0a0a0a] py-16 md:py-24 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <span className="badge mb-4">Cómo funciona</span>
          <h2 className="font-headline font-black text-[clamp(34px,5.5vw,60px)] leading-none m-0 mb-12">
            Así de simple
          </h2>
        </Reveal>

        <ol className="list-none p-0 m-0 grid md:grid-cols-3 gap-10">
          {STEPS.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 120}>
              <span className="inline-flex items-center justify-center w-12 h-12 bg-[#0a0a0a] text-white font-headline font-black text-2xl mb-4">
                {i + 1}
              </span>
              <h3 className="font-headline font-bold text-2xl m-0 mb-2">{step.title}</h3>
              <p className="font-body text-[15px] font-light text-[#444444] leading-relaxed m-0">{step.text}</p>
            </Reveal>
          ))}
        </ol>

        <Reveal className="mt-12" delay={100}>
          <a href="#diagnostico" className="btn-primary">
            {CTA_LABEL}
          </a>
        </Reveal>
      </div>
    </section>
  );
};
