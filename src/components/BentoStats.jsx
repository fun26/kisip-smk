import { ArrowUpRight, Cpu, Layers } from 'lucide-react';
import SpotlightCard from './SpotlightCard';
import { BENTO_STATS, COLLEGE_INFO } from '../data/departmentData';

const TECH_TAGS = [
  'TypeScript',
  'React',
  'Python',
  'PyTorch',
  'PostgreSQL',
  'Docker',
  'Linux',
  'SIEM / OWASP',
  'LLM & RAG',
  'BI-аналитика',
  'Node.js',
  'Git & CI/CD',
];

export default function BentoStats() {
  return (
    <section aria-labelledby="stats-heading" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-muted">
          </p>
          <h2
            id="stats-heading"
            className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
          >
            Не витрина отчётов, а рабочая IT-среда
          </h2>
        </div>
        <a
          href={COLLEGE_INFO.links.apply}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-brand hover:underline"
        >
          Подать заявку в СМК
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
        {BENTO_STATS.map((stat, idx) => (
          <SpotlightCard
            key={stat.id}
            spotColor={`${stat.accent}24`}
            className={`p-6 ${
              idx === 0 || idx === 3 ? 'md:col-span-6 lg:col-span-4' : 'md:col-span-6 lg:col-span-2'
            }`}
          >
            <div className="flex h-full flex-col justify-between gap-4">
              <div className="flex items-center justify-between">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: stat.accent }}
                />
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                  0{idx + 1}
                </span>
              </div>
              <div>
                <div className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                  {stat.value}
                  {stat.suffix && (
                    <span className="ml-1 text-base font-medium text-muted">
                      {stat.suffix}
                    </span>
                  )}
                </div>
                <p className="mt-1.5 text-sm font-semibold text-ink">{stat.label}</p>
                <p className="mt-1 text-xs leading-relaxed text-secondary">{stat.detail}</p>
              </div>
            </div>
          </SpotlightCard>
        ))}

        <SpotlightCard
          spotColor="rgba(59, 130, 246, 0.16)"
          className="p-6 md:col-span-7"
        >
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted">
            <Cpu className="h-4 w-4 text-brand" aria-hidden="true" />
            Реальный стек, который студенты трогают руками
          </div>
          <p className="mt-2 text-sm text-secondary">
            Никакого устаревшего Pascal в вакууме — все 4 трека заточены под инструменты,
            которые прямо сейчас просят на технических собеседованиях.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {TECH_TAGS.map((tag) => (
              <span
                key={tag}
                className="rounded-lg border border-subtle bg-elevated px-2.5 py-1 font-mono text-xs text-ink"
              >
                {tag}
              </span>
            ))}
          </div>
        </SpotlightCard>

        <SpotlightCard
          spotColor="rgba(245, 158, 11, 0.18)"
          className="flex flex-col justify-between p-6 md:col-span-5"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-amber-500">
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                ПАРТНЁРСТВО
              </span>
              <span className="font-mono text-[11px] text-muted">СМК × IThub</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold text-ink">
              Бизнес-ориентированное обучение в Ставрополе
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-secondary">
              Совместная программа с Международной Академией IThub объединяет
              государственный диплом СПО и практику создания коммерческих веб- и AI-продуктов.
            </p>
          </div>
          <a
            href="#programs"
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-amber-500 hover:underline"
          >
            Сравнить все 4 трека
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </SpotlightCard>
      </div>
    </section>
  );
}