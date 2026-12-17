import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Command, Moon, Search, Sparkles, Terminal, Users } from 'lucide-react';
import { COLLEGE_INFO, PROJECTS, TEAM, TRACKS } from '../data/departmentData';

export default function CommandPalette({
  isOpen,
  onClose,
  onSelectTrack,
  onToggleTheme,
  onOpenSession,
}) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);

  const items = useMemo(() => {
    const commands = [
      {
        id: 'cmd-quiz',
        group: 'Команды',
        title: '/quiz — Пройти тест трека и получить PNG-бейдж',
        subtitle: 'Интерактив • 45 секунд',
        icon: Sparkles,
        action: () => {
          window.location.hash = '#quiz';
        },
      },
      {
        id: 'cmd-session',
        group: 'Команды',
        title: '/session — Открыть секретный «Режим Сессии»',
        subtitle: 'Пасхалка • Pomodoro и мини-терминал',
        icon: Terminal,
        action: () => onOpenSession(),
      },
      {
        id: 'cmd-theme',
        group: 'Команды',
        title: '/theme — Переключить светлую / тёмную тему',
        subtitle: 'Blueprint Paper / Obsidian Terminal',
        icon: Moon,
        action: () => onToggleTheme(),
      },
      {
        id: 'cmd-schedule',
        group: 'Быстрые ссылки',
        title: 'Расписание и портал студента СМК',
        subtitle: 'stavmk.ru/student',
        icon: Command,
        action: () => window.open(COLLEGE_INFO.links.schedule, '_blank', 'noopener,noreferrer'),
      },
    ];

    const trackItems = TRACKS.map((t) => ({
      id: `track-${t.id}`,
      group: 'Направления',
      title: `${t.code} — ${t.title}`,
      subtitle: t.qualification,
      icon: ArrowRight,
      action: () => onSelectTrack(t.id),
    }));

    const teamItems = TEAM.map((m) => ({
      id: `team-${m.id}`,
      group: 'Команда',
      title: m.name,
      subtitle: m.role,
      icon: Users,
      action: () => {
        window.location.hash = '#team';
      },
    }));

    const projectItems = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Проекты',
      title: `${p.title} (${p.code})`,
      subtitle: p.subtitle,
      icon: ArrowRight,
      action: () => {
        window.location.hash = '#projects';
      },
    }));

    const all = [...commands, ...trackItems, ...teamItems, ...projectItems];
    const q = query.trim().toLowerCase();
    if (!q) return all.slice(0, 9);

    return all.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [query, onOpenSession, onSelectTrack, onToggleTheme]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (items.length ? (prev + 1) % items.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) => (items.length ? (prev - 1 + items.length) % items.length : 0));
      } else if (e.key === 'Enter' && items[activeIndex]) {
        e.preventDefault();
        items[activeIndex].action();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, items, activeIndex, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Командная палитра поиска"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/65 px-4 pt-[12vh] backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-fade-up w-full max-w-xl overflow-hidden rounded-2xl border border-strong bg-surface shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-subtle px-4 py-3.5">
          <Search className="h-4 w-4 text-muted" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ищи 09.02.07, IThub, Эрешова или введи /session..."
            className="w-full bg-transparent text-sm text-ink placeholder:text-muted focus:outline-none"
          />
          <kbd className="rounded border border-subtle bg-elevated px-1.5 py-0.5 font-mono text-[10px] text-muted">
            ESC
          </kbd>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {items.length === 0 ? (
            <p className="px-4 py-8 text-center text-sm text-muted">
              Ничего не нашлось. Попробуй команды <code className="text-ink">/session</code>,{' '}
              <code className="text-ink">/quiz</code> или <code className="text-ink">/theme</code>.
            </p>
          ) : (
            items.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    item.action();
                    onClose();
                  }}
                  className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                    isSelected ? 'bg-elevated text-ink' : 'text-secondary hover:bg-elevated/60'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <Icon className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-ink">{item.title}</p>
                      <p className="truncate text-xs text-muted">{item.subtitle}</p>
                    </div>
                  </div>
                  <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-muted">
                    {item.group}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-subtle bg-canvas/70 px-4 py-2 font-mono text-[10px] text-muted">
          <span>↑↓ навигация • Enter выбрать</span>
          <span>Blueprint OS Command Palette</span>
        </div>
      </div>
    </div>
  );
}