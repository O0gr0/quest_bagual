import React, { useState, useEffect } from 'react';
import { CheckSquare, Square, RotateCcw } from 'lucide-react';

const STORAGE_KEY = 'questbagual_checklists';

function readAllChecklists() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export default function QuickChecklist({ storageId, title, subtitle, items = [] }) {
  const [checkedMap, setCheckedMap] = useState({});

  useEffect(() => {
    const all = readAllChecklists();
    setCheckedMap(all[storageId] || {});
  }, [storageId]);

  const toggleItem = (id) => {
    setCheckedMap((prev) => {
      const nextForGuide = { ...prev, [id]: !prev[id] };
      try {
        const all = readAllChecklists();
        all[storageId] = nextForGuide;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
      } catch {
        // Fallback em memoria se localStorage estiver bloqueado
      }
      return nextForGuide;
    });
  };

  const resetGuide = () => {
    setCheckedMap({});
    try {
      const all = readAllChecklists();
      delete all[storageId];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
    } catch {
      // Ignora erro de escrita
    }
  };

  const completedCount = items.filter((item) => checkedMap[item.id]).length;

  return (
    <section className="bg-surface border border-accent-500/40 rounded-xl p-5 my-6">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-4 border-b border-surface-subtle">
        <div>
          <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-accent-500">
            Checklist de Segundo Monitor • Salvo no Navegador
          </span>
          <h3 className="text-lg font-bold text-ink-primary mt-0.5">{title}</h3>
          {subtitle && <p className="text-xs text-ink-muted mt-0.5">{subtitle}</p>}
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-canvas text-accent-500 border border-accent-500/30">
            {completedCount}/{items.length} prontos
          </span>
          <button
            type="button"
            onClick={resetGuide}
            className="inline-flex items-center gap-1 text-xs text-ink-muted hover:text-ink-primary px-2 py-1 rounded bg-canvas hover:bg-surface-subtle transition-colors"
            title="Zerar marcações deste guia"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Limpar
          </button>
        </div>
      </div>

      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {items.map((item) => {
          const isDone = Boolean(checkedMap[item.id]);
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => toggleItem(item.id)}
                className={`w-full text-left p-3 rounded-lg border transition-colors flex items-start gap-3 ${
                  isDone
                    ? 'bg-accent-500/10 border-accent-500/50 text-ink-primary'
                    : 'bg-canvas/70 border-surface-subtle hover:border-brand-500/50 text-ink-body'
                }`}
              >
                {isDone ? (
                  <CheckSquare className="w-5 h-5 text-accent-500 shrink-0 mt-0.5" />
                ) : (
                  <Square className="w-5 h-5 text-ink-muted shrink-0 mt-0.5" />
                )}
                <div className="text-sm">
                  <span className={`font-semibold block ${isDone ? 'line-through text-ink-muted' : 'text-ink-primary'}`}>
                    {item.label}
                  </span>
                  {item.note && <span className="text-xs text-ink-muted block mt-0.5">{item.note}</span>}
                </div>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
