import { useEffect, useState } from 'react';
import { ArrowUpRight, Filter, Layers, X } from 'lucide-react';
import SpotlightCard from './SpotlightCard';
import { PROJECTS, TRACKS } from '../data/departmentData';

const FILTERS = [
  { id: 'all', label: 'Все проекты' },
  ...TRACKS.map((t) => ({ id: t.id, label: t.code })),
];

export default function ProjectsShowcase() {
  const [filter, setFilter] = useState('all');
  const [activeProject, setActiveProject] = useState(null);

  const visibleProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.trackId === filter);

  const getTrack = (trackId) => TRACKS.find((t) => t.id === trackId) || TRACKS[0];

  useEffect(() => {
    if (!activeProject) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProject]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto max-w-7xl border-t border-subtle px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-muted">
          </p>
          <h2
            id="projects-heading"
            className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink sm:text-4xl"
          >
            Прототипы, которые реально работают
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-secondary sm:text-base">
            Кликай по любой карточке, чтобы открыть разбор кейса: бизнес-задача, архитектура решения и стек.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Фильтр проектов">
          <Filter className="mr-1 h-3.5 w-3.5 text-muted" aria-hidden="true" />
          {FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors ${
                filter === item.id
                  ? 'border-strong bg-ink text-canvas'
                  : 'border-subtle bg-surface text-secondary hover:border-strong hover:text-ink'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map((project) => {
          const track = getTrack(project.trackId);
          return (
            <SpotlightCard
              key={project.id}
              spotColor={track.spotRgba}
              className="group flex flex-col justify-between p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="rounded-md px-2 py-0.5 font-mono text-[11px] font-semibold text-white"
                    style={{ backgroundColor: track.accent }}
                  >
                    {project.code}
                  </span>
                  <span className="font-mono text-xs text-muted">{project.year}</span>
                </div>

                <h3 className="mt-4 font-display text-lg font-semibold text-ink">
                  {project.title}
                </h3>
                <p className="mt-1.5 text-sm text-secondary">{project.subtitle}</p>

                <div className="mt-4 rounded-xl border border-subtle bg-canvas/75 px-3 py-2 font-mono text-[11px] text-ink">
                  {project.metrics}
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-subtle bg-elevated px-2 py-0.5 font-mono text-[11px] text-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-subtle pt-4">
                <span className="text-xs text-muted">{project.authors}</span>
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-ink transition-colors hover:text-brand"
                >
                  Разбор кейса
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </SpotlightCard>
          );
        })}
      </div>

      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-modal-title"
          onClick={() => setActiveProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-fade-up w-full max-w-2xl rounded-2xl border border-strong bg-surface p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span
                    className="rounded-md px-2.5 py-0.5 font-mono text-xs font-semibold text-white"
                    style={{ backgroundColor: getTrack(activeProject.trackId).accent }}
                  >
                    {activeProject.code}
                  </span>
                  <span className="font-mono text-xs text-muted">
                    {activeProject.authors} • {activeProject.year}
                  </span>
                </div>
                <h3
                  id="case-modal-title"
                  className="mt-3 font-display text-2xl font-semibold text-ink"
                >
                  {activeProject.title}
                </h3>
                <p className="mt-1 text-sm text-secondary">{activeProject.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Закрыть окно проекта"
                className="rounded-xl border border-subtle bg-elevated p-2 text-secondary transition-colors hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-4">
              <div className="rounded-xl border border-subtle bg-canvas/80 p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  Задача
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink">
                  {activeProject.problem}
                </p>
              </div>

              <div className="rounded-xl border border-subtle bg-canvas/80 p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  Инженерное решение
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink">
                  {activeProject.solution}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-subtle bg-elevated/70 px-4 py-3">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-ink">
                  <Layers className="h-4 w-4 text-brand" aria-hidden="true" />
                  {activeProject.metrics}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {activeProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-subtle bg-surface px-2 py-0.5 font-mono text-[11px] text-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}