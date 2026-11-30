import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Gem, ListOrdered, HelpCircle, ShieldCheck } from 'lucide-react';
import { useSEO } from '../utils/seo';
import GuideLayout from '../components/GuideLayout';
import QuickChecklist from '../components/QuickChecklist';

const CRYSTAL_CHECKLIST = [
  { id: 'cri_bancada', label: 'Bancada Química Reforçada (Lab Station)', note: 'Exige energia estável e exaustor instalado no Hideout' },
  { id: 'cri_precursor', label: 'Precursor Químico Puro / Solvente Base', note: 'Obtido em cargas blindadas ou Caixas de Contrabando' },
  { id: 'cri_catalisador', label: 'Catalisador Térmico Estabilizado', note: 'Evita falha na reação durante a etapa de aquecimento' },
  { id: 'cri_filtro', label: 'Filtro de Carvão / Exaustor Ativo', note: 'Reduz emissão de fumaça e risco de alerta de Raid na base' },
  { id: 'cri_energia', label: 'Combustível / Célula no Gerador do Hideout', note: 'Queda de luz durante a cristalização estraga a pureza' },
  { id: 'cri_porta', label: 'Porta Blindada e Tranca Nível 2 na Base', note: 'Protege o laboratório contra invasões oportunistas' },
  { id: 'cri_maleta', label: 'Estojo Hermético para Lotes Refinados', note: 'Para despachar os cristais sem perda de qualidade' },
  { id: 'cri_despacho', label: 'Venda Imediata ao Fechar o Lote', note: 'Nunca acumule mais de 2 lotes de cristais na véspera da Federal Raid' },
];

const CRYSTAL_FAQS = [
  {
    q: 'O que acontece se faltar energia no gerador do Hideout no meio da Produção de Cristais?',
    a: 'Ao contrário das plantas, que apenas pausam o crescimento quando falta água, a síntese de cristais sofre perda de pureza se a temperatura da bancada cair por falta de energia. Sempre abasteça o gerador do esconderijo com combustível suficiente para cobrir todo o ciclo de refino antes de iniciar a reação.',
  },
  {
    q: 'A Produção de Cristais aumenta o risco de o meu esconderijo sofrer invasões (Raids)?',
    a: 'Sim. Operar a bancada química sem Filtro de Carvão ou com ventilação improvisada eleva o índice de atenção (Heat/Notoriedade) da sua base. Para minimizar o risco de invasões, mantenha o sistema de exaustão atualizado, reforce as portas de acesso do Hideout e despache os lotes assim que a cristalização terminar.',
  },
  {
    q: 'Onde encontrar os precursores químicos mais raros para Cristais de alta pureza?',
    a: 'Os reagentes e catalisadores de grau superior aparecem principalmente ao abrir cargas trancadas com Breach Decoder em setores industriais e como recompensa direta ao extrair Caixas de Contrabando Âmbar ou Selo Vermelho.',
  },
  {
    q: 'Devo desmontar minha estufa de plantas quando liberar a bancada de cristais?',
    a: 'De forma alguma! Os jogadores mais ricos de ROB RUN mantêm as duas linhas operando juntas: a Produção de Plantas paga todas as despesas diárias de munição, combustível e ferramentas com risco quase zero, enquanto a Produção de Cristais funciona como multiplicador de fortuna para grandes melhorias.',
  },
];

