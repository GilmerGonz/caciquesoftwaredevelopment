import React from 'react';

const PAINS = [
  'Los pedidos y clientes se pierden entre cientos de chats de WhatsApp.',
  'Llevas las cuentas en Excel, en un cuaderno o de memoria.',
  'Repites las mismas tareas todos los días y no te alcanza el tiempo.',
  'Si no estás tú, nada funciona.',
];

export const PainSection: React.FC = () => {
  return (
    <section id="problema" className="bg-[#0a0a0a] text-[#F5F5F5] py-16 md:py-24 px-4 sm:px-8">
      <div className="max-w-4xl mx-auto">
        <h2 className="font-headline font-black text-[clamp(34px,5.5vw,60px)] leading-none m-0 mb-10">
          ¿Te suena familiar?
        </h2>
        <ul className="list-none p-0 m-0 space-y-4 mb-12">
          {PAINS.map((pain) => (
            <li
              key={pain}
              className="font-body text-lg md:text-xl font-light text-[#dddddd] border-l-4 border-[#F5F5F5] pl-5 py-1"
            >
              {pain}
            </li>
          ))}
        </ul>
        <p className="font-headline font-bold text-[clamp(24px,3.5vw,38px)] leading-tight m-0">
          No necesitas trabajar más horas.
          <br />
          Necesitas un sistema que trabaje por ti.
        </p>
      </div>
    </section>
  );
};
