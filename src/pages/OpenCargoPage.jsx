import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Wrench, ListOrdered, HelpCircle, Volume2 } from 'lucide-react';
import { useSEO } from '../utils/seo';
import GuideLayout from '../components/GuideLayout';
import QuickChecklist from '../components/QuickChecklist';

const CARGO_CHECKLIST = [
  { id: 'car_drill', label: 'Mini Drill (Broca Compacta)', note: 'P/ contêineres mecânicos e cadeados reforçados de galpão' },
  { id: 'car_usb', label: 'USB Hacking Tool (Pendrive de Invasão)', note: 'P/ terminais digitais, vans técnicas e cofres médios' },
  { id: 'car_breach', label: 'Breach Decoder (Decodificador Militar)', note: 'Reserva p/ cargas blindadas de Tier 3 e comboios federais' },
  { id: 'car_bateria', label: 'Bateria Extra / Célula de Energia', note: 'Evita que a ferramenta pare na metade por falta de carga' },
  { id: 'car_mina', label: 'Armadilha Sonora ou Alarme de Porta', note: 'Coloque na entrada do galpão enquanto a carga abre' },
  { id: 'car_angulo', label: 'Posição de Cobertura a 10 Metros da Carga', note: 'Nunca fique parado colado na porta barulhenta' },
  { id: 'car_mochila', label: 'Metade da Mochila Livre antes de Acionar', note: 'Para coletar tudo em 4 segundos assim que a porta abrir' },
  { id: 'car_fuga', label: 'Granada de Fumaça / Flashbang Pronta', note: 'Para escapar caso um esquadrão cerque o prédio' },
];

const CARGO_FAQS = [
  {
    q: 'Posso me afastar da carga enquanto a Mini Drill ou o USB Hacking Tool estão trabalhando?',
    a: 'Sim, e você DEVE fazer isso! Ficar parado em cima da tranca é o maior erro em ROB RUN. Assim que acoplar a ferramenta e iniciar o ciclo de abertura, recue de 8 a 15 metros para um canto escuro com visão da porta. Só volte até a carga se a ferramenta travar (jam) ou quando o sinal verde de conclusão acender.',
  },
  {
    q: 'Qual ferramenta faz menos barulho para quem está jogando solo?',
    a: 'O USB Hacking Tool é a opção mais discreta de todas: ele emite apenas bipes eletrônicos baixos audíveis a curta distância (cerca de 12 metros). Já a Mini Drill produz ruído metálico contínuo que atravessa paredes próximas, enquanto o Breach Decoder em cofres pesados aciona um alerta sonoro amplo no setor.',
  },
  {
    q: 'A ferramenta quebra ou é consumida depois de abrir uma carga?',
    a: 'Cada ferramenta possui cargas de durabilidade ou uso por bateria. Versões básicas descartáveis podem consumir 100% da carga em um único cofre pesado, enquanto ferramentas de qualidade superior obtidas via Smuggler permitem múltiplas aberturas desde que você recarregue ou faça a manutenção na bancada do Hideout.',
  },
  {
    q: 'O que fazer se a Mini Drill travar (sobreaquecer) no meio da abertura?',
    a: 'Quando a broca entra em sobreaquecimento, o progresso pausa e o ruído muda de tom. Aproxime-se rapidamente apenas pelo lado coberto, pressione a tecla de interação para destravar o pino em 1,5 segundo e volte imediatamente para sua cobertura.',
  },
];

