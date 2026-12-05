import React from 'react';
import { Reveal } from './Reveal';

const PAINS = [
  'Tus pedidos y clientes se pierden entre chats de WhatsApp.',
  'Llevas las cuentas en Excel, un cuaderno o de memoria.',
  'Si no estás tú, nada funciona.',
];

export const PainSection: React.FC = () => {
  return (
    <section id="problema" className="bg-[#0a0a0a] text-[#F5F5F5] py-16 md:py-24 px-4 sm:px-8">
      <div className="max-w-4xl mx-auto">
        <Reveal>
          <h2 className="font-headline font-black text-[clamp(34px,5.5vw,60px)] leading-none m-0 mb-10">
            ¿Te suena familiar?
          </h2>
        </Reveal>
        <ul className="list-none p-0 m-0 space-y-4 mb-12">
          {PAINS.map((pain, i) => (
            <Reveal as="li" key={pain} delay={i * 120}>
              <span className="block font-body text-lg md:text-xl font-light text-[#dddddd] border-l-4 border-[#F5F5F5] pl-5 py-1">
                {pain}
              </span>
            </Reveal>
          ))}
        </ul>
        <Reveal delay={150}>
          <p className="font-headline font-bold text-[clamp(24px,3.5vw,38px)] leading-tight m-0">
            No necesitas trabajar más horas.
            <br />
            Necesitas un sistema que trabaje por ti.
          </p>
        </Reveal>
      </div>
    </section>
  );
};
