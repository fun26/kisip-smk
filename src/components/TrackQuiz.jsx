import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  Check,
  Download,
  RotateCcw,
  Share2,
  Sparkles,
  User,
} from 'lucide-react';
import SpotlightCard from './SpotlightCard';
import { ARCHETYPES, QUIZ_QUESTIONS, TRACKS } from '../data/departmentData';

function drawWrappedText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let currentY = y;

  for (let i = 0; i < words.length; i += 1) {
    const testLine = line ? `${line} ${words[i]}` : words[i];
    const { width } = ctx.measureText(testLine);
    if (width > maxWidth && line) {
      ctx.fillText(line, x, currentY);
      line = words[i];
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) {
    ctx.fillText(line, x, currentY);
  }
  return currentY + lineHeight;
}

function renderBadgeCanvas(canvas, { result, track, userName }) {
  if (!canvas || !result || !track) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const W = 1080;
  const H = 1350;
  canvas.width = W;
  canvas.height = H;

  ctx.fillStyle = '#09090B';
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.045)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= W; x += 54) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, H);
    ctx.stroke();
  }
  for (let y = 0; y <= H; y += 54) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }

  const glow = ctx.createRadialGradient(W * 0.85, H * 0.14, 20, W * 0.85, H * 0.14, 620);
  glow.addColorStop(0, `${track.accent}55`);
  glow.addColorStop(1, 'rgba(9, 9, 11, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.lineWidth = 2;
  ctx.strokeRect(48, 48, W - 96, H - 96);

  ctx.fillStyle = '#A1A1AA';
  ctx.font = '600 24px "JetBrains Mono", monospace';
  ctx.fillText('КИСиП × СМК // STAVROPOL IT PASS', 96, 128);

  ctx.fillStyle = track.accent;
  ctx.fillRect(96, 178, 250, 58);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 26px "JetBrains Mono", monospace';
  ctx.fillText(result.code, 124, 216);

  const displayName = (userName || '').trim() || 'БУДУЩИЙ РЕЗИДЕНТ КИСиП';
  ctx.fillStyle = '#71717A';
  ctx.font = '500 22px "JetBrains Mono", monospace';
  ctx.fillText('КАРТОЧКА РЕЗУЛЬТАТА ДЛЯ:', 96, 310);

  ctx.fillStyle = '#FAFAFA';
  ctx.font = '700 44px "Onest", system-ui, sans-serif';
  ctx.fillText(displayName.toUpperCase().slice(0, 26), 96, 370);

  ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
  ctx.fillRect(96, 415, W - 192, 2);

  ctx.fillStyle = track.accent;
  ctx.font = '600 26px "JetBrains Mono", monospace';
  ctx.fillText(`// ${result.archetype}`, 96, 485);

  ctx.fillStyle = '#FAFAFA';
  ctx.font = '700 62px "Unbounded", system-ui, sans-serif';
  const afterTitleY = drawWrappedText(ctx, result.title, 96, 565, W - 192, 76);

  ctx.fillStyle = '#A1A1AA';
  ctx.font = '400 30px "Onest", system-ui, sans-serif';
  const afterDescY = drawWrappedText(ctx, result.summary, 96, afterTitleY + 24, W - 192, 46);

  let perkY = Math.max(afterDescY + 32, 860);
  result.perks.forEach((perk) => {
    ctx.fillStyle = '#141419';
    ctx.fillRect(96, perkY, W - 192, 68);
    ctx.strokeStyle = `${track.accent}88`;
    ctx.lineWidth = 2;
    ctx.strokeRect(96, perkY, W - 192, 68);

    ctx.fillStyle = track.accent;
    ctx.fillRect(96, perkY, 8, 68);

    ctx.fillStyle = '#FAFAFA';
    ctx.font = '600 26px "Onest", system-ui, sans-serif';
    ctx.fillText(perk, 130, perkY + 43);
    perkY += 86;
  });

  ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
  ctx.fillRect(96, H - 180, W - 192, 2);

  ctx.fillStyle = '#FAFAFA';
  ctx.font = '600 24px "Onest", system-ui, sans-serif';
  ctx.fillText('Ставропольский многопрофильный колледж • пр-т Кулакова, д. 8 лит. А', 96, H - 128);
  ctx.fillStyle = '#71717A';
  ctx.font = '500 22px "JetBrains Mono", monospace';
  ctx.fillText('Пройди тест на сайте кафедры ИСиП и забери свой бейдж', 96, H - 88);
}