export default function CrystalProductionPage() {
  useSEO({
    title: 'Produção de Cristais em ROB RUN: Bancada, Refino e Defesa de Raid | Quest Bagual',
    description:
      'Guia completo da Produção de Cristais em ROB RUN: bancada química, precursores, etapas de preparo e refino, defesa contra raids e comparação com Plantas.',
    canonicalPath: '/producao-de-cristais/',
    faqs: CRYSTAL_FAQS,
    isArticle: true,
  });

  return (
    <GuideLayout
      currentPath="/producao-de-cristais/"
      badge="Guia de Hideout Avançado • Lucro Máximo"
      title="Produção de Cristais: Bancada, Refino, Defesa contra Raids e Comparativo"
      subtitle="Aprenda a operar o laboratório do Hideout com pureza máxima, proteger sua produção contra invasões e comparar o retorno real entre Cristais e Plantas."
    >
      {/* 1. Resumo em 30 Segundos */}
      <section className="bg-surface border-l-4 border-brand-500 rounded-r-xl p-5 space-y-3">
        <div className="flex items-center gap-2 text-brand-500 font-bold text-sm uppercase tracking-wider">
          <Clock className="w-4 h-4" /> Resumo em 30 Segundos (Segundo Monitor)
        </div>
        <p className="text-ink-body text-sm sm:text-base leading-relaxed">
          A <strong className="text-ink-primary">Produção de Cristais</strong> é a atividade industrial mais lucrativa do esconderijo em ROB RUN. Ela exige uma <strong className="text-ink-primary">Bancada Química (Lab Station)</strong>, energia ininterrupta no gerador e reagentes raros trazidos de incursões. O processo passa por <strong className="text-brand-500">três etapas críticas</strong> (Mistura Base, Aquecimento Controlado e Cristalização/Refino). Como o laboratório gera calor e atenção (<em className="text-ink-primary">Heat</em>), instale filtros de exaustão, tranque sua base contra <em>raids</em> e venda cada lote fechado imediatamente ao <strong className="text-accent-500">Smuggler</strong>.
        </p>
      </section>

      {/* 2. Bancada, Materiais e Comparativo Direto com Plantas */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5">
          <Gem className="w-6 h-6 text-brand-500 shrink-0" />
          <h2 className="text-xl sm:text-2xl font-bold text-ink-primary">
            Comparação Direta: Produção de Cristais vs. Produção de Plantas
          </h2>
        </div>
        <p>
          Muitos jogadores ficam em dúvida sobre onde investir suas primeiras economias limpas do ciclo semanal. Embora a{' '}
          <Link to="/producao-de-plantas/" className="text-brand-500 hover:underline font-medium">
            Produção de Plantas
          </Link>{' '}
          seja imbatível para quem está começando, a bancada de cristais entrega uma densidade de lucro por slot que nenhuma outra atividade do Hideout consegue igualar. Veja a comparação lado a lado:
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-surface text-ink-primary border-b border-surface-subtle">
                <th className="p-3 font-bold">Critério Tático</th>
                <th className="p-3 font-bold text-accent-500">Produção de Plantas (Estufa)</th>
                <th className="p-3 font-bold text-brand-500">Produção de Cristais (Laboratório)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-subtle bg-surface/40">
              <tr>
                <td className="p-3 font-semibold text-ink-primary">Custo Inicial de Montagem</td>
                <td className="p-3">Baixo (vasos, substrato e lâmpada simples).</td>
                <td className="p-3">Alto (bancada química, gerador e exaustor com filtro).</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-ink-primary">Dificuldade dos Insumos</td>
                <td className="p-3">Fácil (água e sementes achadas em rotas tranquilas).</td>
                <td className="p-3">Exigente (precursores saem em{' '}
                  <Link to="/abrir-cargas/" className="text-brand-500 hover:underline">Cargas</Link> e{' '}
                  <Link to="/caixas-de-contrabando/" className="text-brand-500 hover:underline">Contrabando</Link>).
                </td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-ink-primary">Tolerância a Falhas</td>
                <td className="p-3">Alta (se faltar água, o ciclo apenas pausa).</td>
                <td className="p-3">Rígida (queda de energia reduz a pureza do lote).</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-ink-primary">Atenção / Risco de Raid</td>
                <td className="p-3">Mínimo (operação silenciosa e discreta).</td>
                <td className="p-3">Moderado a Alto (exige filtro de carvão e portas reforçadas).</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-ink-primary">Lucro Líquido por Lote</td>
                <td className="p-3">Moderado e constante (excelente fluxo diário).</td>
                <td className="p-3">Extremamente Alto (multiplica o patrimônio antes da Federal Raid).</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 3. Passo a Passo Simples: Preparo, Refino e Defesa */}
      <section className="bg-surface border border-surface-subtle rounded-xl p-6 space-y-4">
        <div className="flex items-center gap-2.5">
          <ListOrdered className="w-6 h-6 text-accent-500 shrink-0" />
          <h2 className="text-xl sm:text-2xl font-bold text-ink-primary">
            Passo a Passo Simples: Preparo, Refino e Proteção da Base
          </h2>
        </div>

        <ol className="space-y-4 text-sm sm:text-base">
          <li className="bg-canvas p-4 rounded-lg border border-surface-subtle">
            <strong className="text-brand-500 block">Passo 1: Verifique o Combustível do Gerador e o Filtro de Exaustão</strong>
            Nunca inicie uma síntese com menos de 50% de reserva no gerador do Hideout. Confirme também que o filtro de carvão da chaminé está ativo para não disparar o indicador de calor (<em>Heat</em>) da sua vizinhança.
          </li>
          <li className="bg-canvas p-4 rounded-lg border border-surface-subtle">
            <strong className="text-brand-500 block">Passo 2: Etapa 1 — Mistura de Precursores e Solvente Base</strong>
            Adicione o solvente químico e o precursor puro na cuba da bancada. Respeite a proporção indicada na receita do seu nível atual para garantir estabilidade térmica na fase seguinte.
          </li>
          <li className="bg-canvas p-4 rounded-lg border border-surface-subtle">
            <strong className="text-brand-500 block">Passo 3: Etapa 2 — Aquecimento Controlado com Catalisador</strong>
            Insira o catalisador térmico. Enquanto a solução reage, você pode sair para uma incursão curta em busca de itens para suas{' '}
            <Link to="/caixas-de-colecao/" className="text-brand-500 hover:underline">
              Caixas de Coleção
            </Link>, pois a bancada estabilizada mantém a curva de temperatura automaticamente.
          </li>
          <li className="bg-canvas p-4 rounded-lg border border-surface-subtle">
            <strong className="text-brand-500 block">Passo 4: Etapa 3 — Cristalização, Corte e Embalagem em Estojo Hermético</strong>
            Ao retornar ao Hideout, recolha a placa cristalizada da bandeja de resfriamento, processe o corte na prensa lateral e acondicione no estojo hermético para atingir o grau máximo de pureza (Grau Azul/Prata).
          </li>
          <li className="bg-canvas p-4 rounded-lg border border-surface-subtle">
            <strong className="text-brand-500 block">Passo 5: Liquidação Imediata no Smuggler (Regra Anti-Raid)</strong>
            Lote refinado não deve dormir no baú! Entregue imediatamente nos contratos especiais do Smuggler para converter toda a produção em dinheiro lavado imune a batidas e invasões.
          </li>
        </ol>
      </section>

      {/* 4. QuickChecklist */}
      <QuickChecklist
        storageId="producao_cristais"
        title="Checklist do Laboratório: Segurança e Insumos de Cristais"
        subtitle="Revise todos os pontos antes de acionar um lote caro na Bancada Química:"
        items={CRYSTAL_CHECKLIST}
      />

      {/* Cuidados contra Raids */}
      <section className="bg-surface border border-brand-500/40 rounded-xl p-5 flex items-start gap-3">
        <ShieldCheck className="w-6 h-6 text-brand-500 shrink-0 mt-0.5" />
        <div className="text-sm text-ink-body space-y-1">
          <h3 className="font-bold text-ink-primary">
            Como Blindar seu Hideout contra Invasões e a Federal Raid
          </h3>
          <p className="leading-relaxed">
            Existem dois riscos distintos para quem opera laboratório de cristais: as <strong className="text-ink-primary">invasões táticas durante a semana</strong> (mitigadas com portas reforçadas, travas nível 2 e filtro de exaustão) e a <strong className="text-brand-500">Federal Raid de fim de ciclo</strong>. Nas últimas 24 horas antes da grande batida federal, pare de comprar precursores novos, finalize o último refino em andamento e converta 100% do estoque em saldo seguro.
          </p>
        </div>
      </section>

      {/* 5. Dúvidas Rápidas em <details open> */}
      <section className="bg-surface border border-surface-subtle rounded-xl p-6 space-y-4">
        <div className="flex items-center gap-2.5">
          <HelpCircle className="w-6 h-6 text-brand-500 shrink-0" />
          <h2 className="text-xl sm:text-2xl font-bold text-ink-primary">
            Dúvidas Rápidas sobre Produção de Cristais
          </h2>
        </div>

        <div className="space-y-3">
          {CRYSTAL_FAQS.map((faq, idx) => (
            <details key={idx} open className="bg-canvas border border-surface-subtle rounded-lg p-4">
              <summary className="font-bold text-ink-primary cursor-pointer list-none flex items-center justify-between gap-2">
                <span>{faq.q}</span>
                <span className="text-xs text-brand-500 font-semibold shrink-0">Cristais #{idx + 1}</span>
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
