import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, ListOrdered, HelpCircle, PackageCheck } from 'lucide-react';
import { useSEO } from '../utils/seo';
import GuideLayout from '../components/GuideLayout';
import QuickChecklist from '../components/QuickChecklist';

const COLLECTION_CHECKLIST = [
  { id: 'col_relogio', label: 'Relógios e Joias Intactas', note: 'Guardar p/ Caixa de Luxo Urbana (não vender avulso)' },
  { id: 'col_placa', label: 'Placas-Mãe e Módulos de Circuito', note: 'Essencial p/ Caixa de Hardware Técnico' },
  { id: 'col_selo', label: 'Moedas Antigas e Selos Raros', note: 'Ocupam 1 slot e fecham lote de Relíquias' },
  { id: 'col_ferramenta', label: 'Chaves Calibradas e Medidores', note: 'Usados na Caixa Industrial da Collection Table' },
  { id: 'col_fita', label: 'Fita de Embalagem Reforçada (Packing Tape)', note: 'Insumo obrigatório p/ lacrar a caixa na bancada' },
  { id: 'col_espuma', label: 'Espuma de Proteção Interna (Foam Insert)', note: 'Evita avaria ao despachar lote raro ao Smuggler' },
  { id: 'col_etiqueta', label: 'Etiqueta Criptografada do Smuggler', note: 'Necessária para entregas de Tier 2 e Tier 3' },
  { id: 'col_reserva', label: '1 Slot Livre no Cofre do Hideout', note: 'Para depositar a caixa lacrada até o horário de entrega' },
];

const COLLECTION_FAQS = [
  {
    q: 'Por que nunca devo vender itens colecionáveis avulsos no mercado comum de ROB RUN?',
    a: 'Quando você vende um relógio, módulo eletrônico ou moeda antiga de forma avulsa no balcão rápido, você recebe apenas cerca de 25% a 35% do valor real e ainda em Dinheiro Sujo. Ao juntar o conjunto completo na Collection Table e lacrar uma Caixa de Coleção para o Smuggler, o pagamento total salta para mais de 220% do valor somado das peças, além de liberar saldo limpo e pontos de reputação.',
  },
  {
    q: 'O que acontece se eu colocar um item na Collection Table e precisar dele depois?',
    a: 'Enquanto a Caixa de Coleção ainda não foi lacrada com a fita e a etiqueta final, os itens ficam encaixados nos slots da bancada funcionando como um depósito dedicado. Isso inclusive ajuda a liberar espaço no seu inventário principal. Porém, assim que você clicar em Lacrar Caixa (Seal Crate), o pacote se torna um item único pronto para entrega e não pode mais ser desmontado.',
  },
  {
    q: 'As Caixas de Coleção prontas somem durante a Federal Raid semanal?',
    a: 'Se você deixar caixas lacradas paradas fora do despacho quando o cronômetro da Federal Raid zerar, você perde a oportunidade do contrato semanal daquela rotação. A recomendação tática é sempre entregar todas as caixas completas ao Smuggler pelo menos 12 horas antes do encerramento do ciclo.',
  },
  {
    q: 'Onde encontro os itens que sempre faltam para fechar a última vaga da caixa?',
    a: 'Cada família de itens tem zonas fixas de maior probabilidade: eletrônicos e placas saem com frequência em salas técnicas e cargas abertas com USB Hacking Tool; relógios e moedas aparecem em apartamentos, cofres residenciais e gavetas administrativas; já medidores industriais são encontrados em galpões portuários e contêineres abertos com Mini Drill.',
  },
];

