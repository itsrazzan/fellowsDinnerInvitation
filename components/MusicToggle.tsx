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
      <audio ref={audioRef} id="bgm" src="/assets/bgm.mp3" loop preload="auto" />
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
