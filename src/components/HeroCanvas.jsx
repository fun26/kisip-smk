import { useEffect, useRef } from 'react';
import { ArrowRight, ArrowUpRight, Sparkles, Terminal } from 'lucide-react';
import { COLLEGE_INFO, ROLES, TRACKS } from '../data/departmentData';

export default function HeroCanvas({ activeRole, theme, onSelectTrack, onOpenPalette }) {
  const canvasRef = useRef(null);
  const roleData = ROLES.find((r) => r.id === activeRole) || ROLES[0];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId;
    let width = 0;
    let height = 0;
    const pointer = { x: -9999, y: -9999 };
    const trackPalette = ['#3B82F6', '#10B981', '#F43F5E', '#F59E0B'];

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const nodeCount = width < 768 ? 26 : 52;
    const nodes = Array.from({ length: nodeCount }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.42,
      vy: (Math.random() - 0.5) * 0.42,
      radius: Math.random() * 1.8 + 1.4,
      color: trackPalette[idx % trackPalette.length],
    }));

    const handleMove = (event) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
    };

    const handleLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const lineBase = theme === 'dark' ? '255, 255, 255' : '9, 9, 11';
      const maxDist = width < 768 ? 115 : 145;

      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];

        if (!prefersReduced) {
          n.x += n.vx;
          n.y += n.vy;

          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;

          const dxMouse = pointer.x - n.x;
          const dyMouse = pointer.y - n.y;
          const distMouse = Math.hypot(dxMouse, dyMouse);
          if (distMouse < 160 && distMouse > 1) {
            n.x += (dxMouse / distMouse) * 0.35;
            n.y += (dyMouse / distMouse) * 0.35;
          }
        }

        for (let j = i + 1; j < nodes.length; j += 1) {
          const m = nodes[j];
          const dist = Math.hypot(n.x - m.x, n.y - m.y);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * (theme === 'dark' ? 0.16 : 0.11);
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(${lineBase}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        const distPtr = Math.hypot(pointer.x - n.x, pointer.y - n.y);
        if (distPtr < 150) {
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.strokeStyle = n.color;
          ctx.globalAlpha = (1 - distPtr / 150) * 0.45;
          ctx.lineWidth = 1;
          ctx.stroke();
          ctx.globalAlpha = 1;
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = n.color;
        ctx.globalAlpha = theme === 'dark' ? 0.85 : 0.72;
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      if (!prefersReduced) {
        animationId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    window.addEventListener('resize', resize);
    canvas.addEventListener('mousemove', handleMove);
    canvas.addEventListener('mouseleave', handleLeave);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mousemove', handleMove);
      canvas.removeEventListener('mouseleave', handleLeave);
    };
  }, [theme]);

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-subtle bg-blueprint"
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 h-full w-full opacity-90"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-canvas/40 via-canvas/70 to-canvas"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-strong bg-surface/90 px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-wider text-ink backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse-slow" />
            {roleData.badge}
          </span>
          <span className="font-mono text-xs text-muted">
            {COLLEGE_INFO.collegeName} • {COLLEGE_INFO.addressMain}
          </span>
        </div>

        <div className="max-w-4xl">
          <h1
            key={activeRole}
            className="animate-fade-up font-display text-[clamp(2rem,4.8vw,4rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-ink"
          >
            {roleData.headline}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-secondary sm:text-lg">
            {roleData.subheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={roleData.primaryCta.href}
              className="inline-flex items-center gap-2 rounded-xl bg-ink px-5 py-3 text-sm font-semibold text-canvas transition-transform duration-200 hover:-translate-y-0.5"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              {roleData.primaryCta.label}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={roleData.secondaryCta.href}
              className="inline-flex items-center gap-2 rounded-xl border border-strong bg-surface/90 px-5 py-3 text-sm font-medium text-ink backdrop-blur transition-colors hover:bg-elevated"
            >
              {roleData.secondaryCta.label}
            </a>

            <button
              type="button"
              onClick={onOpenPalette}
              className="hidden sm:inline-flex items-center gap-2 rounded-xl px-3.5 py-3 font-mono text-xs text-muted transition-colors hover:text-ink"
            >
              <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
              Нажми ⌘K для мгновенного поиска
            </button>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {TRACKS.map((track) => (
            <button
              key={track.id}
              type="button"
              onClick={() => onSelectTrack(track.id)}
              className="group flex items-center justify-between rounded-xl border border-subtle bg-surface/85 p-3.5 text-left backdrop-blur transition-all hover:-translate-y-0.5 hover:border-strong"
            >
              <div className="min-w-0 pr-2">
                <div className="flex items-center gap-2">
                  <span
                    className="h-2 w-2 rounded-full shrink-0"
                    style={{ backgroundColor: track.accent }}
                  />
                  <span className="font-mono text-xs font-semibold text-ink">
                    {track.code}
                  </span>
                  <span className="truncate font-mono text-[10px] text-muted">
                    {track.badgeText}
                  </span>
                </div>
                <p className="mt-1 truncate text-sm font-medium text-secondary group-hover:text-ink">
                  {track.shortLabel}
                </p>
              </div>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
                aria-hidden="true"
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}