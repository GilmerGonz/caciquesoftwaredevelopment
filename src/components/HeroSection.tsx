import React from 'react';
import { CTA_LABEL } from '../config';

const PANEL_ROWS = [
  { label: 'Ventas de hoy', value: 'Al día', tone: 'bg-[#0a0a0a] text-white' },
  { label: 'Clientes por atender', value: 'Ordenados', tone: 'bg-white text-[#0a0a0a]' },
  { label: 'Pagos pendientes', value: 'Controlados', tone: 'bg-white text-[#0a0a0a]' },
  { label: 'Tareas repetitivas', value: 'Automáticas', tone: 'bg-white text-[#0a0a0a]' },
];

const delay = (ms: number) => ({ '--reveal-delay': `${ms}ms` } as React.CSSProperties);

export const HeroSection: React.FC = () => {
  return (
    <section id="inicio" className="pt-28 md:pt-36 pb-16 md:pb-24 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto grid md:grid-cols-[1.15fr_0.85fr] gap-12 items-center">
        <div>
          <span className="badge mb-6 hero-in" style={delay(0)}>
            Software para dueños de negocio
          </span>
          <h1
            className="font-headline font-black text-[clamp(46px,8vw,92px)] leading-[0.95] tracking-tight m-0 mb-6 hero-in"
            style={delay(100)}
          >
            Menos estrés,
            <br />
            más orden en tu negocio
          </h1>
          <p
            className="font-body text-lg md:text-xl font-light text-[#333333] leading-relaxed max-w-xl mb-8 hero-in"
            style={delay(200)}
          >
            Cambiamos el caos de WhatsApp, Excel y papeles por un software simple, hecho a tu medida.
          </p>

          <div
            className="flex flex-col sm:flex-row sm:items-center gap-4 mb-8 hero-in"
            style={delay(300)}
          >
            <a href="#diagnostico" className="btn-primary">
              {CTA_LABEL}
            </a>
            <span className="font-body text-sm text-[#555555]">Gratis · 30 minutos · Sin compromiso</span>
          </div>

          <ul
            className="flex flex-wrap gap-x-6 gap-y-2 list-none p-0 m-0 font-body text-sm font-normal text-[#0a0a0a] hero-in"
            style={delay(400)}
          >
            <li>✓ Prototipo funcional en 3 días</li>
            <li>✓ Código 100% tuyo</li>
            <li>✓ 30 días de garantía</li>
          </ul>
        </div>

        <div className="hero-in" style={delay(250)} aria-hidden="true">
          <div className="card !p-6 md:!p-8">
            <p className="font-body text-[11px] font-semibold uppercase tracking-[0.2em] text-[#555555] m-0 mb-1">
              Así se siente tener control
            </p>
            <p className="font-headline font-black text-3xl m-0 mb-5">Panel de tu negocio</p>
            <div className="space-y-3">
              {PANEL_ROWS.map((row) => (
                <div
                  key={row.label}
                  className={`flex items-center justify-between border border-[#0a0a0a] px-4 py-3 ${row.tone}`}
                >
                  <span className="font-body text-sm font-normal">{row.label}</span>
                  <span className="font-headline font-bold text-lg">{row.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
