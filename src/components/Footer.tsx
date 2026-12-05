import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0a0a0a] border-t border-[#333333] py-8 pb-24 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
        <div className="flex flex-col">
          <span className="font-headline font-black text-xl text-white tracking-tight">CACIQUE</span>
          <span className="font-body text-[10px] tracking-[0.2em] text-[#bbbbbb] uppercase">
            Software Development
          </span>
          <span className="font-body text-xs text-[#999999] mt-1">
            Gilmer De Jesús González Álvarez · RIF V-28591956-4
          </span>
        </div>

        <div className="flex items-center gap-5">
          <a href="/privacidad" className="font-body text-xs text-[#bbbbbb] hover:text-white underline underline-offset-2">
            Política de Privacidad
          </a>
          <a href="/terminos" className="font-body text-xs text-[#bbbbbb] hover:text-white underline underline-offset-2">
            Términos y Condiciones
          </a>
        </div>

        <span className="font-body text-xs text-[#999999]">© 2026 Cacique Software Development · Latinoamérica</span>
      </div>
    </footer>
  );
};
