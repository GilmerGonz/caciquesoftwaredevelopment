import React from 'react';

const GUARANTEES = [
  { title: 'Código 100% tuyo', text: 'Sin mensualidades por licencia. Lo que construimos te pertenece.' },
  { title: '30 días de garantía', text: 'Si algo falla después del lanzamiento, lo arreglamos sin costo.' },
  { title: 'Pagas como te sea fácil', text: 'Transferencia local, Zelle, USDT o SWIFT.' },
  { title: 'Soporte directo', text: 'Hablas con quien construye tu software, por WhatsApp.' },
];

export const TrustSection: React.FC = () => {
  return (
    <section id="garantias" className="py-16 md:py-24 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <span className="badge mb-4">Sin letra chica</span>
        <h2 className="font-headline font-black text-[clamp(34px,5.5vw,60px)] leading-none m-0 mb-12">
          Tranquilidad desde el primer día
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {GUARANTEES.map((g) => (
            <div key={g.title} className="border border-[#0a0a0a] bg-white p-6">
              <h3 className="font-headline font-bold text-xl m-0 mb-2">{g.title}</h3>
              <p className="font-body text-[14px] font-light text-[#444444] leading-relaxed m-0">{g.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
