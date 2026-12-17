import { useEffect, useState } from 'react';
import { Coffee, Pause, Play, RotateCcw, Terminal, X } from 'lucide-react';

const INITIAL_LOGS = [
  'KISIP_OS v2.6 // СЕКРЕТНЫЙ РЕЖИМ СЕССИИ АКТИВИРОВАН',
  'Доступные команды: help, status, coffee, pass, clear, exit',
];

const COMMAND_RESPONSES = {
  help: 'Команды: [status] — статус сдачи лаб, [coffee] — буст кофеина, [pass] — прогноз на автомат, [clear] — очистить, [exit] — выйти.',
  status: 'BUILD PASSING: 0 критических хвостов, дедлайн близко, но ты успеваешь.',
  coffee: '☕ Эспрессо залит в стек. Скорость отладки кода +35% на ближайшие 25 минут.',
  pass: 'Анализ коммитов... Вероятность закрыть сессию на 5: 94.8% (главное — не пушить в main в 03:00).',
};

export default function SessionTerminal({ isOpen, onClose }) {
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [mode, setMode] = useState('focus'); // focus | break
  const [logs, setLogs] = useState(INITIAL_LOGS);
  const [cmd, setCmd] = useState('');

  useEffect(() => {
    if (!running) return undefined;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          setLogs((old) => [
            ...old,
            mode === 'focus'
              ? '✓ Спринт 25 мин завершён! Самое время сделать 5-минутный перерыв.'
              : '✓ Перерыв окончен. Возвращаемся к коду!',
          ]);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [running, mode]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const switchMode = (nextMode) => {
    setRunning(false);
    setMode(nextMode);
    setSecondsLeft(nextMode === 'focus' ? 25 * 60 : 5 * 60);
  };

  const handleCommand = (e) => {
    e.preventDefault();
    const cleaned = cmd.trim().toLowerCase();
    if (!cleaned) return;

    if (cleaned === 'clear') {
      setLogs(INITIAL_LOGS);
      setCmd('');
      return;
    }
    if (cleaned === 'exit') {
      setCmd('');
      onClose();
      return;
    }

    const answer =
      COMMAND_RESPONSES[cleaned] ||
      `Неизвестная команда «${cleaned}». Введи help для списка команд.`;

    setLogs((prev) => [...prev, `student@kisip:~$ ${cleaned}`, answer]);
    setCmd('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Секретный режим сессии"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-fade-up w-full max-w-xl overflow-hidden rounded-2xl border border-emerald-500/40 bg-[#0B0D0F] text-zinc-100 shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-white/10 bg-white/5 px-4 py-3">
          <div className="flex items-center gap-2 font-mono text-xs text-emerald-400">
            <Terminal className="h-4 w-4" aria-hidden="true" />
            <span>kisip-session-mode // easter egg</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть режим сессии"
            className="rounded-lg p-1 text-zinc-400 hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-black/50 p-4">
            <div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => switchMode('focus')}
                  className={`rounded-md px-2.5 py-1 font-mono text-[11px] ${
                    mode === 'focus'
                      ? 'bg-emerald-500 text-black font-semibold'
                      : 'bg-white/5 text-zinc-400 hover:text-white'
                  }`}
                >
                  ЛАБА 25:00
                </button>
                <button
                  type="button"
                  onClick={() => switchMode('break')}
                  className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-mono text-[11px] ${
                    mode === 'break'
                      ? 'bg-amber-500 text-black font-semibold'
                      : 'bg-white/5 text-zinc-400 hover:text-white'
                  }`}
                >
                  <Coffee className="h-3 w-3" />
                  КОФЕ 05:00
                </button>
              </div>
              <p className="mt-2 font-mono text-4xl font-bold tracking-wider text-white">
                {mins}:{secs}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setRunning((r) => !r)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2.5 font-mono text-xs font-semibold text-black hover:bg-emerald-400"
              >
                {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                {running ? 'Пауза' : 'Старт'}
              </button>
              <button
                type="button"
                onClick={() => switchMode(mode)}
                aria-label="Сбросить таймер"
                className="rounded-xl border border-white/15 p-2.5 text-zinc-300 hover:bg-white/10"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-4 h-44 overflow-y-auto rounded-xl border border-white/10 bg-black/70 p-3.5 font-mono text-xs leading-relaxed text-emerald-300/90">
            {logs.map((line, i) => (
              <p key={i} className={line.startsWith('student@') ? 'mt-2 text-zinc-400' : ''}>
                {line}
              </p>
            ))}
          </div>

          <form onSubmit={handleCommand} className="mt-3 flex items-center gap-2">
            <span className="font-mono text-xs text-emerald-400">student@kisip:~$</span>
            <input
              type="text"
              value={cmd}
              onChange={(e) => setCmd(e.target.value)}
              placeholder="введи pass, coffee или help..."
              className="flex-1 bg-transparent font-mono text-xs text-white placeholder:text-zinc-600 focus:outline-none"
            />
          </form>
        </div>
      </div>
    </div>
  );
}