export default function OpenCargoPage() {
  useSEO({
    title: 'Como Abrir Cargas em ROB RUN: Mini Drill, USB Tool e Breach Decoder | Quest Bagual',
    description:
      'Guia completo para Abrir Cargas em ROB RUN: diferenças entre Mini Drill, USB Hacking Tool e Breach Decoder, tempo, alcance do barulho e defesa do ponto.',
    canonicalPath: '/abrir-cargas/',
    faqs: CARGO_FAQS,
    isArticle: true,
  });

  return (
    <GuideLayout
      currentPath="/abrir-cargas/"
      badge="Guia de Ferramentas & Incursão • Saque Pesado"
      title="Abrir Cargas: Mini Drill, USB Hacking Tool e Breach Decoder"
      subtitle="Saiba exatamente qual ferramenta levar para cada tipo de tranca em ROB RUN, quanto tempo e barulho cada abertura gera e como defender o ponto sem ser surpreendido."
    >
      {/* 1. Resumo em 30 Segundos */}
      <section className="bg-surface border-l-4 border-brand-500 rounded-r-xl p-5 space-y-3">
        <div className="flex items-center gap-2 text-brand-500 font-bold text-sm uppercase tracking-wider">
          <Clock className="w-4 h-4" /> Resumo em 30 Segundos (Segundo Monitor)
        </div>
        <p className="text-ink-body text-sm sm:text-base leading-relaxed">
          Em ROB RUN existem três categorias de cargas trancadas no mapa e cada uma exige sua ferramenta específica: <strong className="text-ink-primary">Mini Drill</strong> para trancas mecânicas e contêineres industriais (barulho alto, tempo médio); <strong className="text-ink-primary">USB Hacking Tool</strong> para painéis digitais e vans tecnológicas (barulho baixo, ótimo para jogadores solo); e <strong className="text-brand-500">Breach Decoder</strong> para cofres blindados e cargas federais (recompensa máxima, porém alerta jogadores próximos). <strong className="text-accent-500">Regra número 1:</strong> acione a ferramenta e posicione-se longe da carga vigiando a porta de entrada!
        </p>
      </section>

      {/* 2. Comparativo das Ferramentas e Tipos de Carga */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5">
          <Wrench className="w-6 h-6 text-brand-500 shrink-0" />
          <h2 className="text-xl sm:text-2xl font-bold text-ink-primary">
            Tabela Rápida: Tipos de Carga, Ferramentas, Tempo e Barulho
          </h2>
        </div>
        <p>
          Antes de sair do esconderijo, escolha apenas <strong className="text-ink-primary">um tipo principal de carga</strong> para focar naquela partida. Carregar uma Mini Drill, um USB Hacking Tool e um Breach Decoder juntos na mesma mochila é o caminho mais rápido para a falência caso você sofra uma emboscada no início da incursão. Consulte abaixo a relação exata:
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-surface text-ink-primary border-b border-surface-subtle">
                <th className="p-3 font-bold">Ferramenta</th>
                <th className="p-3 font-bold">Alvo / Tipo de Carga</th>
                <th className="p-3 font-bold">Tempo Médio</th>
                <th className="p-3 font-bold">Alcance do Barulho</th>
                <th className="p-3 font-bold">Saque Principal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-subtle bg-surface/40">
              <tr>
                <td className="p-3 font-semibold text-brand-500">Mini Drill (Broca)</td>
                <td className="p-3">Cargas mecânicas, contêineres de doca e grades de oficina.</td>
                <td className="p-3">35 a 45 segundos (pode travar 1x).</td>
                <td className="p-3">Alto (~45 metros, som metálico contínuo).</td>
                <td className="p-3">Ferramentas, peças industriais p/{' '}
                  <Link to="/caixas-de-colecao/" className="text-brand-500 hover:underline">Coleção</Link> e insumos.
                </td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-accent-500">USB Hacking Tool</td>
                <td className="p-3">Terminais eletrônicos, vans de dados e salas de segurança.</td>
                <td className="p-3">25 a 35 segundos (progresso contínuo).</td>
                <td className="p-3">Baixo (~12 metros, apenas bipe final).</td>
                <td className="p-3">Placas raras, chips, dinheiro sujo e sementes híbridas.</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-ink-primary">Breach Decoder</td>
                <td className="p-3">Cargas blindadas federais, cofres bancários e drops centrais.</td>
                <td className="p-3">60 segundos (exige defesa ativa do setor).</td>
                <td className="p-3">Muito Alto (~80 metros + sirene local).</td>
                <td className="p-3">
                  <Link to="/caixas-de-contrabando/" className="text-brand-500 hover:underline">Caixas de Contrabando</Link>{' '}
                  Selo Vermelho, joias e reagentes p/{' '}
                  <Link to="/producao-de-cristais/" className="text-brand-500 hover:underline">Cristais</Link>.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 3. Passo a Passo Simples para Defender o Ponto */}
      <section className="bg-surface border border-surface-subtle rounded-xl p-6 space-y-4">
        <div className="flex items-center gap-2.5">
          <ListOrdered className="w-6 h-6 text-accent-500 shrink-0" />
          <h2 className="text-xl sm:text-2xl font-bold text-ink-primary">
            Passo a Passo Simples: Como Abrir Cargas e Defender o Ponto
          </h2>
        </div>

        <ol className="space-y-4 text-sm sm:text-base">
          <li className="bg-canvas p-4 rounded-lg border border-surface-subtle">
            <strong className="text-brand-500 block">Passo 1: Identifique as duas rotas de entrada do ambiente antes de ligar a ferramenta</strong>
            Quase todo galpão ou sala com carga trancada possui uma porta principal e uma janela ou corredor lateral. Feche as portas ao redor para que qualquer inimigo que se aproxime seja obrigado a fazer barulho abrindo a maçaneta.
          </li>
          <li className="bg-canvas p-4 rounded-lg border border-surface-subtle">
            <strong className="text-brand-500 block">Passo 2: Acople a ferramenta e saia imediatamente do cone de luz</strong>
            Cargas costumam ficar no centro da sala ou sob postes de iluminação. Assim que instalar a <em>Mini Drill</em>, <em>USB Tool</em> ou <em>Breach Decoder</em>, corra para uma cobertura onde você enxergue quem entra na sala, e não apenas a caixa.
          </li>
          <li className="bg-canvas p-4 rounded-lg border border-surface-subtle">
            <strong className="text-brand-500 block">Passo 3: Use o barulho da broca a seu favor para reposicionar</strong>
            Enquanto a <em>Mini Drill</em> ou a sirene do <em>Breach Decoder</em> estiver tocando, seus próprios passos ficam mascarados para quem está do lado de fora. Use isso para trocar de ângulo caso perceba movimentação externa.
          </li>
          <li className="bg-canvas p-4 rounded-lg border border-surface-subtle">
            <strong className="text-brand-500 block">Passo 4: Espere 3 segundos após o clique de abertura antes de saquear</strong>
            Jogadores veteranos esperam exatamente o segundo em que a tranca abre para atirar em quem corre seco para olhar o inventário da caixa. Conte até três, confirme que ninguém entrou no recinto e faça o saque rápido priorizando os itens de maior valor por slot.
          </li>
        </ol>
      </section>

      {/* 4. QuickChecklist */}
      <QuickChecklist
        storageId="abrir_cargas"
        title="Checklist de Preparação antes de Abrir Cargas"
        subtitle="Marque o que você já separou no inventário para sua próxima incursão:"
        items={CARGO_CHECKLIST}
      />

      {/* Dica de Ruído e Pós-Saque */}
      <section className="bg-surface border border-surface-subtle rounded-xl p-5 flex items-start gap-3">
        <Volume2 className="w-6 h-6 text-accent-500 shrink-0 mt-0.5" />
        <div className="text-sm text-ink-body space-y-1">
          <h3 className="font-bold text-ink-primary">
            Para onde levar os insumos obtidos dentro das Cargas?
          </h3>
          <p className="leading-relaxed">
            As cargas abertas com <em>USB Hacking Tool</em> e <em>Breach Decoder</em> são as melhores fontes de fertilizantes concentrados para sua{' '}
            <Link to="/producao-de-plantas/" className="text-brand-500 hover:underline font-medium">
              Produção de Plantas
            </Link>{' '}
            e catalisadores puros para a{' '}
            <Link to="/producao-de-cristais/" className="text-brand-500 hover:underline font-medium">
              Produção de Cristais
            </Link>. Nunca venda esses reagentes no balcão comum: processá-los no esconderijo multiplica seu retorno financeiro antes da <em>Federal Raid</em>.
          </p>
        </div>
      </section>

      {/* 5. Dúvidas Rápidas em <details open> */}
      <section className="bg-surface border border-surface-subtle rounded-xl p-6 space-y-4">
        <div className="flex items-center gap-2.5">
          <HelpCircle className="w-6 h-6 text-brand-500 shrink-0" />
          <h2 className="text-xl sm:text-2xl font-bold text-ink-primary">
            Dúvidas Rápidas sobre Abrir Cargas
          </h2>
        </div>

        <div className="space-y-3">
          {CARGO_FAQS.map((faq, idx) => (
            <details key={idx} open className="bg-canvas border border-surface-subtle rounded-lg p-4">
              <summary className="font-bold text-ink-primary cursor-pointer list-none flex items-center justify-between gap-2">
                <span>{faq.q}</span>
                <span className="text-xs text-brand-500 font-semibold shrink-0">Cargas #{idx + 1}</span>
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
