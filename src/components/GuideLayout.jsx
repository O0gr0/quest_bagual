import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import AdPlaceholder from './Banners/AdPlaceholder';
import { GUIDE_LINKS } from './Header';

export default function GuideLayout({ currentPath, badge, title, subtitle, children }) {
  const otherGuides = GUIDE_LINKS.filter((g) => g.to !== currentPath);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-6 pb-6 border-b border-surface-subtle">
        <span className="inline-block text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-brand-500/15 text-brand-500 border border-brand-500/30 mb-3">
          {badge}
        </span>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-ink-primary tracking-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="text-base sm:text-lg text-ink-muted mt-2 max-w-3xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <article className="lg:col-span-8 space-y-8 leading-relaxed text-ink-body">
          {children}

          <section aria-label="Links cruzados para outros guias" className="bg-surface border border-surface-subtle rounded-xl p-6 mt-10">
            <h2 className="text-lg font-bold text-ink-primary mb-1">
              Continue Consultando no Segundo Monitor
            </h2>
            <p className="text-xs text-ink-muted mb-4">
              Alterne rapidamente entre as outras pastas táticas de ROB RUN sem perder seu progresso nos checklists:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {otherGuides.map((guide) => {
                const Icon = guide.icon;
                return (
                  <Link
                    key={guide.to}
                    to={guide.to}
                    className="group p-3.5 rounded-lg bg-canvas border border-surface-subtle hover:border-brand-500 transition-colors flex items-start justify-between gap-3"
                  >
                    <div className="flex items-start gap-2.5">
                      <Icon className="w-5 h-5 text-brand-500 shrink-0 mt-0.5" />
                      <div>
                        <span className="text-sm font-semibold text-ink-primary group-hover:text-brand-500 transition-colors block">
                          {guide.label}
                        </span>
                        <span className="text-xs text-ink-muted block mt-0.5">
                          {guide.desc}
                        </span>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-ink-muted group-hover:text-brand-500 shrink-0 mt-1" />
                  </Link>
                );
              })}
            </div>
          </section>
        </article>

        <div className="lg:col-span-4 lg:sticky lg:top-20 space-y-6">
          <AdPlaceholder tipo="sidebar" />
          <div className="bg-surface border border-surface-subtle rounded-xl p-4 text-xs text-ink-muted space-y-2">
            <p className="font-bold text-ink-primary uppercase tracking-wider text-[11px]">
              Dica Rápida de Segundo Monitor
            </p>
            <p>
              Mantenha esta aba aberta ao lado do jogo. Todas as caixas que você marcar no checklist acima ficam gravadas automaticamente no seu navegador (<code className="text-ink-primary">localStorage</code>) mesmo se fechar a página.
            </p>
          </div>
        </div>
      </div>

      <AdPlaceholder tipo="footer" />
    </div>
  );
}
