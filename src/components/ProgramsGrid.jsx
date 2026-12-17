import { ArrowRight, CheckCircle2, Clock, GraduationCap, MapPin } from 'lucide-react';
import SpotlightCard from './SpotlightCard';
import { TRACKS } from '../data/departmentData';

export default function ProgramsGrid({ activeTrackId, onSelectTrack }) {
  return (
    <section
      id="programs"
      aria-labelledby="programs-heading"
      className="mx-auto max-w-7xl border-t border-subtle px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-muted">
          </p>
          <h2
            id="programs-heading"
            className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink sm:text-4xl"
          >
            Четыре траектории входа в IT
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-secondary sm:text-base">
            От классической инженерной разработки и бюджетных мест до искусственного интеллекта,
            кибербезопасности из ТОП-50 и продуктовых бизнес-ролей IThub Stavropol.
          </p>
        </div>
        <span className="rounded-xl border border-subtle bg-surface px-3.5 py-2 font-mono text-xs text-secondary">
          Очно • После 9 и 11 класса
        </span>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {TRACKS.map((track) => {
          const isSelected = activeTrackId === track.id;

          return (
            <SpotlightCard
              key={track.id}
              spotColor={track.spotRgba}
              className={`flex flex-col justify-between p-6 sm:p-7 ${
                isSelected ? 'ring-1 ring-inset ring-brand/60' : ''
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="inline-flex items-center rounded-lg px-2.5 py-1 font-mono text-xs font-semibold text-white"
                      style={{ backgroundColor: track.accent }}
                    >
                      {track.code}
                    </span>
                    <span className="rounded-lg border border-subtle bg-elevated px-2.5 py-1 font-mono text-[11px] font-medium text-ink">
                      {track.badgeText}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {track.lab}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-semibold leading-snug text-ink sm:text-xl">
                  {track.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-secondary">
                  {track.tagline}
                </p>

                <div className="mt-5 grid grid-cols-1 gap-2.5 rounded-xl border border-subtle bg-canvas/70 p-3.5 sm:grid-cols-2">
                  <div className="flex items-start gap-2">
                    <GraduationCap
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{ color: track.accent }}
                      aria-hidden="true"
                    />
                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-wider text-muted">
                        Квалификация
                      </span>
                      <span className="text-xs font-medium text-ink">{track.qualification}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Clock
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{ color: track.accent }}
                      aria-hidden="true"
                    />
                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-wider text-muted">
                        Формат и срок
                      </span>
                      <span className="text-xs font-medium text-ink">{track.duration}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                    Кем выходят студенты
                  </p>
                  <ul className="mt-2.5 space-y-1.5">
                    {track.outcomes.map((role) => (
                      <li key={role} className="flex items-center gap-2 text-sm text-ink">
                        <CheckCircle2
                          className="h-4 w-4 shrink-0"
                          style={{ color: track.accent }}
                          aria-hidden="true"
                        />
                        <span>{role}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {track.stack.map((tech) => (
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
                <span className="text-xs text-muted">{track.format}</span>
                <button
                  type="button"
                  onClick={() => onSelectTrack(track.id)}
                  className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:bg-elevated"
                >
                  Открыть RPG-карту
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </SpotlightCard>
          );
        })}
      </div>
    </section>
  );
}