import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, Coins, ArrowRight, Clock, Flame, CheckCircle2, HelpCircle } from 'lucide-react';
import { useSEO } from '../utils/seo';
import { GUIDE_LINKS } from '../components/Header';
import AdPlaceholder from '../components/Banners/AdPlaceholder';

const HOME_FAQS = [
  {
    q: 'O que acontece quando a Federal Raid semanal chega ao fim em ROB RUN?',
    a: 'Ao final do ciclo semanal, a operação policial Federal Raid varre os esconderijos e confisca o dinheiro sujo (Dirty Cash) não processado e estruturas temporárias expostas. Para não começar do zero, seu objetivo antes do cronômetro zerar é lavar o dinheiro sujo convertendo-o em saldo seguro, entregar Caixas de Coleção e Contrabando ao Smuggler e guardar ferramentas de alto valor nos compartimentos blindados.',
  },
  {
    q: 'Qual é a diferença prática entre Dinheiro Sujo (Dirty Cash) e Dinheiro Seguro/Lavado?',
    a: 'O Dinheiro Sujo é obtido diretamente em incursões, venda bruta de cargas ou saques de rua. Se você morrer durante a partida com Dirty Cash na mochila ou deixá-lo solto na base durante uma batida, ele é perdido. Já o Dinheiro Lavado (Clean Cash) passa pelo ciclo de conversão no esconderijo ou contratos do Smuggler, ficando protegido para comprar melhorias permanentes, bancadas e equipamentos de tier superior.',
  },
  {
    q: 'Vale mais a pena vender itens de saque avulsos ou montar Caixas de Coleção?',
    a: 'Montar Caixas de Coleção na Collection Table paga significativamente melhor e concede bônus de reputação com o Smuggler. Só venda itens avulsos se você estiver sem espaço nenhum no inventário e precisar de dinheiro imediato para comprar munição, gazua ou curativos básicos para a próxima saída.',
  },
  {
    q: 'Qual é a melhor rota para iniciantes fazerem dinheiro nas primeiras horas?',
    a: 'Nas primeiras horas, evite disputas de PvP em áreas centrais de cofres eletrônicos. Priorize coletar itens comuns para fechar sua primeira Caixa de Coleção, leve uma Mini Drill simples para abrir cargas mecânicas nas bordas do mapa e inicie uma pequena Produção de Plantas no Hideout para gerar renda passiva enquanto aprende as rotas de extração.',
  },
];

