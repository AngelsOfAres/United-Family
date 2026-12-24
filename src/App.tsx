import { useMemo, useState } from 'react';
import { PartyPopper } from 'lucide-react';
import { FAMILY, MONTH_NAMES, daysUntil, sortByUpcoming } from '@/data/family';
import BirthdayCard from '@/components/BirthdayCard';
import MonthWheel from '@/components/MonthWheel';
import Starfield from '@/components/Starfield';
import FamilyAvatar from '@/components/FamilyAvatar';

export default function App() {
  const today = new Date();
  const currentMonth = today.getMonth() + 1;
  const [selectedMonth, setSelectedMonth] = useState<number>(currentMonth);

  const nextUp = useMemo(() => sortByUpcoming(FAMILY)[0], []);
  const thisMonth = useMemo(
    () => FAMILY.filter((f) => f.month === selectedMonth).sort((a, b) => a.day - b.day),
    [selectedMonth]
  );
  const upcomingFive = useMemo(() => sortByUpcoming(FAMILY).slice(0, 5), []);

  const daysToNext = nextUp ? daysUntil(nextUp.month, nextUp.day, today) : 0;
  const isToday = daysToNext === 0;

  return (
    <div className="relative min-h-screen">
      <Starfield />

      <main className="relative mx-auto w-full max-w-6xl px-4 pb-14 pt-10 sm:px-6 sm:pb-16">
        {/* ---------- Hero ---------- */}
        <header className="rise-fade flex flex-col items-center px-2 text-center">
          <span className="hairline-gold mb-4 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.3em] text-gold-300 sm:text-xs">
          <img
            src="https://i.ibb.co/DPMZq1y6/aoa-logo.webp"
            alt="Angels of Ares logo"
            className="h-6 w-6 shrink-0 rounded-full bg-night-950 object-contain ring-1 ring-white/15"
          />

          {/* Palestine Flag */}
          <svg
            className="h-3.5 w-5 shrink-0 rounded-[2px]"
            viewBox="0 0 6 3"
            role="img"
            aria-label="Palestine flag"
          >
            <rect width="6" height="1" y="0" fill="#000000" />
            <rect width="6" height="1" y="1" fill="#FFFFFF" />
            <rect width="6" height="1" y="2" fill="#009736" />
            <polygon points="0,0 2,1.5 0,3" fill="#EE2A35" />
          </svg>

          <span>United Family</span>

          {/* Canada Flag */}
          <svg
            className="h-3.5 w-5 shrink-0 rounded-[2px]"
            viewBox="0 0 64 32"
            role="img"
            aria-label="Canada flag"
          >
            <rect width="64" height="32" fill="#D80621" />
            <rect x="16" width="32" height="32" fill="#FFFFFF" />
            <path
              fill="#D80621"
              d="M32 5.5l-2.1 4.1c-.3.5-.8.7-1.4.4l-2.3-1.1 1.3 6.8c.2.9-.5 1.4-1.3.9l-2.7-1.7-.7 1.8c-.2.5-.7.7-1.2.6l-3.1-.7.9 3.2c.2.6-.1 1.1-.7 1.3l-1.4.5 6.1 4.9c.4.3.6.9.4 1.4l-.6 1.9 6.3-.8c.4-.1.8.3.8.7l-.2 5.4h1.6l-.2-5.4c0-.4.4-.8.8-.7l6.3.8-.6-1.9c-.2-.5 0-1.1.4-1.4l6.1-4.9-1.4-.5c-.6-.2-.9-.7-.7-1.3l.9-3.2-3.1.7c-.5.1-1-.1-1.2-.6l-.7-1.8-2.7 1.7c-.8.5-1.5 0-1.3-.9l1.3-6.8-2.3 1.1c-.6.3-1.1.1-1.4-.4L32 5.5z"
            />
          </svg>
          
        </span>
          <h1 className="font-display text-5xl font-semibold leading-[1.1] sm:text-7xl">
            <span className="text-silver-metal">Birthday</span>{' '}
            <span className="text-gold-metal">Orbit</span>
          </h1>
          <p className="mt-4 max-w-md text-base text-silver-400 sm:text-lg">
            A year of the people we love, spinning through the stars.
          </p>
        </header>

        {/* ---------- 3D month wheel ---------- */}
        <section>
          <MonthWheel activeMonth={selectedMonth} onSelectMonth={setSelectedMonth} />
        </section>

        {/* ---------- Next up spotlight ---------- */}
        {nextUp && (
          <section className="rise-fade mt-10 sm:mt-12" style={{ animationDelay: '120ms' }}>
            <div
              className={`edge-light card-sheen relative overflow-hidden rounded-3xl p-6 sm:p-8 ${
                isToday
                  ? 'animate-glow-pulse bg-gradient-to-br from-gold-500/15 via-night-800/90 to-rose-glow/10'
                  : 'bg-gradient-to-br from-night-800/90 via-night-900/80 to-night-950/60'
              }`}
            >
              <span className="shimmer-sweep" aria-hidden />
              <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-gold-500/15 blur-3xl" />
              <div className="card-content relative flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-gold-300 sm:text-xs">
                    <PartyPopper size={14} />
                    {isToday ? 'Birthday today' : 'Next birthday'}
                  </p>
                  <h2 className="text-gold-metal mt-2 font-display text-3xl font-semibold sm:text-4xl">
                    {nextUp.name}
                  </h2>
                  <p className="mt-1 text-silver-400">
                    {MONTH_NAMES[nextUp.month - 1]} {nextUp.day} · {nextUp.role}
                  </p>
                </div>
                <div className="text-left sm:text-right">
                  <div className="text-gold-metal font-display text-6xl font-bold leading-none sm:text-7xl">
                    {daysToNext}
                  </div>
                  <div className="mt-1 text-[11px] uppercase tracking-[0.25em] text-silver-500">
                    {daysToNext === 1 ? 'day to go' : 'days to go'}
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ---------- Month details + upcoming ---------- */}
        <section className="mt-12 grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <h2 className="rise-fade mb-4 flex flex-wrap items-baseline gap-x-3 font-display text-2xl font-semibold">
              <span className="text-silver-metal">{MONTH_NAMES[selectedMonth - 1]}</span>
              <span className="text-sm font-normal text-silver-500">
                {thisMonth.length === 0
                  ? 'no birthdays — quiet month'
                  : `${thisMonth.length} ${thisMonth.length === 1 ? 'celebration' : 'celebrations'}`}
              </span>
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {thisMonth.map((m, i) => (
                <BirthdayCard key={m.id} member={m} index={i} />
              ))}
              {thisMonth.length === 0 && (
                <div className="rise-fade glass edge-light rounded-3xl p-8 text-center text-silver-500">
                  The stars are quiet in {MONTH_NAMES[selectedMonth - 1]}.
                </div>
              )}
            </div>
          </div>

          <aside className="lg:col-span-2">
            <h2 className="rise-fade mb-4 font-display text-2xl font-semibold">
              <span className="text-silver-metal">Coming up</span>
            </h2>
            <ol className="space-y-3">
              {upcomingFive.map((m, i) => {
                const d = daysUntil(m.month, m.day, today);
                return (
                  <li key={m.id} className="rise-fade" style={{ animationDelay: `${i * 80}ms` }}>
                    <button
                      onClick={() => setSelectedMonth(m.month)}
                      className="group relative w-full overflow-hidden rounded-2xl glass edge-light card-sheen px-4 py-3 text-left transition-all duration-300 hover:translate-x-1 hover:border-gold-400/40"
                    >
                      <span className="shimmer-sweep" aria-hidden />
                      <span className="card-content relative flex items-center gap-3">
                        <span className="font-display text-lg font-semibold text-gold-400/80">{i + 1}</span>
                        <FamilyAvatar member={m} className="h-9 w-9 text-xs" />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-medium text-silver-200">{m.name}</span>
                          <span className="block text-xs text-silver-500">
                            {MONTH_NAMES[m.month - 1]} {m.day}
                          </span>
                        </span>
                        <span className="text-xs font-medium text-silver-500 transition group-hover:text-gold-300">
                          {d === 0 ? 'today' : `${d}d`}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </aside>
        </section>
      </main>

      {/* Footer stays in normal document flow — it can never cover content,
          and extra padding keeps it clear of phone home bars. */}
      <footer className="relative z-10 mt-4 border-t border-white/5 bg-night-950/80 px-4 py-8 pb-[max(2rem,env(safe-area-inset-bottom))] text-center backdrop-blur">
        <p className="font-display text-sm text-silver-500">
          Made with <span className="text-gold-400 italic">love</span> for our family ❤️
        </p>
      </footer>
    </div>
  );
}
