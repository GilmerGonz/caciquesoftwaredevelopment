import React, { useState } from 'react';
import { FAQ_ITEMS } from '../faq';
import { Reveal } from './Reveal';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white border-y border-[#0a0a0a] py-16 md:py-24 px-4 sm:px-8">
      <div className="max-w-3xl mx-auto">
        <Reveal>
          <span className="badge mb-4">Preguntas frecuentes</span>
          <h2 className="font-headline font-black text-[clamp(34px,5.5vw,60px)] leading-none m-0 mb-10">
            Resolvemos tus dudas
          </h2>
        </Reveal>

        <Reveal delay={100} className="border-t border-[#0a0a0a]">
          {FAQ_ITEMS.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={item.question} className="border-b border-[#0a0a0a]">
                <h3 className="m-0">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    className="w-full flex items-center justify-between gap-4 text-left bg-transparent border-none cursor-pointer py-5 font-headline font-bold text-xl md:text-2xl text-[#0a0a0a]"
                  >
                    <span>{item.question}</span>
                    <span className="text-2xl leading-none" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                </h3>
                <div id={`faq-panel-${i}`} hidden={!isOpen}>
                  <p className="font-body text-[15px] font-light text-[#444444] leading-relaxed m-0 pb-5 pr-8">
                    {item.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
};