export default function HomePage() {
  useSEO({
    title: 'Quest Bagual — Guia Prático de ROB RUN | Dicas, Cargas e Produção',
    description:
      'Guia prático e rápido de ROB RUN para segundo monitor: Caixas de Coleção, Contrabando, Abrir Cargas, Produção de Plantas, Cristais e sobrevivência à Federal Raid.',
    canonicalPath: '/',
    faqs: HOME_FAQS,
    isArticle: true,
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Hero Tático */}
      <section className="bg-surface border border-surface-subtle rounded-2xl p-6 sm:p-8 mb-8">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-brand-500/15 text-brand-500 border border-brand-500/30 mb-3">
            <Flame className="w-3.5 h-3.5" /> Portal de Consulta Rápida • Segundo Monitor
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-ink-primary tracking-tight leading-tight">
            Quest Bagual — Guia Prático de <span className="text-brand-500">ROB RUN</span>
          </h1>
          <p className="text-base sm:text-lg text-ink-body mt-3 leading-relaxed">
            Sem enrolação e sem janelas escondidas: consulte rápido o que guardar na{' '}
            <strong className="text-ink-primary">Collection Table</strong>, qual ferramenta levar para{' '}
            <strong className="text-ink-primary">Abrir Cargas</strong> e como lucrar com{' '}
            <strong className="text-ink-primary">Plantas e Cristais</strong> no seu esconderijo antes que a{' '}
            <strong className="text-brand-500">Federal Raid</strong> semanal zere os descuidados.
          </p>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <main className="lg:col-span-8 space-y-10">
          {/* 1. Resumo do Jogo */}
          <section className="bg-surface/80 border border-surface-subtle rounded-xl p-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <Clock className="w-6 h-6 text-brand-500 shrink-0" />
              <h2 className="text-xl sm:text-2xl font-bold text-ink-primary">
                O que é ROB RUN e como funciona o ciclo da Federal Raid
              </h2>
            </div>
            <p className="text-ink-body leading-relaxed">
              <strong className="text-ink-primary">ROB RUN</strong> é um sandbox criminal multiplayer de ação e extração onde cada saída do seu esconderijo (<em className="text-ink-primary">Hideout</em>) é uma aposta de risco versus recompensa. Você entra em zonas urbanas hostis para arrombar cargas trancadas, interceptar suprimentos, coletar componentes raros e voltar vivo até um ponto de extração antes que outros jogadores ou patrulhas armadas derrubem você.
            </p>
            <p className="text-ink-body leading-relaxed">
              O coração econômico do jogo gira em torno do <strong className="text-brand-500">ciclo semanal da Federal Raid</strong>. Ao contrário de jogos onde você acumula itens infinitamente sem pressão, em ROB RUN a polícia federal monitora a atividade criminosa da região e realiza uma grande operação periódica. Tudo aquilo que não foi devidamente embalado, comercializado com o <em className="text-ink-primary">Smuggler</em> (Contrabandista) ou convertido em patrimônio seguro corre risco direto durante a batida.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="bg-canvas p-4 rounded-lg border border-surface-subtle">
                <span className="text-xs font-bold uppercase text-brand-500 block">Fase 1 • Incursão</span>
                <p className="text-xs text-ink-body mt-1">
                  Saia leve, abra cargas com a ferramenta certa e priorize itens que fecham caixas completas.
                </p>
              </div>
              <div className="bg-canvas p-4 rounded-lg border border-surface-subtle">
                <span className="text-xs font-bold uppercase text-accent-500 block">Fase 2 • Hideout</span>
                <p className="text-xs text-ink-body mt-1">
                  Monte Caixas de Coleção, cultive plantas na estufa e refine cristais para multiplicar o lucro bruto.
                </p>
              </div>
              <div className="bg-canvas p-4 rounded-lg border border-surface-subtle">
                <span className="text-xs font-bold uppercase text-brand-500 block">Fase 3 • Pré-Raid</span>
                <p className="text-xs text-ink-body mt-1">
                  Despache todo o estoque pronto no Smuggler e converta dinheiro sujo antes do fim do ciclo semanal.
                </p>
              </div>
            </div>
          </section>

          {/* 2. Vitrine de Guias (5 Pastas Clicáveis) */}
          <section className="space-y-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-ink-primary">
                Pastas Táticas de Consulta Rápida
              </h2>
              <p className="text-sm text-ink-muted mt-1">
                Escolha a atividade que você está fazendo agora no jogo para abrir o passo a passo e o checklist interativo:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {GUIDE_LINKS.map((guide) => {
                const Icon = guide.icon;
                return (
                  <Link
                    key={guide.to}
                    to={guide.to}
                    className="group bg-surface hover:bg-surface-subtle border border-surface-subtle hover:border-brand-500 rounded-xl p-5 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-3">
                        <div className="w-10 h-10 rounded-lg bg-canvas border border-brand-500/40 flex items-center justify-center text-brand-500 group-hover:bg-brand-500 group-hover:text-canvas transition-colors">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-semibold text-accent-500 bg-accent-500/10 px-2.5 py-1 rounded-full">
                          Checklist + Guia
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-ink-primary group-hover:text-brand-500 transition-colors">
                        {guide.label}
                      </h3>
                      <p className="text-sm text-ink-body mt-1.5 leading-relaxed">
                        {guide.desc}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-surface-subtle flex items-center justify-between text-xs font-semibold text-brand-500">
                      <span>Abrir guia completo</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* 3. O Básico para Começar (Guia Rápido) */}
          <section className="bg-surface border border-surface-subtle rounded-xl p-6 space-y-6">
            <div className="flex items-center gap-2.5">
              <Coins className="w-6 h-6 text-accent-500 shrink-0" />
              <h2 className="text-xl sm:text-2xl font-bold text-ink-primary">
                O Básico para Começar: Dinheiro, Moedas e Primeiros Passos
              </h2>
            </div>

            <div className="space-y-4 text-ink-body">
              <h3 className="text-lg font-bold text-ink-primary">
                1. Entendendo a Economia: Cash Sujo vs. Dinheiro Seguro (Lavado)
              </h3>
              <p className="leading-relaxed">
                O erro número um de quem começa em ROB RUN é tratar todo dinheiro na tela como se já estivesse garantido na conta. O jogo separa claramente o <strong className="text-brand-500">Dinheiro Sujo (Dirty Cash)</strong> do <strong className="text-accent-500">Dinheiro Limpo/Seguro (Clean Cash)</strong>. Sempre que você saqueia caixas registradoras, vende mercadoria avulsa na rua ou abate alvos em zonas contestadas, você recebe maços de dinheiro sujo que ocupam espaço físico na mochila.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm mt-2">
                  <thead>
                    <tr className="bg-canvas text-ink-primary border-b border-surface-subtle">
                      <th className="p-3 font-bold">Tipo de Recurso</th>
                      <th className="p-3 font-bold">Como é Obtido</th>
                      <th className="p-3 font-bold">Risco ao Morrer / Federal Raid</th>
                      <th className="p-3 font-bold">Uso Principal</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-surface-subtle bg-canvas/40">
                    <tr>
                      <td className="p-3 font-semibold text-brand-500">Cash Sujo (Dirty Cash)</td>
                      <td className="p-3">Saques de mapa, cargas abertas e vendas rápidas de rua.</td>
                      <td className="p-3">Alto: cai na mochila se morrer na incursão e é confiscado se não lavado.</td>
                      <td className="p-3">Consumíveis imediatos ou envio para lavagem/conversão.</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-accent-500">Dinheiro Seguro / Lavado</td>
                      <td className="p-3">Lavagem no Hideout, entregas de Coleção e contratos do Smuggler.</td>
                      <td className="p-3">Protegido: permanece na sua carteira mesmo após mortes em mapa.</td>
                      <td className="p-3">Melhorias permanentes de bancada, estufa e ferramentas tier 2/3.</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-ink-primary">Selos / Reputação Smuggler</td>
                      <td className="p-3">Entrega de Caixas de Coleção fechadas e Caixas de Contrabando.</td>
                      <td className="p-3">Vinculado ao progresso da conta com o mercador clandestino.</td>
                      <td className="p-3">Destrava contratos melhores, insumos químicos e decoders avançados.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="space-y-3 text-ink-body pt-2">
              <h3 className="text-lg font-bold text-ink-primary">
                2. O que você perde ao morrer (e como reduzir o prejuízo)
              </h3>
              <p className="leading-relaxed">
                Quando seu personagem é abatido antes de cruzar a zona de extração, tudo o que estava nos slots comuns da mochila — incluindo pacotes de contrabando, ferramentas de arrombamento sobressalentes e maços de dinheiro sujo — fica no chão à disposição de quem eliminou você. Por isso, a regra de ouro do segundo monitor é <strong className="text-ink-primary">nunca carregar três ferramentas caras na mesma saída</strong>.
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-accent-500 shrink-0 mt-1" />
                  <span>
                    <strong className="text-ink-primary">Planeje o objetivo da saída antes de abrir o portão:</strong> Se você vai buscar peças para a{' '}
                    <Link to="/caixas-de-colecao/" className="text-brand-500 hover:underline">
                      Caixa de Coleção
                    </Link>, leve mochila média e arma barata. Se vai{' '}
                    <Link to="/abrir-cargas/" className="text-brand-500 hover:underline">
                      Abrir Cargas
                    </Link> eletrônicas, leve apenas o decoder necessário e extraia assim que o cofre abrir.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-accent-500 shrink-0 mt-1" />
                  <span>
                    <strong className="text-ink-primary">Extraia com 70% da mochila cheia:</strong> A maioria das mortes em ROB RUN acontece porque o jogador já está com o inventário valioso, mas decide abrir &ldquo;só mais um galpão&rdquo; no caminho da saída.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-accent-500 shrink-0 mt-1" />
                  <span>
                    <strong className="text-ink-primary">Deixe o Hideout trabalhando por você:</strong> Enquanto você faz incursões curtas de 8 a 12 minutos, mantenha seus vasos de{' '}
                    <Link to="/producao-de-plantas/" className="text-brand-500 hover:underline">
                      Produção de Plantas
                    </Link> ou sua bancada de{' '}
                    <Link to="/producao-de-cristais/" className="text-brand-500 hover:underline">
                      Produção de Cristais
                    </Link> rodando em segundo plano. Isso garante que mesmo uma partida ruim seja compensada pela colheita da base.
                  </span>
                </li>
              </ul>
            </div>

            <div className="bg-canvas border border-brand-500/40 rounded-lg p-4 flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-brand-500 shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm text-ink-body">
                <strong className="text-ink-primary block">Checklist mental das primeiras 5 partidas:</strong>
                1) Desbloqueie a <em>Collection Table</em> no esconderijo; 2) Guarde relógios, selos, eletrônicos e ferramentas intactas em vez de vender a preço de banana; 3) Compre uma <em>Mini Drill</em> para abrir contêineres leves nas bordas; 4) Monte dois canteiros básicos de plantas; 5) Só arrisque transportar{' '}
                <Link to="/caixas-de-contrabando/" className="text-brand-500 hover:underline">
                  Caixas de Contrabando
                </Link>{' '}
                depois de decorar pelo menos duas rotas de extração secundárias.
              </div>
            </div>
          </section>

          {/* 4. Dúvidas Rápidas (FAQ Inicial com <details open>) */}
          <section className="bg-surface border border-surface-subtle rounded-xl p-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <HelpCircle className="w-6 h-6 text-brand-500 shrink-0" />
              <h2 className="text-xl sm:text-2xl font-bold text-ink-primary">
                Dúvidas Rápidas sobre ROB RUN (FAQ Inicial)
              </h2>
            </div>

            <div className="space-y-3">
              {HOME_FAQS.map((faq, idx) => (
                <details
                  key={idx}
                  open
                  className="bg-canvas border border-surface-subtle rounded-lg p-4 group"
                >
                  <summary className="font-bold text-ink-primary cursor-pointer list-none flex items-center justify-between gap-2">
                    <span>{faq.q}</span>
                    <span className="text-xs text-brand-500 font-semibold shrink-0">FAQ #{idx + 1}</span>
                  </summary>
                  <p className="text-sm text-ink-body mt-2.5 pt-2.5 border-t border-surface-subtle leading-relaxed">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </section>
        </main>

        {/* Coluna Lateral Desktop */}
        <div className="lg:col-span-4 lg:sticky lg:top-20 space-y-6">
          <AdPlaceholder tipo="sidebar" />

          <div className="bg-surface border border-surface-subtle rounded-xl p-5 space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-brand-500">
              Atalhos de Segundo Monitor
            </h3>
            <p className="text-xs text-ink-body leading-relaxed">
              Está no meio da partida e encontrou um item ou tranca diferente? Clique direto na pasta correspondente:
            </p>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/caixas-de-colecao/" className="block p-2.5 rounded bg-canvas hover:bg-surface-subtle text-ink-primary font-medium border border-surface-subtle">
                  📦 Achei itens de coleção: devo guardar ou vender?
                </Link>
              </li>
              <li>
                <Link to="/caixas-de-contrabando/" className="block p-2.5 rounded bg-canvas hover:bg-surface-subtle text-ink-primary font-medium border border-surface-subtle">
                  🚨 Peguei uma Caixa de Contrabando: como extrair vivo?
                </Link>
              </li>
              <li>
                <Link to="/abrir-cargas/" className="block p-2.5 rounded bg-canvas hover:bg-surface-subtle text-ink-primary font-medium border border-surface-subtle">
                  🔓 Qual ferramenta abre cada tipo de Carga trancada?
                </Link>
              </li>
              <li>
                <Link to="/producao-de-plantas/" className="block p-2.5 rounded bg-canvas hover:bg-surface-subtle text-ink-primary font-medium border border-surface-subtle">
                  🌱 Como montar a Estufa de Plantas no Hideout?
                </Link>
              </li>
              <li>
                <Link to="/producao-de-cristais/" className="block p-2.5 rounded bg-canvas hover:bg-surface-subtle text-ink-primary font-medium border border-surface-subtle">
                  💎 Como refinar Cristais sem perder tudo em Raids?
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <AdPlaceholder tipo="footer" />
    </div>
  );
}
