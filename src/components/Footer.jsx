import { Heart, Share2, Terminal } from 'lucide-react';
import { COLLEGE_INFO } from '../data/departmentData';

export default function Footer({ onShareSite, onUnlockEasterEgg }) {
  return (
    <footer className="border-t border-subtle bg-surface/60">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-strong bg-canvas p-5 sm:p-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-brand">
            </p>
            <h3 className="mt-1 font-display text-lg font-semibold text-ink">
              Понравился сайт? Скинь одногруппникам в чат
            </h3>
            <p className="mt-1 text-xs text-secondary sm:text-sm">
              Пусть тоже соберут свой PNG-бейдж в тесте и найдут секретный режим.
            </p>
          </div>
          <button
            type="button"
            onClick={onShareSite}
            className="inline-flex items-center gap-2 rounded-xl bg-ink px-5 py-3 text-sm font-semibold text-canvas transition-transform hover:-translate-y-0.5"
          >
            <Share2 className="h-4 w-4" aria-hidden="true" />
            Поделиться сайтом
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-muted">
          <div className="space-y-1">
            <p className="font-semibold text-ink">
              {COLLEGE_INFO.departmentName} — {COLLEGE_INFO.collegeName}
            </p>
            <p>
              {COLLEGE_INFO.city}, {COLLEGE_INFO.addressMain} • {COLLEGE_INFO.phoneHotline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onUnlockEasterEgg}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted transition-colors hover:text-emerald-500"
              title="Или набери Konami-код: ↑↑↓↓←→←→BA"
            >
              <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
              /session (пасхалка)
            </button>
            <span className="inline-flex items-center gap-1 font-mono text-[11px]">
              Сделано для студентов <Heart className="h-3 w-3 text-rose-500" aria-hidden="true" /> 2026
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}