import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, UserCheck, ExternalLink, Shield } from 'lucide-react';
import { useSEO } from '../utils/seo';

export default function AboutPage() {
  useSEO({
    title: 'Sobre o Quest Bagual — Guia Independente de ROB RUN',
    description:
      'Conheça o portal Quest Bagual, guia prático de ROB RUN criado por Diogenes Gerassi (Passo Fundo – RS) em parceria com o ecossistema DDG Project.',
    canonicalPath: '/sobre/',
    isArticle: false,
  });

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <header className="border-b border-surface-subtle pb-6">
        <span className="inline-block text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-brand-500/15 text-brand-500 border border-brand-500/30 mb-3">
          Institucional &amp; E-E-A-T
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-ink-primary">
          Sobre o Portal Quest Bagual
        </h1>
        <p className="text-ink-muted mt-2 text-base">
          Documentação tática em português para consulta rápida de segundo monitor em ROB RUN.
        </p>
      </header>

      <section className="bg-surface border border-surface-subtle rounded-xl p-6 space-y-4 leading-relaxed text-ink-body">
        <div className="flex items-center gap-2.5">
          <Compass className="w-6 h-6 text-brand-500 shrink-0" />
          <h2 className="text-xl font-bold text-ink-primary">Nossa Missão Editorial</h2>
        </div>
        <p>
          O <strong className="text-ink-primary">Quest Bagual</strong> (<code className="text-brand-500">https://www.questbagual.site/</code>) nasceu de uma necessidade real de jogadores de jogos de extração e gerenciamento de esconderijo: encontrar informações diretas, legíveis e sem poluição visual enquanto a partida está rolando no monitor principal.
        </p>
        <p>
          Em vez de vídeos longos de 20 minutos para descobrir qual ferramenta abre determinada carga ou quais itens devem ser guardados na <em>Collection Table</em>, estruturamos cada pasta do site com <strong className="text-ink-primary">Resumo em 30 Segundos</strong>, tabelas de referência imediata e checklists salvos localmente no navegador do jogador.
        </p>
      </section>

      <section className="bg-surface border border-surface-subtle rounded-xl p-6 space-y-4 leading-relaxed text-ink-body">
        <div className="flex items-center gap-2.5">
          <UserCheck className="w-6 h-6 text-accent-500 shrink-0" />
          <h2 className="text-xl font-bold text-ink-primary">Autoria e Responsabilidade Técnica</h2>
        </div>
        <p>
          Este portal é desenvolvido, mantido e revisado editorialmente por <strong className="text-ink-primary">Diogenes Gerassi</strong>, a partir de <strong className="text-ink-primary">Passo Fundo – RS, Brasil</strong>. Todos os guias, tabelas de rotas e listas de verificação são testados diretamente na prática do jogo e atualizados conforme mudanças de balanceamento das temporadas.
        </p>
        <p>
          O <strong className="text-ink-primary">Quest Bagual</strong> integra a rede de projetos web utilitários e independentes em parceria com o{' '}
          <a
            href="https://ddgproject.site/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-brand-500 hover:underline font-semibold"
          >
            DDG Project (https://ddgproject.site/) <ExternalLink className="w-3.5 h-3.5" />
          </a>, seguindo rigorosos padrões de desempenho, acessibilidade, transparência e conformidade com a Lei Geral de Proteção de Dados (LGPD).
        </p>
      </section>

      <section className="bg-surface border border-brand-500/40 rounded-xl p-6 space-y-3 leading-relaxed text-ink-body">
        <div className="flex items-center gap-2.5">
          <Shield className="w-6 h-6 text-brand-500 shrink-0" />
          <h2 className="text-xl font-bold text-ink-primary">Aviso de Independência (Não Afiliação)</h2>
        </div>
        <p className="text-sm">
          O <strong className="text-ink-primary">Quest Bagual</strong> é um portal editorial independente feito por fãs e jogadores, com finalidade exclusivamente informativa e educacional. <strong className="text-ink-primary">Não possuímos qualquer vínculo oficial, patrocínio ou afiliação com a desenvolvedora Kefir</strong> ou seus representantes comerciais. Todas as marcas e nomes citados pertencem aos seus respectivos proprietários.
        </p>
        <div className="pt-2">
          <Link
            to="/contato/"
            className="inline-block px-4 py-2 rounded-md bg-brand-500 hover:bg-brand-600 text-canvas font-semibold text-sm transition-colors"
          >
            Fale Conosco ou Envie uma Sugestão
          </Link>
        </div>
      </section>
    </main>
  );
}
