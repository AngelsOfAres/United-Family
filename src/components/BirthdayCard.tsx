import { useRef, useState } from 'react';
import { Cake, Gift, Heart, Sparkles } from 'lucide-react';
import { daysUntil, type FamilyMember } from '@/data/family';
import FamilyAvatar from '@/components/FamilyAvatar';

function countdownLabel(days: number): string {
  if (days === 0) return 'Today!';
  if (days === 1) return 'Tomorrow';
  if (days <= 30) return `in ${days} days`;
  const months = Math.round(days / 30);
  return months === 1 ? 'in ~1 month' : `in ~${months} months`;
}

type Props = {
  member: FamilyMember;
  featured?: boolean;
  index?: number;
};

export default function BirthdayCard({ member, featured = false, index = 0 }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0, active: false });

  const days = daysUntil(member.month, member.day);
  const isToday = days === 0;
  const isSoon = days > 0 && days <= 14;

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType === 'touch' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 7, y: px * 9, active: true });
    ref.current.style.setProperty('--pointer-x', `${px * 100 + 50}%`);
    ref.current.style.setProperty('--pointer-y', `${py * 100 + 50}%`);
  };

  const onLeave = () => {
    setTilt({ x: 0, y: 0, active: false });
    ref.current?.style.setProperty('--pointer-x', '50%');
    ref.current?.style.setProperty('--pointer-y', '50%');
  };

  return (
    <div className="scene rise-fade" style={{ animationDelay: `${index * 70}ms` }}>
      <div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        className={`preserve-3d group relative overflow-hidden rounded-3xl glass edge-light card-sheen p-5 transition-all duration-300
          ${featured ? 'sm:p-7' : ''}
          ${isToday ? 'animate-glow-pulse' : 'hover:shadow-card-hover'}`}
        style={{
          transform: tilt.active
            ? `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateZ(6px)`
            : undefined,
          transitionProperty: 'transform, box-shadow, border-color',
        }}
      >
        {/* moving sheen */}
        <span className="shimmer-sweep" aria-hidden />

        <div
          className="relative flex items-start gap-4"
          style={{ transform: 'translateZ(28px)' }}
        >
          <div className="relative shrink-0 transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-6">
            <FamilyAvatar
              member={member}
              className={`rounded-2xl ${featured ? 'h-20 w-20 text-lg' : 'h-16 w-16 text-base'}`}
            />
            {isToday && (
              <span className="absolute -right-2 -top-2 rounded-full bg-gold-400 p-1 text-night-950 shadow-md">
                <Sparkles size={14} strokeWidth={2.5} />
              </span>
            )}
          </div>

          <div className="card-content min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline gap-x-2">
              <h3
                className={`font-display font-semibold ${
                  featured ? 'text-2xl text-gold-metal' : 'text-lg text-silver-metal'
                } truncate`}
              >
                {member.name}
              </h3>
              <span className="rounded-full bg-gold-500/10 px-2 py-0.5 text-[11px] uppercase tracking-wider text-gold-300/90 ring-1 ring-gold-500/25">
                {member.role}
              </span>
            </div>

            <p className="mt-1 flex items-center gap-1.5 text-sm text-silver-400">
              <Cake size={14} className="text-gold-400" />
              {member.month}/{member.day}
              {member.quote && <span className="text-silver-500">· {member.quote}</span>}
            </p>

            <div className="mt-3 flex items-center gap-2">
              {isToday ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-gold-300 to-gold-500 px-3 py-1 text-sm font-semibold text-night-950 shadow-gold">
                  <Gift size={14} strokeWidth={2.5} /> It's today — celebrate!
                </span>
              ) : (
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-medium ${
                    isSoon
                      ? 'bg-rose-glow/15 text-rose-glow ring-1 ring-rose-glow/35'
                      : 'bg-white/5 text-silver-300 ring-1 ring-white/10'
                  }`}
                >
                  <Heart size={13} className={isSoon ? 'text-rose-glow' : 'text-silver-500'} />
                  {countdownLabel(days)}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
