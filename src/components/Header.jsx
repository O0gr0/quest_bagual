import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Compass, Menu, X, Package, ShieldAlert, Unlock, Sprout, Gem } from 'lucide-react';

export const GUIDE_LINKS = [
  {
    to: '/caixas-de-colecao/',
    label: 'Caixas de Coleção',
    shortLabel: 'Coleção',
    icon: Package,
    desc: 'Quais itens guardar na Collection Table e vender fechado ao Smuggler.',
  },
  {
    to: '/caixas-de-contrabando/',
    label: 'Caixas de Contrabando',
    shortLabel: 'Contrabando',
    icon: ShieldAlert,
    desc: 'Onde achar, rotas discretas anti-PvP e extração segura de recompensas.',
  },
  {
    to: '/abrir-cargas/',
    label: 'Abrir Cargas',
    shortLabel: 'Abrir Cargas',
    icon: Unlock,
    desc: 'Mini Drill, USB Hacking Tool e Breach Decoder: barulho, tempo e defesa.',
  },
  {
    to: '/producao-de-plantas/',
    label: 'Produção de Plantas',
    shortLabel: 'Plantas',
    icon: Sprout,
    desc: 'Estufa no Hideout, sementes, rega, ciclo de colheita e lucro constante.',
  },
  {
    to: '/producao-de-cristais/',
    label: 'Produção de Cristais',
    shortLabel: 'Cristais',
    icon: Gem,
    desc: 'Bancada química, precursores, refino de alto valor e defesa contra raids.',
  },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
      isActive
        ? 'bg-brand-500 text-canvas font-semibold'
        : 'text-ink-body hover:text-ink-primary hover:bg-surface-subtle'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-canvas/95 backdrop-blur border-b border-surface-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group" onClick={() => setOpen(false)}>
          <div className="w-9 h-9 rounded-lg bg-surface border border-brand-500/60 flex items-center justify-center text-brand-500 group-hover:bg-brand-500 group-hover:text-canvas transition-colors">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <span className="text-ink-primary font-bold tracking-tight text-base sm:text-lg block leading-none">
              QUEST BAGUAL
            </span>
            <span className="text-[11px] text-brand-500 font-medium tracking-wider uppercase block mt-0.5">
              Guia Tático • ROB RUN
            </span>
          </div>
        </Link>

        <nav aria-label="Menu principal" className="hidden lg:flex items-center gap-1">
          <NavLink to="/" end className={linkClass}>
            Início
          </NavLink>
          {GUIDE_LINKS.map((item) => (
            <NavLink key={item.to} to={item.to} className={linkClass}>
              {item.shortLabel}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label="Abrir menu de navegação"
          className="lg:hidden p-2 rounded-md text-ink-body hover:text-ink-primary hover:bg-surface-subtle"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <nav
          aria-label="Menu mobile"
          className="lg:hidden bg-canvas-muted border-b border-surface-subtle px-4 py-3 space-y-1"
        >
          <NavLink
            to="/"
            end
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              `block px-3 py-2 rounded-md text-sm font-medium ${
                isActive ? 'bg-brand-500 text-canvas font-semibold' : 'text-ink-body hover:bg-surface'
              }`
            }
          >
            Início (Hub ROB RUN)
          </NavLink>
          {GUIDE_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2 rounded-md text-sm font-medium ${
                  isActive ? 'bg-brand-500 text-canvas font-semibold' : 'text-ink-body hover:bg-surface'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
