import React from 'react';
import { FileText } from 'lucide-react';
import { useSEO } from '../utils/seo';

export default function TermsPage() {
  useSEO({
    title: 'Termos de Uso | Quest Bagual — Guia Prático de ROB RUN',
    description:
      'Termos e Condições de Uso do portal Quest Bagual: natureza informativa dos guias de ROB RUN, direitos autorais e Foro da Comarca de Passo Fundo – RS.',
    canonicalPath: '/termos-de-uso/',
    isArticle: false,
  });

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <header className="border-b border-surface-subtle pb-6">
        <span className="inline-block text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-brand-500/15 text-brand-500 border border-brand-500/30 mb-3">
          Condições Legais
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-ink-primary">
          Termos de Uso
        </h1>
        <p className="text-ink-muted mt-2 text-sm">
          Vigência: 2026 • Portal Quest Bagual (https://www.questbagual.site/)
        </p>
      </header>

      <section className="bg-surface border border-surface-subtle rounded-xl p-6 space-y-4 leading-relaxed text-ink-body text-sm sm:text-base">
        <div className="flex items-center gap-2">
          <FileText className="w-5 h-5 text-brand-500 shrink-0" />
          <h2 className="text-xl font-bold text-ink-primary">
            1. Natureza Informativa do Conteúdo
          </h2>
        </div>
        <p>
          Ao acessar e utilizar o portal <strong className="text-ink-primary">Quest Bagual</strong>, você concorda com estes Termos de Uso. Todo o conteúdo disponibilizado neste site — incluindo guias táticos, tabelas comparativas, checklists interativos e respostas a dúvidas sobre o jogo <strong className="text-ink-primary">ROB RUN</strong> — possui caráter estritamente informativo, educacional e de entretenimento.
        </p>
        <p>
          Como o jogo recebe atualizações periódicas de balanceamento, eventos sazonais e ajustes de economia pela desenvolvedora oficial, valores de itens, tempos de abertura de cargas e mecânicas da <em>Federal Raid</em> podem sofrer alterações sem aviso prévio.
        </p>
      </section>

      <section className="bg-surface border border-surface-subtle rounded-xl p-6 space-y-4 leading-relaxed text-ink-body text-sm sm:text-base">
        <h2 className="text-xl font-bold text-ink-primary">
          2. Propriedade Intelectual e Isenção de Afiliação
        </h2>
        <p>
          Os textos originais, a organização visual para segundo monitor e o código-fonte desta aplicação pertencem ao projeto editorial <strong className="text-ink-primary">Quest Bagual</strong>, sob autoria de <strong className="text-ink-primary">Diogenes Gerassi</strong>. O site é uma publicação independente de fãs e não possui afiliação com a desenvolvedora Kefir.
        </p>
      </section>

      <section className="bg-surface border border-surface-subtle rounded-xl p-6 space-y-4 leading-relaxed text-ink-body text-sm sm:text-base">
        <h2 className="text-xl font-bold text-ink-primary">
          3. Uso Adequado e Limitação de Responsabilidade
        </h2>
        <p>
          O usuário compromete-se a utilizar o site de forma lícita, sendo vedada a cópia automatizada integral dos textos para republicação comercial sem autorização prévia. O portal é fornecido &ldquo;no estado em que se encontra&rdquo;, sem garantias quanto a resultados específicos dentro de partidas multiplayer.
        </p>
      </section>

      <section className="bg-surface border border-surface-subtle rounded-xl p-6 space-y-3 leading-relaxed text-ink-body text-sm sm:text-base">
        <h2 className="text-xl font-bold text-ink-primary">
          4. Legislação Aplicável e Foro
        </h2>
        <p>
          Estes Termos de Uso são regidos pelas leis da República Federativa do Brasil. Fica eleito o <strong className="text-ink-primary">Foro da Comarca de Passo Fundo – RS</strong> para dirimir quaisquer controvérsias oriundas da utilização deste portal, com renúncia expressa a qualquer outro, por mais privilegiado que seja.
        </p>
      </section>
    </main>
  );
}
