import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, ShieldAlert, ListOrdered, HelpCircle, Route } from 'lucide-react';
import { useSEO } from '../utils/seo';
import GuideLayout from '../components/GuideLayout';
import QuickChecklist from '../components/QuickChecklist';

const CONTRABAND_CHECKLIST = [
  { id: 'con_stamina', label: 'Injetor de Stamina / Energético Tático', note: 'Compensa a penalidade de peso ao carregar a caixa' },
  { id: 'con_fumaca', label: '2x Granadas de Fumaça (Smoke Grenade)', note: 'Crucial p/ cobrir a travessia final no ponto de extração' },
  { id: 'con_mochila', label: 'Slot Principal de Carga Desocupado', note: 'Caixas de Contrabando exigem espaço amplo ou mãos ocupadas' },
  { id: 'con_silenciador', label: 'Arma Secundária com Supressor', note: 'Elimina sentinelas na rota sem alertar caçadores de PvP' },
  { id: 'con_rota', label: 'Rota de Extração Secundária Confirmada', note: 'Evite a saída central mais próxima do drop de contrabando' },
  { id: 'con_cura', label: 'Kit Médico Rápido no Atalho 4', note: 'Para curar sangramento em menos de 3 segundos sob fogo' },
  { id: 'con_scanner', label: 'Checagem Sonora de 10 Segundos antes de Pegar', note: 'Ouça passos ou drones antes de levantar o pacote' },
  { id: 'con_smuggler', label: 'Entrega Imediata no Terminal de Contrabando', note: 'Não acumule pacotes ilegais rastreáveis no chão da base' },
];

const CONTRABAND_FAQS = [
  {
    q: 'Carregar uma Caixa de Contrabando revela minha posição para outros jogadores no mapa?',
    a: 'Depende do grau da caixa. Caixas de Contrabando padrão geram apenas penalidade de peso e barulho mais alto de passos ao correr. Porém, Caixas de Contrabando de Alto Valor (High-Tier / Selo Vermelho) emitem um alerta na zona de origem quando são removidas do pedestal e deixam você visível a curta distância se correr sem parar.',
  },
  {
    q: 'Vale a pena tentar abrir uma Caixa de Contrabando no meio da partida?',
    a: 'Não. As Caixas de Contrabando lacradas são projetadas para extração física e entrega direta nos canais do Smuggler ou decodificação segura fora de combate. Tentar violar o lacre em campo aberto consome tempo excessivo, dispara alarmes sonoros e quase sempre atrai esquadrões oportunistas.',
  },
  {
    q: 'Qual é a melhor tática se eu for emboscado carregando um pacote pesado?',
    a: 'Solte a caixa imediatamente atrás de uma cobertura sólida (parede de concreto ou veículo), lance uma granada de fumaça na linha de visão do inimigo e recupere sua mobilidade total para lutar ou reposicionar. Tentar trocar tiros lento e sobrecarregado é morte certa.',
  },
  {
    q: 'Quais são as principais recompensas ao resgatar Caixas de Contrabando com sucesso?',
    a: 'O resgate concede grandes lotes de Dinheiro Seguro, precursores químicos raros para a Produção de Cristais, sementes híbridas para a Produção de Plantas e ferramentas de arrombamento avançadas como o Breach Decoder sem precisar comprá-las pelo preço cheio.',
  },
];

