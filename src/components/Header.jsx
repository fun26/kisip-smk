import { useRef, useState } from 'react';
import { Menu, Moon, Search, Sun, Terminal, X } from 'lucide-react';
import { ROLES } from '../data/departmentData';

const NAV_LINKS = [
  { label: 'Направления', href: '#programs' },
  { label: 'RPG-карта', href: '#skill-tree' },
  { label: 'Тест трека', href: '#quiz' },
  { label: 'Проекты', href: '#projects' },
  { label: 'Команда', href: '#team' },
];

export default function Header({
  activeRole,
  onRoleChange,
  theme,
  onToggleTheme,
  onOpenPalette,
  onUnlockEasterEgg,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const logoClicks = useRef({ count: 0, timer: null });

  const handleLogoClick = (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });

    logoClicks.current.count += 1;
    clearTimeout(logoClicks.current.timer);

    if (logoClicks.current.count >= 5) {
      logoClicks.current.count = 0;
      onUnlockEasterEgg();
      return;
    }

    logoClicks.current.timer = setTimeout(() => {
      logoClicks.current.count = 0;
    }, 1800);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-subtle bg-canvas/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          onClick={handleLogoClick}
          title="Кафедра ИСиП × СМК (подсказка: попробуй кликнуть 5 раз)"
          className="group flex items-center gap-2.5 shrink-0"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-strong bg-surface font-mono text-xs font-semibold text-brand transition-transform duration-200 group-hover:scale-105">
            <Terminal className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="leading-tight">
            <span className="block font-display text-sm font-semibold tracking-tight text-ink">
              КИСиП <span className="text-brand">×</span> СМК
            </span>
            <span className="block font-mono text-[10px] uppercase tracking-wider text-muted">
              Stavropol IT Dept
            </span>
          </div>
        </a>

        <nav aria-label="Основная навигация" className="hidden xl:flex items-center gap-1">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-secondary transition-colors hover:bg-elevated hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div
          role="tablist"
          aria-label="Выберите вашу роль"
          className="hidden md:flex items-center rounded-xl border border-subtle bg-surface p-1"
        >
          {ROLES.map((role) => {
            const isActive = activeRole === role.id;
            return (
              <button
                key={role.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => onRoleChange(role.id)}
                className={`rounded-lg px-3 py-1 text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-ink text-canvas shadow-sm'
                    : 'text-secondary hover:text-ink'
                }`}
              >
                {role.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Открыть быстрый поиск (Ctrl+K)"
            className="flex items-center gap-2 rounded-xl border border-subtle bg-surface px-2.5 py-1.5 text-xs text-secondary transition-colors hover:border-strong hover:text-ink"
          >
            <Search className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Поиск</span>
            <kbd className="hidden sm:inline-flex items-center rounded border border-subtle bg-elevated px-1.5 py-0.5 font-mono text-[10px] text-muted">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему'}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-subtle bg-surface text-secondary transition-colors hover:border-strong hover:text-ink"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-subtle bg-surface text-secondary transition-colors hover:border-strong hover:text-ink xl:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-subtle bg-surface px-4 pb-5 pt-3 xl:hidden">
          <div className="mb-3 md:hidden">
            <p className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-muted">
              Режим просмотра
            </p>
            <div className="grid grid-cols-3 gap-1 rounded-xl border border-subtle bg-canvas p-1">
              {ROLES.map((role) => (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => {
                    onRoleChange(role.id);
                    setMobileOpen(false);
                  }}
                  className={`rounded-lg py-1.5 text-xs font-medium transition-colors ${
                    activeRole === role.id
                      ? 'bg-ink text-canvas'
                      : 'text-secondary hover:text-ink'
                  }`}
                >
                  {role.label}
                </button>
              ))}
            </div>
          </div>

          <nav className="grid gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-elevated"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#student-hub"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2.5 text-sm font-medium text-brand transition-colors hover:bg-elevated"
            >
              Студенческий хаб и контакты →
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}