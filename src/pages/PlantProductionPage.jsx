import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Sprout, ListOrdered, HelpCircle, Droplets } from 'lucide-react';
import { useSEO } from '../utils/seo';
import GuideLayout from '../components/GuideLayout';
import QuickChecklist from '../components/QuickChecklist';

const PLANT_CHECKLIST = [
  { id: 'pla_vasos', label: 'Canteiros / Vasos Modulares no Hideout', note: 'Comece com pelo menos 4 vasos p/ ciclo contínuo' },
  { id: 'pla_lampada', label: 'Lâmpada UV de Cultivo (Grow Light)', note: 'Reduz o tempo de crescimento em até 25%' },
  { id: 'pla_substrato', label: 'Saco de Substrato Orgânico / Terra Tratada', note: 'Base obrigatória para iniciar cada novo plantio' },
  { id: 'pla_sementes', label: 'Estoque de Sementes (Básicas ou Híbridas)', note: 'Sementes híbridas saem em cargas abertas com USB Tool' },
  { id: 'pla_agua', label: 'Galões de Água Filtrada Cheios', note: 'Sem água o ciclo trava na metade da maturação' },
  { id: 'pla_fertilizante', label: 'Fertilizante Acelerador (Booster)', note: 'Aumenta o rendimento de pacotes na hora da colheita' },
  { id: 'pla_embalagem', label: 'Seladora / Sacos a Vácuo Prontos', note: 'Necessário p/ embalar a colheita antes de entregar ao Smuggler' },
  { id: 'pla_colheita', label: 'Colheita Realizada Antes da Federal Raid', note: 'Nunca deixe plantas maduras sem colher no fim da semana' },
];

const PLANT_FAQS = [
  {
    q: 'As plantas morrem se eu demorar para entrar no jogo e colher?',
    a: 'As plantas que já atingiram 100% da maturação ficam aguardando colheita por uma janela segura na estufa, mas o problema de demorar é perder horas preciosas de um novo ciclo e correr o risco de a Federal Raid semanal acontecer com sua produção ainda nos vasos. Sempre que entrar no jogo, colha e replante antes de puxar a primeira partida.',
  },
  {
    q: 'Onde consigo sementes melhores para aumentar o lucro da estufa?',
    a: 'Sementes comuns podem ser compradas no nível inicial do Smuggler ou achadas em depósitos agrícolas. Já as Sementes Híbridas e de Alta Pureza são encontradas dentro de Cargas Eletrônicas abertas com USB Hacking Tool e como recompensa ao entregar Caixas de Contrabando.',
  },
  {
    q: 'Vale a pena usar fertilizante em sementes básicas de nível 1?',
    a: 'Não! Guarde seus sacos de Fertilizante Acelerador exclusivamente para Sementes Híbridas (Tier 2 e Tier 3). Em sementes básicas o ganho extra em dinheiro é pequeno demais para compensar o custo do fertilizante.',
  },
  {
    q: 'É melhor começar pela Produção de Plantas ou pela Produção de Cristais no Hideout?',
    a: 'Comece sempre pela Produção de Plantas. O custo de montagem da estufa é muito menor, os insumos (água e substrato) são fáceis de achar em qualquer incursão rápida e o risco em caso de ataque à base é baixo. Quando você já tiver fluxo de caixa constante, expanda para os Cristais.',
  },
];

