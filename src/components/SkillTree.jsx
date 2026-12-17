import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Code2, FolderKanban, Sparkles } from 'lucide-react';
import SpotlightCard from './SpotlightCard';
import { TRACKS } from '../data/departmentData';

export default function SkillTree({ activeTrackId, onSelectTrack }) {
  const [selectedStageIdx, setSelectedStageIdx] = useState(0);

  const track = TRACKS.find((t) => t.id === activeTrackId) || TRACKS[0];
  const nodes = track.skillTree;
  const activeNode = nodes[selectedStageIdx] || nodes[0];

  useEffect(() => {
    setSelectedStageIdx(0);
  }, [activeTrackId]);

  return (
    <section
      id="skill-tree"
      aria-labelledby="skill-tree-heading"
      className="mx-auto max-w-7xl border-t border-subtle px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-muted">
          </p>
          <h2
            id="skill-tree-heading"
            className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink sm:text-4xl"
          >
            Как ты прокачиваешься от 1 к 4 курсу
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-secondary sm:text-base">
            Выбери направление и кликай по узлам прогрессии — внутри реальный стек,
            объём практики и главный проект каждого года.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-subtle bg-surface px-3 py-1 font-mono text-xs text-secondary">
          <Sparkles className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
          LVL 01 → LVL 04
        </span>
      </div>

      <div
        role="tablist"
        aria-label="Выбор направления для карты навыков"
        className="mb-8 flex flex-wrap gap-2"
      >
        {TRACKS.map((item) => {
          const isCurrent = item.id === track.id;
          return (
            <button
              key={item.id}
              role="tab"
              type="button"
              aria-selected={isCurrent}
              onClick={() => onSelectTrack(item.id, false)}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition-all sm:text-sm ${
                isCurrent
                  ? 'border-strong bg-surface text-ink shadow-sm'
                  : 'border-subtle bg-transparent text-secondary hover:border-strong hover:text-ink'
              }`}
              style={isCurrent ? { boxShadow: `0 0 0 1px ${item.accent}66` } : undefined}
            >
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: item.accent }}
              />
              <span className="font-mono">{item.code}</span>
              <span className="hidden sm:inline text-secondary font-normal">
                {item.shortLabel}
              </span>
            </button>
          );
        })}
      </div>

      <div className="relative mb-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-6 right-6 top-7 hidden h-0.5 bg-elevated lg:block"
        >
          <div
            className="h-full transition-all duration-300"
            style={{
              width: `${(selectedStageIdx / (nodes.length - 1)) * 100}%`,
              backgroundColor: track.accent,
            }}
          />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {nodes.map((node, index) => {
            const isSelected = index === selectedStageIdx;
            const isUnlocked = index <= selectedStageIdx;

            return (
              <button
                key={node.course}
                type="button"
                onClick={() => setSelectedStageIdx(index)}
                className={`group relative rounded-2xl border p-4 text-left transition-all ${
                  isSelected
                    ? 'border-strong bg-surface shadow-sm'
                    : 'border-subtle bg-surface/60 hover:border-strong hover:bg-surface'
                }`}
                style={
                  isSelected
                    ? { borderColor: track.accent }
                    : undefined
                }
              >
                <div className="flex items-center justify-between">
                  <span
                    className="inline-flex h-7 w-7 items-center justify-center rounded-lg font-mono text-xs font-bold transition-colors"
                    style={{
                      backgroundColor: isUnlocked ? track.accent : 'var(--bg-elevated)',
                      color: isUnlocked ? '#FFFFFF' : 'var(--text-muted)',
                    }}
                  >
                    0{index + 1}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                    {node.course}
                  </span>
                </div>

                <p className="mt-3 font-mono text-[11px] text-secondary">{node.stage}</p>
                <h3 className="mt-1 text-sm font-semibold leading-snug text-ink">
                  {node.title}
                </h3>
              </button>
            );
          })}
        </div>
      </div>

      <SpotlightCard
        spotColor={track.spotRgba}
        className="p-6 sm:p-8"
      >
        <div
          key={`${track.id}-${selectedStageIdx}`}
          className="animate-fade-up grid grid-cols-1 gap-8 lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className="rounded-lg px-2.5 py-1 font-mono text-xs font-semibold text-white"
                style={{ backgroundColor: track.accent }}
              >
                {activeNode.course} // {track.code}
              </span>
              <span className="rounded-lg border border-subtle bg-elevated px-2.5 py-1 font-mono text-xs text-secondary">
                {activeNode.hours}
              </span>
            </div>

            <h3 className="mt-4 font-display text-xl font-semibold text-ink sm:text-2xl">
              {activeNode.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-secondary sm:text-base">
              {activeNode.desc}
            </p>

            <div className="mt-6">
              <p className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted">
                <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                Инструменты и стек этапа
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {activeNode.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-lg border border-subtle bg-elevated px-3 py-1 font-mono text-xs font-medium text-ink"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6 rounded-xl border border-subtle bg-canvas/80 p-5 lg:col-span-5">
            <div>
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-muted">
                <FolderKanban
                  className="h-4 w-4"
                  style={{ color: track.accent }}
                  aria-hidden="true"
                />
                Босс-проект этапа в портфолио
              </div>
              <p className="mt-3 text-base font-semibold leading-snug text-ink">
                {activeNode.project}
              </p>
              <p className="mt-2 text-xs text-secondary">
                Лаборатория: <strong className="text-ink">{track.lab}</strong>
              </p>
            </div>

            <div className="flex items-center justify-between border-t border-subtle pt-4">
              <button
                type="button"
                disabled={selectedStageIdx === 0}
                onClick={() => setSelectedStageIdx((prev) => Math.max(0, prev - 1))}
                className="inline-flex items-center gap-1 rounded-lg border border-subtle bg-surface px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-strong disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                Назад
              </button>

              <span className="font-mono text-xs text-muted">
                Этап {selectedStageIdx + 1} из {nodes.length}
              </span>

              <button
                type="button"
                disabled={selectedStageIdx === nodes.length - 1}
                onClick={() =>
                  setSelectedStageIdx((prev) => Math.min(nodes.length - 1, prev + 1))
                }
                className="inline-flex items-center gap-1 rounded-lg border border-subtle bg-surface px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-strong disabled:cursor-not-allowed disabled:opacity-40"
              >
                Дальше
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </SpotlightCard>
    </section>
  );
}