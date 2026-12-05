import React from 'react';

const SOLUTIONS = [
  {
    title: 'Todo en un solo lugar',
    text: 'Clientes, ventas, inventario y pagos en un panel simple. Sabes cómo va tu negocio en segundos, desde el celular.',
  },
  {
    title: 'Tareas que se hacen solas',
    text: 'Recordatorios, facturas, reportes y seguimiento de clientes automáticos. Recuperas horas cada semana.',
  },
  {
    title: 'Atención sin vivir pegado al celular',
    text: 'Un asistente en WhatsApp con IA responde preguntas y toma pedidos las 24 horas, y deja todo anotado.',
  },
];

export const SolutionSection: React.FC = () => {
  return (
    <section id="solucion" className="py-16 md:py-24 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <span className="badge mb-4">Qué hacemos</span>
        <h2 className="font-headline font-black text-[clamp(34px,5.5vw,60px)] leading-none m-0 mb-12 max-w-3xl">
          Te devolvemos el control de tu negocio
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {SOLUTIONS.map((s, i) => (
            <article key={s.title} className="card !p-7">
              <span className="font-headline font-black text-5xl text-[#cccccc] block leading-none mb-3">
                0{i + 1}
              </span>
              <h3 className="font-headline font-bold text-2xl m-0 mb-3">{s.title}</h3>
              <p className="font-body text-[15px] font-light text-[#444444] leading-relaxed m-0">{s.text}</p>
            </article>
          ))}
        </div>

        <p className="font-body text-base text-[#333333] mt-10 max-w-2xl">
          ¿Además necesitas una página web que te traiga clientes y que aparezca en Google? También la
          creamos, rápida y lista para vender.
        </p>
      </div>
    </section>
  );
};
