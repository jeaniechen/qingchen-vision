import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loadProjects } from '../utils/storage';
import { CANVAS_PRESETS } from '../config/presets';
import type { Project } from '../types/project';

export default function HomePage() {
  const navigate = useNavigate();
  const [projects] = useState<Project[]>(() => loadProjects());

  const handleCreate = (presetKey: string) => {
    const id = Date.now().toString(36);
    navigate(`/editor/${id}`, { state: { preset: presetKey } });
  };

  const handleOpen = (project: Project) => {
    navigate(`/editor/${project.id}`);
  };

  return (
    <div className="h-full flex flex-col bg-[var(--qc-bg-canvas)] text-[var(--qc-text-primary)] overflow-hidden">
      <header className="flex items-center justify-between px-6 py-4 border-b border-[var(--qc-border)] shrink-0 bg-[var(--qc-bg-panel)]">
        <h1 className="text-xl font-semibold tracking-tight text-[var(--qc-text-primary)]">清橙视觉</h1>
        <button
          onClick={() => navigate(`/editor/${Date.now().toString(36)}`, { state: { preset: 'xhs-cover' } })}
          className="px-4 py-2 bg-[var(--qc-accent)] hover:bg-[var(--qc-accent-hover)] text-white rounded-lg text-sm font-medium transition-colors cursor-pointer"
        >
          新建画布
        </button>
      </header>

      <main className="flex-1 overflow-y-auto p-6">
        {/* 最近项目 */}
        {projects.length > 0 && (
          <section className="mb-8">
            <h2 className="text-sm text-[var(--qc-text-muted)] font-medium mb-4 uppercase tracking-wider">最近项目</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {projects.map((p) => (
                <button
                  key={p.id}
                  onClick={() => handleOpen(p)}
                  className="text-left p-4 rounded-xl bg-[var(--qc-bg-panel)] hover:bg-[var(--qc-bg-hover)] border border-[var(--qc-border)] transition-colors cursor-pointer group shadow-[var(--qc-shadow-card)]"
                >
                  <div
                    className="w-full aspect-square rounded-lg mb-3 border border-[var(--qc-border)] flex items-center justify-center text-2xl"
                    style={{ backgroundColor: p.canvas.backgroundColor }}
                  >
                    {p.elements.length === 0 && <span className="text-4xl opacity-20 text-[var(--qc-text-dim)]">+</span>}
                  </div>
                  <p className="text-sm font-medium truncate text-[var(--qc-text-primary)]">{p.name}</p>
                  <p className="text-xs text-[var(--qc-text-muted)] mt-1">
                    {p.canvas.width}×{p.canvas.height} · {p.elements.length} 个元素
                  </p>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* 快速开始 */}
        <section>
          <h2 className="text-sm text-[var(--qc-text-muted)] font-medium mb-4 uppercase tracking-wider">快速开始</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {Object.entries(CANVAS_PRESETS).map(([key, p]) => (
              <button
                key={key}
                onClick={() => handleCreate(key)}
                className="flex flex-col items-center justify-center p-4 rounded-xl bg-[var(--qc-bg-panel)] hover:bg-[var(--qc-bg-hover)] border border-[var(--qc-border)] hover:border-[var(--qc-accent)]/30 transition-colors cursor-pointer shadow-[var(--qc-shadow-card)]"
              >
                <span className="text-2xl mb-2">{p.icon}</span>
                <span className="text-sm font-medium text-[var(--qc-text-primary)]">{p.label}</span>
                <span className="text-xs text-[var(--qc-text-muted)] mt-1">{p.width}×{p.height}</span>
              </button>
            ))}
          </div>
        </section>
      </main>

      {/* 提示 */}
      {projects.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center">
            <div className="text-4xl mb-4 text-[var(--qc-text-dim)]">+</div>
            <p className="text-[var(--qc-text-muted)] text-sm">选择上方预设尺寸开始创作</p>
          </div>
        </div>
      )}
    </div>
  );
}