export default function PlantProductionPage() {
  useSEO({
    title: 'Produção de Plantas em ROB RUN: Estufa no Hideout e Lucro Passivo | Quest Bagual',
    description:
      'Como montar a Produção de Plantas no Hideout em ROB RUN: estrutura da estufa, sementes, água, fertilizantes, ciclo de crescimento, colheita e venda segura.',
    canonicalPath: '/producao-de-plantas/',
    faqs: PLANT_FAQS,
    isArticle: true,
  });

  return (
    <GuideLayout
      currentPath="/producao-de-plantas/"
      badge="Guia de Hideout • Renda Passiva Estável"
      title="Produção de Plantas: Estrutura no Hideout, Sementes, Ciclo e Venda"
      subtitle="Monte sua estufa subterrânea no esconderijo para gerar dinheiro constante enquanto você faz incursões ou descansa entre partidas."
    >
      {/* 1. Resumo em 30 Segundos */}
      <section className="bg-surface border-l-4 border-brand-500 rounded-r-xl p-5 space-y-3">
        <div className="flex items-center gap-2 text-brand-500 font-bold text-sm uppercase tracking-wider">
          <Clock className="w-4 h-4" /> Resumo em 30 Segundos (Segundo Monitor)
        </div>
        <p className="text-ink-body text-sm sm:text-base leading-relaxed">
          A <strong className="text-ink-primary">Produção de Plantas</strong> é a fonte de renda passiva mais segura e confiável de ROB RUN. Você instala vasos modulares e lâmpadas UV no seu <strong className="text-ink-primary">Hideout</strong>, abastece com substrato, sementes e água filtrada, e deixa o ciclo rodar enquanto sai para jogar. Quando a planta amadurece, basta colher, embalar a vácuo na bancada auxiliar e despachar os pacotes pelo <strong className="text-brand-500">Smuggler</strong> por <strong className="text-accent-500">dinheiro limpo e garantido</strong>.
        </p>
      </section>

      {/* 2. Estrutura no Hideout e Tipos de Sementes */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5">
          <Sprout className="w-6 h-6 text-accent-500 shrink-0" />
          <h2 className="text-xl sm:text-2xl font-bold text-ink-primary">
            Estrutura da Estufa, Sementes e Insumos Necessários
          </h2>
        </div>
        <p>
          Para que sua estufa funcione sem gargalos, você precisa equilibrar três pilares dentro do esconderijo: <strong className="text-ink-primary">Iluminação/Ventilação</strong> (que define a velocidade do ciclo), <strong className="text-ink-primary">Hidratação</strong> (reservatório de água sempre abastecido) e <strong className="text-brand-500">Qualidade da Semente</strong>. Veja na tabela como evolui o retorno de cada variedade cultivada:
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-surface text-ink-primary border-b border-surface-subtle">
                <th className="p-3 font-bold">Variedade / Semente</th>
                <th className="p-3 font-bold">Insumos por Vaso</th>
                <th className="p-3 font-bold">Tempo de Crescimento</th>
                <th className="p-3 font-bold">Rendimento &amp; Destino Recomendado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-subtle bg-surface/40">
              <tr>
                <td className="p-3 font-semibold text-ink-primary">Broto Urbano (Tier 1)</td>
                <td className="p-3">1x Substrato Comum + 1x Água Filtrada.</td>
                <td className="p-3">Curto (~45 min reais / 2 incursões).</td>
                <td className="p-3">Lucro básico estável; ideal para pagar munição e ferramentas iniciais.</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-brand-500">Híbrida Noturna (Tier 2)</td>
                <td className="p-3">1x Substrato Rico + 2x Água + Lâmpada UV ativa.</td>
                <td className="p-3">Médio (~90 min com iluminação UV).</td>
                <td className="p-3">Excelente retorno em Clean Cash quando embalada em lotes de 4 pacotes.</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-accent-500">Cepa Imperial / Sintética (Tier 3)</td>
                <td className="p-3">1x Substrato Tratado + 2x Água + 1x Fertilizante Booster.</td>
                <td className="p-3">Longo (~3 horas; ideal deixar rodando ao sair).</td>
                <td className="p-3">Pagamento premium no Smuggler + bônus de reputação semanal.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 3. Passo a Passo Simples */}
      <section className="bg-surface border border-surface-subtle rounded-xl p-6 space-y-4">
        <div className="flex items-center gap-2.5">
          <ListOrdered className="w-6 h-6 text-brand-500 shrink-0" />
          <h2 className="text-xl sm:text-2xl font-bold text-ink-primary">
            Passo a Passo Simples: Do Plantio à Venda da Colheita
          </h2>
        </div>

        <ol className="space-y-4 text-sm sm:text-base">
          <li className="bg-canvas p-4 rounded-lg border border-surface-subtle">
            <strong className="text-brand-500 block">Passo 1: Prepare todos os vasos de uma só vez (Plantio em Lote)</strong>
            Evite plantar um vaso agora e outro meia hora depois. Coloque o substrato e as sementes em todos os canteiros simultaneamente para que a colheita inteira fique pronta no mesmo horário.
          </li>
          <li className="bg-canvas p-4 rounded-lg border border-surface-subtle">
            <strong className="text-brand-500 block">Passo 2: Complete o nível de água antes de iniciar uma incursão</strong>
            Se o reservatório de água secar no meio da partida, o cronômetro de crescimento das plantas congela até você voltar. Sempre mantenha pelo menos dois galões extras guardados no depósito do esconderijo.
          </li>
          <li className="bg-canvas p-4 rounded-lg border border-surface-subtle">
            <strong className="text-brand-500 block">Passo 3: Colha e passe pela Seladora a Vácuo (Packaging)</strong>
            Vender folhas ou flores recém-colhidas sem embalar reduz drasticamente o valor pago. Passe toda a colheita pela mesa de embalagem para gerar <strong className="text-ink-primary">Fardos Selados</strong> compactos.
          </li>
          <li className="bg-canvas p-4 rounded-lg border border-surface-subtle">
            <strong className="text-brand-500 block">Passo 4: Entregue via Contratos do Smuggler ou financie sua bancada de Cristais</strong>
            Despache os fardos selados diretamente na janela comercial do Smuggler para receber dinheiro seguro. Com o lucro acumulado da estufa, compre os equipamentos pesados exigidos pela{' '}
            <Link to="/producao-de-cristais/" className="text-brand-500 hover:underline">
              Produção de Cristais
            </Link>.
          </li>
        </ol>
      </section>

      {/* 4. QuickChecklist */}
      <QuickChecklist
        storageId="producao_plantas"
        title="Checklist da Estufa: O que Ter no Hideout para Não Parar o Ciclo"
        subtitle="Marque os insumos e etapas que já estão abastecidos na sua base hoje:"
        items={PLANT_CHECKLIST}
      />

      {/* Dica de Sinergia */}
      <section className="bg-surface border border-accent-500/30 rounded-xl p-5 flex items-start gap-3">
        <Droplets className="w-6 h-6 text-accent-500 shrink-0 mt-0.5" />
        <div className="text-sm text-ink-body space-y-1">
          <h3 className="font-bold text-ink-primary">
            Rotina de 2 Minutos entre Partidas (Eficiência Máxima)
          </h3>
          <p className="leading-relaxed">
            Criou o hábito de voltar de uma incursão de{' '}
            <Link to="/abrir-cargas/" className="text-brand-500 hover:underline font-medium">
              Abrir Cargas
            </Link>? Siga sempre a mesma ordem no esconderijo: 1) Encaixe peças raras na{' '}
            <Link to="/caixas-de-colecao/" className="text-brand-500 hover:underline font-medium">
              Collection Table
            </Link>; 2) Colha e replante sua estufa de plantas; 3) Reabasteça munição e saia novamente. Essa rotina sozinha garante que você nunca fique sem dinheiro mesmo em dias de PvP difícil.
          </p>
        </div>
      </section>

      {/* 5. Dúvidas Rápidas em <details open> */}
      <section className="bg-surface border border-surface-subtle rounded-xl p-6 space-y-4">
        <div className="flex items-center gap-2.5">
          <HelpCircle className="w-6 h-6 text-brand-500 shrink-0" />
          <h2 className="text-xl sm:text-2xl font-bold text-ink-primary">
            Dúvidas Rápidas sobre Produção de Plantas
          </h2>
        </div>

        <div className="space-y-3">
          {PLANT_FAQS.map((faq, idx) => (
            <details key={idx} open className="bg-canvas border border-surface-subtle rounded-lg p-4">
              <summary className="font-bold text-ink-primary cursor-pointer list-none flex items-center justify-between gap-2">
                <span>{faq.q}</span>
                <span className="text-xs text-brand-500 font-semibold shrink-0">Plantas #{idx + 1}</span>
              </summary>
              <p className="text-sm text-ink-body mt-2.5 pt-2.5 border-t border-surface-subtle leading-relaxed">
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </section>
    </GuideLayout>
  );
}
