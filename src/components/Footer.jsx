import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { GUIDE_LINKS } from './Header';

export default function Footer() {
  return (
    <footer className="bg-canvas-muted border-t border-surface-subtle mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-surface-subtle">
          <div>
            <p className="text-ink-primary font-bold text-base">Quest Bagual — Guia Prático de ROB RUN</p>
            <p className="text-xs text-ink-muted mt-2 leading-relaxed">
              Portal independente de consulta rápida pensado para segundo monitor. Tabelas diretas, checklists salvos no navegador e rotas de sobrevivência para a Federal Raid.
            </p>
          </div>

          <div>
            <p className="text-ink-primary font-semibold text-sm mb-3">Pastas de Guias Táticos</p>
            <ul className="space-y-1.5 text-xs text-ink-body">
              <li>
                <Link to="/" className="hover:text-brand-500 transition-colors">
                  Resumo do Jogo &amp; Guia Inicial
                </Link>
              </li>
              {GUIDE_LINKS.map((g) => (
                <li key={g.to}>
                  <Link to={g.to} className="hover:text-brand-500 transition-colors">
                    {g.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-ink-primary font-semibold text-sm mb-3">Institucional &amp; Transparência</p>
            <ul className="space-y-1.5 text-xs text-ink-body">
              <li>
                <Link to="/sobre/" className="hover:text-brand-500 transition-colors">
                  Sobre o Quest Bagual
                </Link>
              </li>
              <li>
                <Link to="/contato/" className="hover:text-brand-500 transition-colors">
                  Contato &amp; Sugestões
                </Link>
              </li>
              <li>
                <Link to="/termos-de-uso/" className="hover:text-brand-500 transition-colors">
                  Termos de Uso
                </Link>
              </li>
              <li>
                <Link to="/politica-de-privacidade/" className="hover:text-brand-500 transition-colors">
                  Política de Privacidade (LGPD)
                </Link>
              </li>
              <li className="pt-1">
                <a
                  href="https://ddgproject.site/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-ink-muted hover:text-brand-500 transition-colors"
                >
                  Parceiro: DDG Project <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ink-muted">
          <p>© 2026 Quest Bagual • Guias Independentes de Jogos</p>
          <p>
            Projeto editorial independente por Diogenes Gerassi (Passo Fundo – RS). Não afiliado à Kefir.
          </p>
        </div>
      </div>
    </footer>
  );
}