export default function ContrabandCratesPage() {
  useSEO({
    title: 'Caixas de Contrabando em ROB RUN: Onde Achar e Extração Anti-PvP | Quest Bagual',
    description:
      'Guia tático de Caixas de Contrabando em ROB RUN: locais de spawn, cuidados no transporte para evitar emboscadas PvP e como resgatar as melhores recompensas.',
    canonicalPath: '/caixas-de-contrabando/',
    faqs: CONTRABAND_FAQS,
    isArticle: true,
  });

  return (
    <GuideLayout
      currentPath="/caixas-de-contrabando/"
      badge="Guia de Extração & PvP • Alto Risco"
      title="Caixas de Contrabando: Onde Encontrar, Transporte Seguro e Recompensas"
      subtitle="Domine os pontos de surgimento das Caixas de Contrabando, evite emboscadas nas rotas de saída e converta cargas ilegais nas maiores recompensas de ROB RUN."
    >
      {/* 1. Resumo em 30 Segundos */}
      <section className="bg-surface border-l-4 border-brand-500 rounded-r-xl p-5 space-y-3">
        <div className="flex items-center gap-2 text-brand-500 font-bold text-sm uppercase tracking-wider">
          <Clock className="w-4 h-4" /> Resumo em 30 Segundos (Segundo Monitor)
        </div>
        <p className="text-ink-body text-sm sm:text-base leading-relaxed">
          Diferente das{' '}
          <Link to="/caixas-de-colecao/" className="text-brand-500 hover:underline font-medium">
            Caixas de Coleção
          </Link>{' '}
          que você monta em casa, as <strong className="text-ink-primary">Caixas de Contrabando (Contraband Crates)</strong> já nascem lacradas em zonas contestadas do mapa. Pegou uma caixa? Sua velocidade cai e seu barulho aumenta. A regra de sobrevivência é: <strong className="text-accent-500">limpe o entorno antes de pegar</strong>, use injetor de stamina, contorne pelas bordas do mapa fugindo das avenidas centrais e <strong className="text-brand-500">extraia pela saída secundária</strong> para resgatar dinheiro limpo e insumos raros no Smuggler.
        </p>
      </section>

      {/* 2. Onde Encontrar e Níveis de Risco */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5">
          <Route className="w-6 h-6 text-brand-500 shrink-0" />
          <h2 className="text-xl sm:text-2xl font-bold text-ink-primary">
            Onde Encontrar Caixas de Contrabando e Tipos de Lacre
          </h2>
        </div>
        <p>
          As Caixas de Contrabando não aparecem em qualquer prateleira comum. Elas surgem em pontos logísticos vigiados ou trancados que forçam os jogadores a se encontrarem. Conhecer os três tipos de pacote evita que você gaste recursos de fuga carregando uma caixa básica achando que é um lote militar:
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-surface text-ink-primary border-b border-surface-subtle">
                <th className="p-3 font-bold">Tipo de Contrabando</th>
                <th className="p-3 font-bold">Locais Principais de Spawn</th>
                <th className="p-3 font-bold">Penalidade no Transporte</th>
                <th className="p-3 font-bold">Recompensa ao Resgatar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-subtle bg-surface/40">
              <tr>
                <td className="p-3 font-semibold text-ink-primary">Contrabando Cinza (Comercial)</td>
                <td className="p-3">Docas laterais, caminhões abandonados e fundos de depósitos.</td>
                <td className="p-3">-10% velocidade de corrida; cabe na mochila tática grande.</td>
                <td className="p-3">Dinheiro limpo moderado + insumos para{' '}
                  <Link to="/producao-de-plantas/" className="text-brand-500 hover:underline">Plantas</Link>.
                </td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-brand-500">Contrabando Âmbar (Químico/Tático)</td>
                <td className="p-3">Subsolos industriais, laboratórios móveis e salas trancadas.</td>
                <td className="p-3">-20% velocidade + consumo maior de stamina ao pular obstáculos.</td>
                <td className="p-3">Alto valor financeiro + reagentes p/{' '}
                  <Link to="/producao-de-cristais/" className="text-brand-500 hover:underline">Cristais</Link>.
                </td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-accent-500">Contrabando Selo Vermelho (Federal)</td>
                <td className="p-3">Comboios blindados, cofres centrais e cargas abertas com{' '}
                  <Link to="/abrir-cargas/" className="text-brand-500 hover:underline">Breach Decoder</Link>.
                </td>
                <td className="p-3">-30% mobilidade + alerta sonoro local no momento da retirada.</td>
                <td className="p-3">Pagamento máximo em Clean Cash + equipamentos raros de elite.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 3. Passo a Passo Simples Anti-PvP */}
      <section className="bg-surface border border-surface-subtle rounded-xl p-6 space-y-4">
        <div className="flex items-center gap-2.5">
          <ListOrdered className="w-6 h-6 text-accent-500 shrink-0" />
          <h2 className="text-xl sm:text-2xl font-bold text-ink-primary">
            Passo a Passo Simples: Como Transportar e Extrair sem Morrer para PvP
          </h2>
        </div>

        <ol className="space-y-4 text-sm sm:text-base">
          <li className="bg-canvas p-4 rounded-lg border border-surface-subtle">
            <strong className="text-brand-500 block">Passo 1: A Regra dos 15 Segundos antes de tocar na caixa</strong>
            Encontrou uma Caixa de Contrabando intacta? Não corra direto para ela. Muitos jogadores usam a caixa como isca mirando da janela oposta. Aguarde 15 segundos em cobertura ouvindo passos e verifique cantos escuros e telhados próximos.
          </li>
          <li className="bg-canvas p-4 rounded-lg border border-surface-subtle">
            <strong className="text-brand-500 block">Passo 2: Descarte peso inútil antes de levantar o pacote</strong>
            Sua barra de vigor (stamina) é sua vida durante a extração. Jogue fora sucatas baratas para ficar o mais leve possível, aplique seu energético ou injetor de stamina e só então pegue o contrabando.
          </li>
          <li className="bg-canvas p-4 rounded-lg border border-surface-subtle">
            <strong className="text-brand-500 block">Passo 3: Use a Rota do Relógio pelas bordas do mapa</strong>
            Caçadores de recompensa sempre bloqueiam a linha reta entre o ponto de spawn da carga e a saída mais próxima. Dê a volta contornando o perímetro externo do mapa, caminhando agachado perto de muros sempre que sua stamina cair abaixo de 40%.
          </li>
          <li className="bg-canvas p-4 rounded-lg border border-surface-subtle">
            <strong className="text-brand-500 block">Passo 4: Fumaça nos últimos 5 segundos da zona de extração</strong>
            Quando entrar na área de contagem regressiva da extração, jogue uma granada de fumaça no seu pé e fique em movimento circular curto atrás de um obstáculo até o cronômetro zerar.
          </li>
          <li className="bg-canvas p-4 rounded-lg border border-surface-subtle">
            <strong className="text-brand-500 block">Passo 5: Resgate imediatamente a recompensa no Hideout</strong>
            No menu do esconderijo, envie a Caixa de Contrabando para a aba de Liquidação do Smuggler. Escolha entre o pagamento integral em dinheiro seguro ou o pacote misto com ferramentas e insumos de produção.
          </li>
        </ol>
      </section>

      {/* 4. QuickChecklist */}
      <QuickChecklist
        storageId="caixas_contrabando"
        title="O que Levar antes de Caçar Caixas de Contrabando"
        subtitle="Confira seu equipamento antes de entrar em zonas quentes de contrabando:"
        items={CONTRABAND_CHECKLIST}
      />

      {/* Alerta Tático */}
      <section className="bg-surface border border-brand-500/40 rounded-xl p-5 flex items-start gap-3">
        <ShieldAlert className="w-6 h-6 text-brand-500 shrink-0 mt-0.5" />
        <div className="text-sm text-ink-body space-y-1">
          <h3 className="font-bold text-ink-primary">
            Dica de Ouro para Jogadores Solo vs. Esquadrões
          </h3>
          <p className="leading-relaxed">
            Se você joga sozinho, o melhor horário da partida para capturar uma Caixa de Contrabando é nos <strong className="text-ink-primary">minutos finais da janela de incursão</strong> ou logo após ouvir um tiroteio intenso no lado oposto do mapa. Enquanto os grupos disputam um cofre central, as docas periféricas ficam livres para uma coleta limpa e silenciosa.
          </p>
        </div>
      </section>

      {/* 5. Dúvidas Rápidas em <details open> */}
      <section className="bg-surface border border-surface-subtle rounded-xl p-6 space-y-4">
        <div className="flex items-center gap-2.5">
          <HelpCircle className="w-6 h-6 text-brand-500 shrink-0" />
          <h2 className="text-xl sm:text-2xl font-bold text-ink-primary">
            Dúvidas Rápidas sobre Caixas de Contrabando
          </h2>
        </div>

        <div className="space-y-3">
          {CONTRABAND_FAQS.map((faq, idx) => (
            <details key={idx} open className="bg-canvas border border-surface-subtle rounded-lg p-4">
              <summary className="font-bold text-ink-primary cursor-pointer list-none flex items-center justify-between gap-2">
                <span>{faq.q}</span>
                <span className="text-xs text-brand-500 font-semibold shrink-0">Contrabando #{idx + 1}</span>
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
