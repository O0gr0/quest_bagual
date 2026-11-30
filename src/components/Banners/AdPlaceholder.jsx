import React, { useEffect, useRef } from 'react';

export default function AdPlaceholder({ tipo = 'sidebar' }) {
  const pushed = useRef(false);

  useEffect(() => {
    if (pushed.current) return;
    try {
      if (typeof window !== 'undefined') {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
        pushed.current = true;
      }
    } catch {
      // Adblocker ou script ainda carregando
    }
  }, []);

  if (tipo === 'footer') {
    return (
      <aside
        aria-label="Espaço publicitário de rodapé"
        className="w-full max-w-4xl mx-auto min-h-[90px] my-8 bg-surface/60 border border-surface-subtle rounded-lg p-2 flex flex-col items-center justify-center overflow-hidden"
      >
        <span className="text-[10px] uppercase tracking-widest text-ink-muted mb-1 select-none">
          Publicidade
        </span>
        <ins
          className="adsbygoogle block w-full min-h-[90px]"
          style={{ display: 'block' }}
          data-ad-client="ca-pub-9108511478177332"
          data-ad-format="horizontal"
          data-full-width-responsive="true"
        />
      </aside>
    );
  }

  return (
    <aside
      aria-label="Espaço publicitário lateral"
      className="w-full max-w-[300px] mx-auto min-h-[250px] md:min-h-[600px] bg-surface/60 border border-surface-subtle rounded-lg p-2 flex flex-col items-center justify-start overflow-hidden"
    >
      <span className="text-[10px] uppercase tracking-widest text-ink-muted mb-2 select-none">
        Publicidade
      </span>
      <ins
        className="adsbygoogle block w-full min-h-[240px] md:min-h-[580px]"
        style={{ display: 'block' }}
        data-ad-client="ca-pub-9108511478177332"
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}
