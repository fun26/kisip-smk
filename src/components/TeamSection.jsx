import { useState } from 'react';
import { BookOpen, Clock, Search, Users } from 'lucide-react';
import SpotlightCard from './SpotlightCard';
import { TEAM, TRACKS } from '../data/departmentData';

export default function TeamSection() {
  const [query, setQuery] = useState('');

  const getTrack = (trackId) => TRACKS.find((t) => t.id === trackId) || TRACKS[0];

  const filtered = TEAM.filter((member) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      member.name.toLowerCase().includes(q) ||
      member.role.toLowerCase().includes(q) ||
      member.diplomaTopics.toLowerCase().includes(q) ||
      member.tags.some((t) => t.toLowerCase().includes(q))
    );
  });

  return (
    <section
      id="team"
      aria-labelledby="team-heading"
      className="mx-auto max-w-7xl border-t border-subtle px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-muted">
          </p>
          <h2
            id="team-heading"
            className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink sm:text-4xl"
          >
            Наставники, с которыми делают дипломы
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-secondary sm:text-base">
            Сразу видно специализацию, стек, с чем приходить на курсовую или ВКР и когда найти на консультации.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Поиск по ФИО, Python, ИБ..."
            aria-label="Поиск преподавателя или направления"
            className="w-full rounded-xl border border-subtle bg-surface py-2 pl-9 pr-3 text-sm text-ink placeholder:text-muted focus:border-brand focus:outline-none"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-subtle bg-surface p-8 text-center">
          <Users className="mx-auto h-6 w-6 text-muted" aria-hidden="true" />
          <p className="mt-2 text-sm text-secondary">
            По запросу «{query}» никого не найдено. Попробуй ввести «Python», «ИБ» или «IThub».
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((member) => {
            const track = getTrack(member.trackId);
            return (
              <SpotlightCard
                key={member.id}
                spotColor={track.spotRgba}
                className="flex flex-col justify-between p-6"
              >
                <div>
                  <div className="flex items-start gap-3.5">
                    <div
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl font-display text-sm font-bold text-white"
                      style={{ backgroundColor: track.accent }}
                    >
                      {member.initials}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-base font-semibold leading-snug text-ink">
                        {member.name}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-secondary">
                        {member.role}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {member.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-subtle bg-elevated px-2 py-0.5 font-mono text-[11px] text-ink"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 rounded-xl border border-subtle bg-canvas/80 p-3.5">
                    <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted">
                      <BookOpen className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                      С чем приходить на диплом / проект
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink">
                      {member.diplomaTopics}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-2 border-t border-subtle pt-3 font-mono text-[11px] text-muted">
                  <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{member.consult}</span>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      )}
    </section>
  );
}