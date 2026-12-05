import React, { useState } from 'react';
import { CTA_LABEL } from '../config';

const LINKS = [
  { href: '#solucion', label: 'Qué hacemos' },
  { href: '#proceso', label: 'Cómo funciona' },
  { href: '#faq', label: 'Preguntas' },
];

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#F5F5F5] border-b border-[#0a0a0a]">
      <nav
        className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between"
        aria-label="Navegación principal"
      >
        <a href="#inicio" className="flex flex-col leading-none no-underline text-[#0a0a0a]">
          <span className="font-headline font-black text-2xl tracking-tight">CACIQUE</span>
          <span className="font-body text-[9px] tracking-[0.25em] uppercase text-[#555555]">
            Software Development
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-8 list-none m-0 p-0">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="font-body text-[13px] font-semibold tracking-[0.12em] uppercase text-[#0a0a0a] hover:text-[#555555] no-underline transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a href="#diagnostico" className="btn-primary !py-2.5 !px-5 !text-[13px] !font-semibold">
              Diagnóstico gratis
            </a>
          </li>
        </ul>

        <button
          type="button"
          onClick={() => setIsOpen((v) => !v)}
          className="md:hidden p-2 text-[#0a0a0a] bg-transparent border border-[#0a0a0a] font-body text-xs font-semibold uppercase tracking-wider"
          aria-expanded={isOpen}
          aria-controls="nav-menu"
        >
          {isOpen ? 'Cerrar' : 'Menú'}
        </button>
      </nav>

      {isOpen && (
        <div id="nav-menu" className="md:hidden bg-[#F5F5F5] border-t border-[#0a0a0a] px-4 py-5 flex flex-col gap-4">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setIsOpen(false)}
              className="font-body text-sm font-semibold uppercase tracking-wider text-[#0a0a0a] no-underline"
            >
              {l.label}
            </a>
          ))}
          <a href="#diagnostico" onClick={() => setIsOpen(false)} className="btn-primary !py-3">
            {CTA_LABEL}
          </a>
        </div>
      )}
    </header>
  );
};
