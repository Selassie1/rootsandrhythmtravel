'use client';

import { useEffect, useState } from 'react';

const TARGET = Date.UTC(2027, 1, 14, 0, 0, 0); // February 14, 2027, 00:00 UTC

function getTimeLeft() {
  const diff = Math.max(0, TARGET - Date.now());
  const total = Math.floor(diff / 1000);
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}

export default function HomecomingCountdown() {
  const [time, setTime] = useState<ReturnType<typeof getTimeLeft> | null>(null);

  useEffect(() => {
    setTime(getTimeLeft());
    const id = setInterval(() => setTime(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  const units = [
    { label: 'Days', value: time?.days },
    { label: 'Hours', value: time?.hours },
    { label: 'Minutes', value: time?.minutes },
    { label: 'Seconds', value: time?.seconds },
  ];

  return (
    <div className="mt-5 flex flex-wrap items-center justify-center gap-3" aria-live="polite">
      {units.map((u) => (
        <div
          key={u.label}
          className="min-w-[4.5rem] rounded-xl border border-[#B8860B]/40 bg-black/30 px-3 py-2"
        >
          <div className="font-serif text-2xl text-[#E8D3A2] sm:text-3xl">
            {u.value === undefined ? '--' : String(u.value).padStart(2, '0')}
          </div>
          <div className="mt-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#B8860B]">
            {u.label}
          </div>
        </div>
      ))}
    </div>
  );
}