export default function CollectionCratesPage() {
  useSEO({
    title: 'Caixas de Coleção em ROB RUN: Collection Table e Smuggler | Quest Bagual',
    description:
      'Saiba como funciona a Collection Table em ROB RUN, quais itens guardar em vez de vender avulso, como montar Caixas de Coleção e lucrar alto no Smuggler.',
    canonicalPath: '/caixas-de-colecao/',
    faqs: COLLECTION_FAQS,
    isArticle: true,
  });

  return (
    <GuideLayout
      currentPath="/caixas-de-colecao/"
      badge="Guia de Economia • Hideout & Smuggler"
      title="Caixas de Coleção (Collection Crates): O que Guardar e Como Montar"
      subtitle="Aprenda a usar a Collection Table para transformar itens comuns de saque em lotes fechados de altíssimo valor e reputação com o Smuggler."
    >
      {/* 1. Resumo em 30 Segundos */}
      <section className="bg-surface border-l-4 border-brand-500 rounded-r-xl p-5 space-y-3">
        <div className="flex items-center gap-2 text-brand-500 font-bold text-sm uppercase tracking-wider">
          <Clock className="w-4 h-4" /> Resumo em 30 Segundos (Segundo Monitor)
        </div>
        <p className="text-ink-body text-sm sm:text-base leading-relaxed">
          A <strong className="text-ink-primary">Collection Table</strong> (Mesa de Coleção) no seu esconderijo permite agrupar conjuntos específicos de itens saqueados pelo mapa em <strong className="text-ink-primary">Caixas de Coleção</strong> fechadas. Em vez de vender relógios, placas eletrônicas, selos e ferramentas de precisão soltos por trocados, você encaixa cada peça no molde da bancada, lacra o pacote com fita e espuma e entrega diretamente ao <strong className="text-brand-500">Smuggler</strong>. O resultado é <strong className="text-accent-500">mais do que o dobro de lucro líquido</strong>, pagamento seguro contra a <em>Federal Raid</em> e avanço rápido de nível no mercado clandestino.
        </p>
      </section>

      {/* 2. Como funciona a Collection Table e Quais itens guardar */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5">
          <PackageCheck className="w-6 h-6 text-brand-500 shrink-0" />
          <h2 className="text-xl sm:text-2xl font-bold text-ink-primary">
            Quais Itens Guardar em vez de Vender Avulso
          </h2>
        </div>
        <p>
          Durante uma incursão em ROB RUN, sua mochila enche rápido. Jogadores inexperientes pegam qualquer sucata pesada ou vendem itens pequenos de alto valor unitário assim que voltam ao esconderijo para fazer caixa imediato. Esse hábito atrasa toda a progressão da sua base, porque os itens mais raros de cada coleção são justamente aqueles que parecem &ldquo;cosméticos&rdquo; à primeira vista.
        </p>
        <p>
          Uma boa regra prática enquanto joga olhando para o segundo monitor é classificar todo saque em três categorias: <strong className="text-ink-primary">Insumo de Bancada</strong> (guardar sempre), <strong className="text-brand-500">Peça de Coleção</strong> (encaixar imediatamente na Collection Table) e <strong className="text-ink-muted">Sucata de Giro</strong> (vender avulso apenas se for duplicata excedente). Confira na tabela abaixo as quatro linhas principais de caixas e o que priorizar na mochila:
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-surface text-ink-primary border-b border-surface-subtle">
                <th className="p-3 font-bold">Linha da Caixa</th>
                <th className="p-3 font-bold">Itens Obrigatórios para Guardar</th>
                <th className="p-3 font-bold">Onde Encontrar no Mapa</th>
                <th className="p-3 font-bold">Recompensa no Smuggler</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-subtle bg-surface/40">
              <tr>
                <td className="p-3 font-semibold text-brand-500">Coleção Industrial</td>
                <td className="p-3">Chave dinamométrica, manômetro intacto, bobina de cobre e válvula de pressão.</td>
                <td className="p-3">Galpões logísticos, oficinas e cargas abertas com <em>Mini Drill</em>.</td>
                <td className="p-3">Dinheiro limpo inicial + liberação de ferramentas mecânicas Tier 2.</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-brand-500">Coleção de Hardware Técnico</td>
                <td className="p-3">Placa lógica militar, chip criptográfico, lente óptica e bateria de lítio selada.</td>
                <td className="p-3">Salas de servidores, vans de comunicação e cargas via <em>USB Hacking Tool</em>.</td>
                <td className="p-3">Alto bônus em dinheiro seguro + descontos em eletrônicos de invasão.</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-accent-500">Coleção Urbana de Luxo</td>
                <td className="p-3">Relógio cronógrafo, abotoaduras de ouro, isqueiro gravado e carteira diplomática.</td>
                <td className="p-3">Escritórios executivos, cofres internos e áreas centrais de alto risco.</td>
                <td className="p-3">Maior retorno financeiro por slot ocupado + reputação acelerada.</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-accent-500">Coleção de Relíquias &amp; Selos</td>
                <td className="p-3">Moeda comemorativa, selo fiscal antigo, estatueta compacta e medalhão.</td>
                <td className="p-3">Gavetas trancadas, apartamentos antigos e maletas secretas.</td>
                <td className="p-3">Pacote de dinheiro lavado + fichas especiais para contratos raros.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 3. Passo a Passo Simples */}
      <section className="bg-surface border border-surface-subtle rounded-xl p-6 space-y-4">
        <div className="flex items-center gap-2.5">
          <ListOrdered className="w-6 h-6 text-accent-500 shrink-0" />
          <h2 className="text-xl sm:text-2xl font-bold text-ink-primary">
            Passo a Passo Simples: Da Incursão até a Entrega ao Smuggler
          </h2>
        </div>

        <ol className="space-y-4 text-sm sm:text-base">
          <li className="bg-canvas p-4 rounded-lg border border-surface-subtle">
            <strong className="text-brand-500 block">Passo 1: Transfira os itens para os slots da Collection Table logo após extrair</strong>
            Assim que voltar vivo para o esconderijo, não deixe os itens colecionáveis ocupando seu baú geral. Abra a <em>Collection Table</em> e encaixe cada peça encontrada no respectivo molde. Isso funciona como um armazenamento gratuito e mostra visualmente qual peça falta para fechar o lote.
          </li>
          <li className="bg-canvas p-4 rounded-lg border border-surface-subtle">
            <strong className="text-brand-500 block">Passo 2: Mantenha sempre Fita de Embalagem e Espuma no estoque</strong>
            Não adianta ter todas as 4 ou 6 peças raras da coleção se você não tiver os consumíveis de fechamento (<em className="text-ink-primary">Packing Tape</em> e <em className="text-ink-primary">Foam Insert</em>). Sempre pegue pelo menos um rolo de fita em armazéns comuns para não travar a montagem.
          </li>
          <li className="bg-canvas p-4 rounded-lg border border-surface-subtle">
            <strong className="text-brand-500 block">Passo 3: Lacre a Caixa de Coleção apenas quando for despachar ou precisar liberar a bancada</strong>
            Ao clicar em montar, o jogo consome os itens individuais e gera uma <strong className="text-ink-primary">Caixa de Coleção Lacrada</strong>. Verifique se a janela de contrato do <em>Smuggler</em> está ativa para receber o bônus máximo daquela categoria.
          </li>
          <li className="bg-canvas p-4 rounded-lg border border-surface-subtle">
            <strong className="text-brand-500 block">Passo 4: Entregue no Smuggler e reinvista em infraestrutura ou ferramentas</strong>
            O pagamento da entrega cai como saldo protegido e aumenta seu nível de confiança com o contrabandista. Use esse capital para financiar ferramentas de{' '}
            <Link to="/abrir-cargas/" className="text-brand-500 hover:underline">
              Abrir Cargas
            </Link>{' '}
            mais rápidas ou expandir sua{' '}
            <Link to="/producao-de-plantas/" className="text-brand-500 hover:underline">
              Produção de Plantas
            </Link>{' '}
            e{' '}
            <Link to="/producao-de-cristais/" className="text-brand-500 hover:underline">
              Produção de Cristais
            </Link>.
          </li>
        </ol>
      </section>

      {/* 4. O que levar / o que guardar com QuickChecklist */}
      <QuickChecklist
        storageId="caixas_colecao"
        title="O que Guardar para Fechar suas Caixas de Coleção"
        subtitle="Marque os itens que você já depositou na Collection Table nesta semana:"
        items={COLLECTION_CHECKLIST}
      />

      {/* Dica Tática Extra */}
      <section className="bg-surface/70 border border-surface-subtle rounded-xl p-5 space-y-2 text-sm">
        <h3 className="text-base font-bold text-ink-primary">
          Como combinar Caixas de Coleção com Caixas de Contrabando?
        </h3>
        <p className="text-ink-body leading-relaxed">
          Enquanto as Caixas de Coleção são montadas com calma dentro do seu Hideout a partir de peças pequenas, as{' '}
          <Link to="/caixas-de-contrabando/" className="text-brand-500 hover:underline font-medium">
            Caixas de Contrabando
          </Link>{' '}
          já são encontradas fechadas em zonas quentes do mapa e exigem extração física sob risco de PvP. Se você estiver jogando solo, garanta primeiro sua estabilidade financeira com duas Caixas de Coleção por dia antes de disputar pacotes pesados de contrabando.
        </p>
      </section>

      {/* 5. Dúvidas Rápidas em <details open> */}
      <section className="bg-surface border border-surface-subtle rounded-xl p-6 space-y-4">
        <div className="flex items-center gap-2.5">
          <HelpCircle className="w-6 h-6 text-brand-500 shrink-0" />
          <h2 className="text-xl sm:text-2xl font-bold text-ink-primary">
            Dúvidas Rápidas sobre Caixas de Coleção
          </h2>
        </div>

        <div className="space-y-3">
          {COLLECTION_FAQS.map((faq, idx) => (
            <details key={idx} open className="bg-canvas border border-surface-subtle rounded-lg p-4">
              <summary className="font-bold text-ink-primary cursor-pointer list-none flex items-center justify-between gap-2">
                <span>{faq.q}</span>
                <span className="text-xs text-brand-500 font-semibold shrink-0">Coleção #{idx + 1}</span>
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
