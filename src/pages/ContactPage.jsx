import React, { useState } from 'react';
import { Mail, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { useSEO } from '../utils/seo';

export default function ContactPage() {
  useSEO({
    title: 'Contato & Sugestões de Guias | Quest Bagual — ROB RUN',
    description:
      'Entre em contato com a equipe do Quest Bagual (Passo Fundo – RS). Envie sugestões, correções de tabelas ou dúvidas sobre nossos guias de ROB RUN.',
    canonicalPath: '/contato/',
    isArticle: false,
  });

  const [form, setForm] = useState({ nome: '', email: '', pasta: 'Geral', mensagem: '' });
  const [enviado, setEnviado] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.nome.trim() || !form.mensagem.trim()) return;
    setEnviado(true);
  };

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <header className="border-b border-surface-subtle pb-6">
        <span className="inline-block text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-brand-500/15 text-brand-500 border border-brand-500/30 mb-3">
          Atendimento &amp; Comunidade
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-ink-primary">
          Contato e Sugestão de Guias
        </h1>
        <p className="text-ink-muted mt-2 text-base">
          Encontrou alguma mudança após patch do jogo ou quer sugerir uma nova rota tática? Fale conosco.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        <section className="md:col-span-2 bg-surface border border-surface-subtle rounded-xl p-6 space-y-5 text-sm text-ink-body">
          <h2 className="text-lg font-bold text-ink-primary">Canais Diretos</h2>
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-brand-500 shrink-0 mt-0.5" />
            <div>
              <strong className="text-ink-primary block">Responsável &amp; Localização</strong>
              <span>Diogenes Gerassi</span>
              <span className="block text-ink-muted">Passo Fundo – RS, Brasil</span>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Mail className="w-5 h-5 text-accent-500 shrink-0 mt-0.5" />
            <div>
              <strong className="text-ink-primary block">E-mail Editorial</strong>
              <a href="mailto:contato@questbagual.site" className="text-brand-500 hover:underline">
                contato@questbagual.site
              </a>
              <span className="block text-xs text-ink-muted mt-1">
                Tempo médio de resposta: 24h a 48h úteis.
              </span>
            </div>
          </div>

          <div className="pt-3 border-t border-surface-subtle text-xs text-ink-muted leading-relaxed">
            Para reportar valores atualizados da <em>Collection Table</em> ou tempos de abertura de cargas, informe no formulário ao lado a pasta correspondente.
          </div>
        </section>

        <section className="md:col-span-3 bg-surface border border-surface-subtle rounded-xl p-6">
          <h2 className="text-lg font-bold text-ink-primary mb-4">
            Formulário de Sugestão ou Correção
          </h2>

          {enviado ? (
            <div className="bg-canvas border border-accent-500/50 rounded-lg p-5 text-sm text-ink-body space-y-3">
              <div className="flex items-center gap-2 text-accent-500 font-bold text-base">
                <CheckCircle2 className="w-5 h-5" /> Mensagem Registrada!
              </div>
              <p>
                Obrigado pela contribuição, <strong className="text-ink-primary">{form.nome}</strong>! Sua observação sobre a pasta <strong className="text-brand-500">{form.pasta}</strong> foi preparada. Você também pode encaminhar diretamente via seu cliente de e-mail para <code className="text-ink-primary">contato@questbagual.site</code>.
              </p>
              <button
                type="button"
                onClick={() => {
                  setEnviado(false);
                  setForm({ nome: '', email: '', pasta: 'Geral', mensagem: '' });
                }}
                className="px-3 py-1.5 rounded bg-surface-subtle text-ink-primary text-xs font-semibold hover:bg-brand-500 hover:text-canvas transition-colors"
              >
                Enviar outra sugestão
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-sm">
              <div>
                <label htmlFor="nome" className="block text-ink-primary font-medium mb-1">
                  Seu Nome ou Apelido no Jogo *
                </label>
                <input
                  id="nome"
                  type="text"
                  required
                  value={form.nome}
                  onChange={(e) => setForm({ ...form, nome: e.target.value })}
                  placeholder="Ex.: BagualTatico"
                  className="w-full px-3 py-2 rounded-lg bg-canvas border border-surface-subtle text-ink-primary focus:outline-none focus:border-brand-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="email" className="block text-ink-primary font-medium mb-1">
                    E-mail para Retorno
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="seu@email.com"
                    className="w-full px-3 py-2 rounded-lg bg-canvas border border-surface-subtle text-ink-primary focus:outline-none focus:border-brand-500"
                  />
                </div>
                <div>
                  <label htmlFor="pasta" className="block text-ink-primary font-medium mb-1">
                    Guia Relacionado
                  </label>
                  <select
                    id="pasta"
                    value={form.pasta}
                    onChange={(e) => setForm({ ...form, pasta: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-canvas border border-surface-subtle text-ink-primary focus:outline-none focus:border-brand-500"
                  >
                    <option value="Geral">Resumo Geral / Federal Raid</option>
                    <option value="Caixas de Coleção">Caixas de Coleção</option>
                    <option value="Caixas de Contrabando">Caixas de Contrabando</option>
                    <option value="Abrir Cargas">Abrir Cargas</option>
                    <option value="Produção de Plantas">Produção de Plantas</option>
                    <option value="Produção de Cristais">Produção de Cristais</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="mensagem" className="block text-ink-primary font-medium mb-1">
                  Sua Sugestão, Correção ou Dúvida *
                </label>
                <textarea
                  id="mensagem"
                  rows={4}
                  required
                  value={form.mensagem}
                  onChange={(e) => setForm({ ...form, mensagem: e.target.value })}
                  placeholder="Descreva o item, tempo ou dica que deseja compartilhar..."
                  className="w-full px-3 py-2 rounded-lg bg-canvas border border-surface-subtle text-ink-primary focus:outline-none focus:border-brand-500"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-brand-500 hover:bg-brand-600 text-canvas font-bold text-sm transition-colors"
              >
                <Send className="w-4 h-4" /> Enviar Mensagem
              </button>
            </form>
          )}
        </section>
      </div>
    </main>
  );
}
