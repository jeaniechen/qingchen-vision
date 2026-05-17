import { useState } from 'react';
import PropertyPanel from '../panels/PropertyPanel';
import LayerPanel from '../panels/LayerPanel';
import PalettePanel from '../panels/PalettePanel';

type TabId = 'properties' | 'layers' | 'palette';

const TABS: { id: TabId; label: string }[] = [
  { id: 'properties', label: '属性' },
  { id: 'layers', label: '图层' },
  { id: 'palette', label: '调色板' },
];

export default function RightPanel() {
  const [tab, setTab] = useState<TabId>('properties');

  return (
    <aside className="w-64 bg-[var(--qc-bg-panel)] border-l border-[var(--qc-border)] flex flex-col shrink-0 overflow-hidden select-none">
      <div className="flex border-b border-[var(--qc-border)]">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`flex-1 py-2 text-xs font-medium transition-colors cursor-pointer ${
              tab === t.id
                ? 'text-[var(--qc-accent)] border-b-2 border-[var(--qc-accent)]'
                : 'text-[var(--qc-text-muted)] hover:text-[var(--qc-text-primary)]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto p-3">
        {tab === 'properties' && <PropertyPanel />}
        {tab === 'layers' && <LayerPanel />}
        {tab === 'palette' && <PalettePanel />}
      </div>
    </aside>
  );
}
