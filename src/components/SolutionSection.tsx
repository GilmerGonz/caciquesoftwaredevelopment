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

      </div>
    </section>
  );
};
