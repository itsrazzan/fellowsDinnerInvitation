'use client';

import { useEffect, useRef } from 'react';

export default function MusicToggle() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    const button = buttonRef.current;
    if (!audio || !button) return;

    const TARGET = 0.5;
    let userOff = false;
    let resume = false;
    let fadeTimer: number | undefined;
    let cancelPreload = false;

    // preload="none" menjaga file 1,8 MB tidak berebut bandwidth dengan aset
    // yang menentukan LCP. Setelah halaman selesai dimuat, musik dibuffer di
    // belakang layar supaya siap saat tamu menekan "Buka Undangan".
    function preloadMusic() {
      if (cancelPreload || audio!.preload === 'auto') return;
      audio!.preload = 'auto';
      audio!.load();
    }

    function schedulePreload() {
      if (cancelPreload) return;
      const idleWindow = window as Window & {
        requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
      };
      if (idleWindow.requestIdleCallback) {
        idleWindow.requestIdleCallback(preloadMusic, { timeout: 3000 });
      } else {
        window.setTimeout(preloadMusic, 1200);
      }
    }

    if (document.readyState === 'complete') {
      schedulePreload();
    } else {
      window.addEventListener('load', schedulePreload, { once: true });
    }

    function fade(to: number, ms: number, done?: () => void) {
      window.clearInterval(fadeTimer);
      const from = audio!.volume;
      const start = performance.now();
      fadeTimer = window.setInterval(() => {
        const progress = Math.min(1, (performance.now() - start) / ms);
        audio!.volume = from + (to - from) * progress;
        if (progress === 1) {
          window.clearInterval(fadeTimer);
          done?.();
        }
      }, 40);
    }

    function updateUi(on: boolean) {
      button!.classList.toggle('is-on', on);
      button!.setAttribute('aria-pressed', on ? 'true' : 'false');
      button!.setAttribute('aria-label', on ? 'Matikan musik' : 'Putar musik');
    }

    function play() {
      if (!audio!.paused) return;
      preloadMusic();
      audio!.volume = 0;
      const promise = audio!.play();
      const onPlay = () => {
        updateUi(true);
        fade(TARGET, 2500);
      };
      if (promise && promise.then) {
        promise.then(onPlay).catch(() => updateUi(false));
      } else {
        onPlay();
      }
    }

    function pause() {
      updateUi(false);
      fade(0, 500, () => audio!.pause());
    }

    function onClick() {
      if (audio!.paused) {
        userOff = false;
        play();
      } else {
        userOff = true;
        pause();
      }
    }

    function onInvitationOpen() {
      if (!userOff) play();
    }

    const gestures = ['pointerdown', 'keydown', 'touchend'] as const;

    function onFirstGesture(event: Event) {
      if (button!.contains(event.target as Node)) return;
      gestures.forEach((type) => document.removeEventListener(type, onFirstGesture, true));
      if (!userOff && audio!.paused) play();
    }

    function onVisibilityChange() {
      if (document.hidden) {
        resume = !audio!.paused;
        if (resume) {
          window.clearInterval(fadeTimer);
          audio!.pause();
        }
      } else if (resume && !userOff) {
        audio!.volume = TARGET;
        audio!.play().catch(() => {});
      }
    }

    button.addEventListener('click', onClick);
    window.addEventListener('invitation:open', onInvitationOpen);
    gestures.forEach((type) => document.addEventListener(type, onFirstGesture, true));
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      cancelPreload = true;
      window.removeEventListener('load', schedulePreload);
      window.clearInterval(fadeTimer);
      button.removeEventListener('click', onClick);
      window.removeEventListener('invitation:open', onInvitationOpen);
      gestures.forEach((type) => document.removeEventListener(type, onFirstGesture, true));
      document.removeEventListener('visibilitychange', onVisibilityChange);
      audio.pause();
    };
  }, []);

  return (
    <>
      <audio ref={audioRef} id="bgm" src="/assets/bgm.mp3" loop preload="none" />
      <button
        ref={buttonRef}
        className="music"
        id="music"
        type="button"
        aria-label="Putar musik"
        aria-pressed="false"
        title="Musik"
      >
        <span className="music__bars" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </span>
        <span className="music__slash" aria-hidden="true" />
      </button>
    </>
  );
}
