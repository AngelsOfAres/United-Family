import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { FAMILY, MONTH_SHORT, daysUntil } from '@/data/family';
import FamilyAvatar from '@/components/FamilyAvatar';

const AUTO_SPEED = 0.07; // degrees per frame

function useWheelScale() {
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const compute = () => {
      const w = window.innerWidth;
      // shrink ring gracefully on small screens
      setScale(w < 420 ? 0.72 : w < 640 ? 0.84 : w < 1024 ? 0.95 : 1);
    };
    compute();
    window.addEventListener('resize', compute);
    return () => window.removeEventListener('resize', compute);
  }, []);
  return scale;
}

type Props = {
  activeMonth: number; // 1-12
  onSelectMonth: (m: number) => void;
};

export default function MonthWheel({ activeMonth, onSelectMonth }: Props) {
  const [rotation, setRotation] = useState(-((activeMonth - 1) * 30));
  const [spinning, setSpinning] = useState(true);
  const scale = useWheelScale();
  const drag = useRef<{ active: boolean; startX: number; startRot: number }>({
    active: false,
    startX: 0,
    startRot: 0,
  });
  const RADIUS = 300 * scale;

  useEffect(() => {
    setRotation(-((activeMonth - 1) * 30));
  }, [activeMonth]);

  useEffect(() => {
    if (!spinning) return;
    let raf = 0;
    const tick = () => {
      setRotation((r) => r - AUTO_SPEED);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [spinning]);

  const nearestMonth = useMemo(() => {
    const m = ((Math.round(-rotation / 30) % 12) + 12) % 12;
    return m + 1;
  }, [rotation]);

  const onPointerDown = (e: React.PointerEvent) => {
    drag.current = { active: true, startX: e.clientX, startRot: rotation };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    setSpinning(false);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!drag.current.active) return;
    setRotation(drag.current.startRot + (e.clientX - drag.current.startX) * 0.35);
  };

  const onPointerUp = (e: React.PointerEvent) => {
    if (!drag.current.active) return;
    drag.current.active = false;
    setRotation((r) => Math.round(r / 30) * 30);
    (e.target as HTMLElement).releasePointerCapture(e.pointerId);
  };

  return (
    <div className="relative" style={{ height: 280 * scale + 68 }}>
      <div
        className="scene absolute inset-x-0 top-0 flex cursor-grab touch-pan-y items-center justify-center active:cursor-grabbing"
        style={{ height: 200 * scale + 40 }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        role="listbox"
        aria-label="Months of the year"
      >
        {/* ring glow */}
        <div
          className="absolute rounded-[100%] bg-gold-500/10 blur-3xl"
          style={{ width: 420 * scale, height: 70 * scale, bottom: 20 * scale }}
        />

        <div
          className="preserve-3d relative"
          style={{
            width: 150,
            height: 190,
            transform: `rotateX(-8deg) rotateY(${rotation}deg)`,
            transition: drag.current.active ? 'none' : 'transform 0.15s linear',
          }}
        >
          {MONTH_SHORT.map((label, i) => {
            const month = i + 1;
            const isActive = month === nearestMonth;
            const birthdays = FAMILY.filter((f) => f.month === month);
            const soon = birthdays.some((f) => daysUntil(f.month, f.day) <= 14);

            return (
              <button
                key={label}
                role="option"
                aria-selected={isActive}
                onClick={() => onSelectMonth(month)}
                className={`backface-hidden absolute left-1/2 top-1/2 flex flex-col items-center gap-2 rounded-2xl px-3 py-4 text-center transition-colors duration-300
                  ${isActive
                    ? 'border border-gold-400/70 bg-gradient-to-b from-gold-500/25 to-night-800/90 text-white shadow-gold'
                    : soon
                      ? 'border border-rose-glow/35 bg-night-800/80 text-silver-200'
                      : 'border border-white/10 bg-night-800/70 text-silver-400'}`}
                style={{
                  width: 130 * scale,
                  transform: `translate(-50%, -50%) rotateY(${i * 30}deg) translateZ(${RADIUS}px)`,
                }}
              >
                <span
                  className={`font-display font-semibold tracking-wide ${isActive ? 'text-gold-metal text-2xl' : 'text-xl text-silver-300'}`}
                  style={isActive ? { fontSize: 24 * scale } : { fontSize: 20 * scale }}
                >
                  {label}
                </span>

                <span className="flex h-6 flex-wrap items-center justify-center gap-1">
                  {birthdays.map((f) => (
                    <span key={f.id} title={`${f.name} — ${f.month}/${f.day}`}>
                      <FamilyAvatar
                        member={f}
                        className="h-4 w-4 border-white/40 text-[6px]"
                      />
                    </span>
                  ))}
                  {birthdays.length === 0 && (
                    <span className="text-[10px] text-silver-600">—</span>
                  )}
                </span>

                <span className="text-[10px] uppercase tracking-[0.2em] text-silver-500">
                  {birthdays.length} {birthdays.length === 1 ? 'bday' : 'bdays'}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* controls */}
      <div
        className="absolute left-1/2 flex -translate-x-1/2 items-center gap-3"
        style={{ bottom: 24 }}
      >
        <button
          onClick={() => onSelectMonth(((nearestMonth - 2 + 12) % 12) + 1)}
          className="glass rounded-full p-2 text-silver-300 transition hover:text-gold-400"
          aria-label="Previous month"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          onClick={() => setSpinning((s) => !s)}
          className="glass rounded-full px-4 py-2 text-xs font-medium uppercase tracking-widest text-silver-300 transition hover:text-gold-400"
        >
          {spinning ? (
            <Pause size={14} className="mr-1.5 -mt-0.5 inline" />
          ) : (
            <Play size={14} className="mr-1.5 -mt-0.5 inline" />
          )}
          {spinning ? 'Pause' : 'Spin'}
        </button>
        <button
          onClick={() => onSelectMonth((nearestMonth % 12) + 1)}
          className="glass rounded-full p-2 text-silver-300 transition hover:text-gold-400"
          aria-label="Next month"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
