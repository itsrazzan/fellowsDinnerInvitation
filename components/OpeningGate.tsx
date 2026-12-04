'use client';

import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { getNameClass, type Guest } from '@/lib/guests';

type OpeningGateProps = {
  guest?: Guest;
};

export default function OpeningGate({ guest }: OpeningGateProps) {
  const [leaving, setLeaving] = useState(false);
  const [mounted, setMounted] = useState(true);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    buttonRef.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    if (!leaving) return;

    const timer = window.setTimeout(() => {
      setMounted(false);
      document.getElementById('invitation-content')?.focus({ preventScroll: true });
    }, 700);

    return () => window.clearTimeout(timer);
  }, [leaving]);

  if (!mounted) return null;

  const name = guest?.name ?? 'Bapak/Ibu/Saudara/i';
  const nameClass = guest ? guest.nameClass ?? getNameClass(guest.name) : undefined;

  function openInvitation() {
    if (leaving) return;
    // Dijalankan di dalam gesture klik agar browser mengizinkan audio berbunyi.
    window.dispatchEvent(new Event('invitation:open'));
    setLeaving(true);
  }

  function keepFocus(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== 'Tab') return;
    // Gate hanya punya satu elemen interaktif — jangan biarkan fokus masuk ke konten di belakang.
    event.preventDefault();
    buttonRef.current?.focus({ preventScroll: true });
  }

  return (
    <div
      className={leaving ? 'gate is-leaving' : 'gate'}
      role="dialog"
      aria-modal="true"
      aria-labelledby="gate-title"
      onKeyDown={keepFocus}
    >
      <div className="gate__inner">
        <p className="eyebrow">Gala Dinner Fellowship 2026</p>
        <p className="gate__title" id="gate-title">
          What Remains
        </p>
        <p className="gate__lead">The Meaning We Leave</p>
        <img
          className="gate__divider"
          src="/assets/divider.webp"
          alt=""
          aria-hidden="true"
        />
        <p className="gate__to">Kepada Yth.</p>
        <p className={nameClass ? `greeting__name ${nameClass}` : 'greeting__name'}>{name}</p>
        <button ref={buttonRef} type="button" className="gate__button" onClick={openInvitation}>
          Buka Undangan
        </button>
        <p className="gate__hint">Musik akan diputar setelah undangan dibuka</p>
      </div>
    </div>
  );
}
