import React from 'react';
import { ShieldCheck, ExternalLink } from 'lucide-react';
import { useSEO } from '../utils/seo';

export default function PrivacyPage() {
  useSEO({
    title: 'Política de Privacidade e Cookies (LGPD) | Quest Bagual',
    description:
      'Política de Privacidade do portal Quest Bagual em conformidade com a LGPD: uso de localStorage para checklists e cláusula oficial dos cookies DART do Google AdSense.',
    canonicalPath: '/politica-de-privacidade/',
    isArticle: false,
  });

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <header className="border-b border-surface-subtle pb-6">
        <span className="inline-block text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-accent-500/15 text-accent-500 border border-accent-500/30 mb-3">
          Conformidade LGPD &amp; Google AdSense
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-ink-primary">
          Política de Privacidade
        </h1>
        <p className="text-ink-muted mt-2 text-sm">
          Última atualização: Novembro de 2026 • Responsável: Diogenes Gerassi (Passo Fundo – RS)
        </p>
      </header>

      <section className="bg-surface border border-surface-subtle rounded-xl p-6 space-y-4 leading-relaxed text-ink-body text-sm sm:text-base">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-accent-500 shrink-0" />
          <h2 className="text-xl font-bold text-ink-primary">
            1. Compromisso com a Privacidade e a LGPD
          </h2>
        </div>
        <p>
          O portal <strong className="text-ink-primary">Quest Bagual</strong> (<code className="text-brand-500">https://www.questbagual.site/</code>) respeita integralmente a sua privacidade e opera em conformidade com a <strong className="text-ink-primary">Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018 — LGPD)</strong>. Nosso site é uma aplicação 100% <em>Client-Side</em> de consulta editorial: não exigimos cadastro, não criamos contas de usuário e não coletamos dados pessoais sensíveis em banco de dados próprio.
        </p>
      </section>

      <section className="bg-surface border border-surface-subtle rounded-xl p-6 space-y-4 leading-relaxed text-ink-body text-sm sm:text-base">
        <h2 className="text-xl font-bold text-ink-primary">
          2. Uso Exclusivo de <code className="text-brand-500">localStorage</code> no Navegador
        </h2>
        <p>
          Para oferecer o recurso de <strong className="text-ink-primary">Checklists Rápidos de Segundo Monitor</strong> e registrar sua ciência sobre o aviso de cookies, utilizamos exclusivamente o armazenamento local do seu próprio navegador (<code className="text-ink-primary">window.localStorage</code>) por meio das chaves <code className="text-ink-primary">questbagual_checklists</code> e <code className="text-ink-primary">questbagual_lgpd_consent</code>.
        </p>
        <p>
          Esses dados permanecem gravados apenas no seu dispositivo, nunca são transmitidos para servidores externos do Quest Bagual e podem ser limpos a qualquer momento clicando no botão &ldquo;Limpar&rdquo; dentro de cada checklist ou limpando os dados de navegação do seu browser.
        </p>
      </section>

      <section className="bg-surface border border-surface-subtle rounded-xl p-6 space-y-4 leading-relaxed text-ink-body text-sm sm:text-base">
        <h2 className="text-xl font-bold text-ink-primary">
          3. Publicidade e Cookies DART do Google AdSense
        </h2>
        <p>
          Para manter este portal gratuito e atualizado, exibimos anúncios fornecidos pelo <strong className="text-ink-primary">Google AdSense</strong> (<code className="text-ink-primary">ca-pub-9108511478177332</code>) nas páginas editoriais de guias. Em cumprimento às políticas oficiais do Google, informamos que:
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            Terceiros, incluindo o Google, usam cookies para veicular anúncios com base em visitas anteriores do usuário ao nosso website ou a outros websites na internet.
          </li>
          <li>
            Com o uso de <strong className="text-ink-primary">cookies de publicidade (incluindo o cookie DART)</strong>, o Google e seus parceiros podem veicular anúncios para os usuários com base nas visitas feitas aos nossos sites e/ou a outros sites na internet.
          </li>
          <li>
            Os usuários podem desativar a publicidade personalizada a qualquer momento acessando a central oficial do Google em{' '}
            <a
              href="https://myadcenter.google.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-brand-500 hover:underline font-semibold"
            >
              Minha Central de Anúncios (https://myadcenter.google.com/) <ExternalLink className="w-3.5 h-3.5" />
            </a>.
          </li>
        </ul>
      </section>

      <section className="bg-surface border border-surface-subtle rounded-xl p-6 space-y-3 leading-relaxed text-ink-body text-sm sm:text-base">
        <h2 className="text-xl font-bold text-ink-primary">
          4. Direitos do Titular e Contato do Controlador
        </h2>
        <p>
          Em caso de dúvidas sobre esta Política de Privacidade ou solicitações referentes à LGPD, entre em contato diretamente com o responsável pelo portal, <strong className="text-ink-primary">Diogenes Gerassi</strong> (Passo Fundo – RS), pelo e-mail <a href="mailto:contato@questbagual.site" className="text-brand-500 hover:underline">contato@questbagual.site</a>.
        </p>
      </section>
    </main>
  );
}