export default function TrackQuiz({ onSelectTrack, onNotify }) {
  const [step, setStep] = useState(0);
  const [scores, setScores] = useState({ isp: 0, ai: 0, sec: 0, ithub: 0 });
  const [winnerId, setWinnerId] = useState(null);
  const [userName, setUserName] = useState('');
  const [downloaded, setDownloaded] = useState(false);

  const canvasRef = useRef(null);

  const currentQuestion = QUIZ_QUESTIONS[step];
  const progress = winnerId
    ? 100
    : Math.round((step / QUIZ_QUESTIONS.length) * 100);

  const result = winnerId ? ARCHETYPES[winnerId] : null;
  const track = winnerId ? TRACKS.find((t) => t.id === winnerId) : null;

  useEffect(() => {
    if (winnerId && canvasRef.current) {
      renderBadgeCanvas(canvasRef.current, { result, track, userName });
    }
  }, [winnerId, result, track, userName]);

  const handleAnswer = (optionScores) => {
    const nextScores = { ...scores };
    Object.entries(optionScores).forEach(([key, val]) => {
      nextScores[key] = (nextScores[key] || 0) + val;
    });
    setScores(nextScores);

    if (step + 1 < QUIZ_QUESTIONS.length) {
      setStep((prev) => prev + 1);
    } else {
      const bestTrack = Object.entries(nextScores).sort((a, b) => b[1] - a[1])[0][0];
      setWinnerId(bestTrack);
    }
  };

  const handleReset = () => {
    setStep(0);
    setScores({ isp: 0, ai: 0, sec: 0, ithub: 0 });
    setWinnerId(null);
    setDownloaded(false);
  };

  const handleDownloadPng = () => {
    const canvas = canvasRef.current;
    if (!canvas || !result) return;
    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `kisip-smk-${result.trackId}-badge.png`;
    link.href = dataUrl;
    link.click();
    setDownloaded(true);
    onNotify('PNG-бейдж сохранён! Закидывай в чат группы или сторис.');
    setTimeout(() => setDownloaded(false), 2500);
  };

  const handleShareResult = async () => {
    if (!result) return;
    const shareText = `Я прошёл тест кафедры ИСиП (СМК Ставрополь) — мой IT-архетип: «${result.title}» (${result.code}). Проверь свой трек: ${window.location.href}`;
    try {
      await navigator.clipboard.writeText(shareText);
      onNotify('Текст результата и ссылка скопированы в буфер обмена!');
    } catch {
      onNotify('Скопируй ссылку из адресной строки и отправь друзьям!');
    }
  };

  return (
    <section
      id="quiz"
      aria-labelledby="quiz-heading"
      className="mx-auto max-w-7xl border-t border-subtle px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mb-8 max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-widest text-muted">
        </p>
        <h2
          id="quiz-heading"
          className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink sm:text-4xl"
        >
          Какой ты IT-боец кафедры?
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-secondary sm:text-base">
          4 жизненных сценария за 45 секунд. В финале — точный подбор направления и персональная
          PNG-карточка, которую можно скачать в один клик и скинуть друзьям.
        </p>
      </div>

      <SpotlightCard
        spotColor={track ? track.spotRgba : 'rgba(59, 130, 246, 0.14)'}
        className="p-6 sm:p-8"
      >
        <div className="mb-6 flex items-center justify-between gap-4">
          <span className="font-mono text-xs text-muted">
            {winnerId ? 'РЕЗУЛЬТАТ СФОРМИРОВАН' : `ВОПРОС ${currentQuestion.step}`}
          </span>
          <div className="h-1.5 flex-1 max-w-xs overflow-hidden rounded-full bg-elevated">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${progress}%`,
                backgroundColor: track ? track.accent : 'var(--accent-brand)',
              }}
            />
          </div>
        </div>

        {!winnerId ? (
          <div key={currentQuestion.id} className="animate-fade-up">
            <h3 className="font-display text-lg font-semibold leading-snug text-ink sm:text-2xl">
              {currentQuestion.question}
            </h3>

            <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2">
              {currentQuestion.options.map((opt) => (
                <button
                  key={opt.tag}
                  type="button"
                  onClick={() => handleAnswer(opt.scores)}
                  className="group flex items-start justify-between gap-3 rounded-xl border border-subtle bg-canvas/75 p-4 text-left transition-all hover:-translate-y-0.5 hover:border-strong hover:bg-elevated"
                >
                  <div>
                    <span className="inline-block rounded-md border border-subtle bg-surface px-2 py-0.5 font-mono text-[10px] font-semibold text-muted group-hover:text-brand">
                      {opt.tag}
                    </span>
                    <p className="mt-2 text-sm font-medium leading-relaxed text-ink">
                      {opt.label}
                    </p>
                  </div>
                  <ArrowRight
                    className="mt-1 h-4 w-4 shrink-0 text-muted transition-transform group-hover:translate-x-1 group-hover:text-ink"
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="animate-fade-up grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1 font-mono text-xs font-semibold text-white"
                  style={{ backgroundColor: track.accent }}
                >
                  <Award className="h-3.5 w-3.5" aria-hidden="true" />
                  {result.code} // {result.archetype}
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-semibold text-ink sm:text-3xl">
                {result.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-secondary sm:text-base">
                {result.summary}
              </p>

              <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {result.perks.map((perk) => (
                  <li
                    key={perk}
                    className="rounded-xl border border-subtle bg-canvas/80 px-3 py-2.5 text-xs font-medium text-ink"
                  >
                    {perk}
                  </li>
                ))}
              </ul>

              <div className="mt-6 rounded-xl border border-subtle bg-canvas/80 p-4">
                <label
                  htmlFor="badge-name"
                  className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted"
                >
                  <User className="h-3.5 w-3.5" aria-hidden="true" />
                  Впиши имя или ник для карточки (необязательно)
                </label>
                <input
                  id="badge-name"
                  type="text"
                  maxLength={26}
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder="Например: Максим / @dev_stav"
                  className="mt-2 w-full rounded-lg border border-subtle bg-surface px-3.5 py-2 text-sm text-ink placeholder:text-muted focus:border-brand focus:outline-none"
                />
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleDownloadPng}
                  className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
                  style={{ backgroundColor: track.accent }}
                >
                  {downloaded ? (
                    <Check className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Download className="h-4 w-4" aria-hidden="true" />
                  )}
                  {downloaded ? 'Бейдж скачан!' : 'Скачать PNG-бейдж'}
                </button>

                <button
                  type="button"
                  onClick={handleShareResult}
                  className="inline-flex items-center gap-2 rounded-xl border border-strong bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-elevated"
                >
                  <Share2 className="h-4 w-4" aria-hidden="true" />
                  Скопировать для TG/VK
                </button>

                <button
                  type="button"
                  onClick={() => onSelectTrack(track.id)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-subtle bg-elevated px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-strong"
                >
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  Открыть в RPG-карте
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-medium text-muted transition-colors hover:text-ink"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Пройти заново
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-strong bg-black shadow-2xl">
                <canvas
                  ref={canvasRef}
                  aria-label="Превью персональной карточки результата теста"
                  className="block h-auto w-full"
                />
              </div>
              <p className="mt-2 text-center font-mono text-[11px] text-muted">
                Формат 1080×1350 PNG • Рендерится локально в браузере
              </p>
            </div>
          </div>
        )}
      </SpotlightCard>
    </section>
  );
}