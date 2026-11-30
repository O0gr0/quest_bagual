import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';

const STORAGE_KEY = 'questbagual_lgpd_consent';

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        setVisible(true);
      }
    } catch {
      setVisible(false);
    }
  }, []);

  const handleAccept = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ accepted: true, timestamp: Date.now() }));
    } catch {
      // Storage indisponivel
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Aviso de Privacidade e Cookies"
      className="fixed bottom-0 inset-x-0 z-50 bg-canvas-muted/95 backdrop-blur border-t border-surface-subtle p-4 shadow-2xl"
    >
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3 text-xs sm:text-sm text-ink-body">
          <ShieldCheck className="w-5 h-5 text-brand-500 shrink-0 mt-0.5" />
          <p>
            Usamos <code className="text-ink-primary">localStorage</code> para salvar seus checklists táticos no navegador e cookies DART do Google AdSense para exibir anúncios em conformidade com a LGPD. Veja nossa{' '}
            <Link to="/politica-de-privacidade/" className="text-brand-500 hover:underline font-medium">
              Política de Privacidade
            </Link>.
          </p>
        </div>
        <button
          type="button"
          onClick={handleAccept}
          className="shrink-0 px-4 py-2 rounded-md bg-brand-500 hover:bg-brand-600 text-canvas font-semibold text-xs sm:text-sm transition-colors"
        >
          Entendi e Aceito
        </button>
      </div>
    </div>
  );
}
