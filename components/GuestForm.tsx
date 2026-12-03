'use client';

import { useActionState, useEffect, useRef, useState } from 'react';
import { createGuestAction, updateGuestAction } from '@/app/admin/actions';
import type { ActionState } from '@/lib/action-state';
import { normalizeSlug } from '@/lib/guests';

type GuestFormProps = {
  guest?: {
    id: string;
    name: string;
    slug: string;
    salutation: string;
  };
};

const SALUTATIONS = ['Bapak/Ibu', 'Bapak', 'Ibu', 'Bapak dan Ibu', 'Ibu dan Bapak'];

export default function GuestForm({ guest }: GuestFormProps) {
  const action = guest ? updateGuestAction : createGuestAction;
  const [state, formAction, pending] = useActionState<ActionState, FormData>(action, null);
  const formRef = useRef<HTMLFormElement>(null);
  const [name, setName] = useState(guest?.name ?? '');
  const [slug, setSlug] = useState(guest?.slug ?? '');

  const autoSlug = normalizeSlug(name);

  useEffect(() => {
    if (guest || !state?.success) return;
    formRef.current?.reset();
    setName('');
    setSlug('');
  }, [guest, state]);

  return (
    <form ref={formRef} action={formAction} className="admin-grid">
      {guest ? <input type="hidden" name="id" value={guest.id} /> : null}

      {state?.error ? (
        <p className="admin-alert admin-alert--error" role="alert">
          {state.error}
        </p>
      ) : null}
      {state?.success ? (
        <p className="admin-alert admin-alert--success" role="status">
          {state.success}
        </p>
      ) : null}

      <div>
        <label className="admin-label" htmlFor="guest-name">
          Nama tamu
        </label>
        <input
          className="admin-input"
          id="guest-name"
          name="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Ibu Nurkhasa Siregar"
          autoComplete="off"
          required
        />
      </div>

      <div>
        <label className="admin-label" htmlFor="guest-slug">
          Slug URL (opsional)
        </label>
        <input
          className="admin-input"
          id="guest-slug"
          name="slug"
          value={slug}
          onChange={(event) => setSlug(event.target.value)}
          placeholder={autoSlug || 'nama-tamu'}
          autoComplete="off"
          spellCheck={false}
        />
        <p className="admin-hint">
          Kosongkan untuk otomatis. Hasil: <code>/{slug.trim() || autoSlug || 'nama-tamu'}</code>
        </p>
      </div>

      <div>
        <label className="admin-label" htmlFor="guest-salutation">
          Sapaan
        </label>
        <select
          className="admin-select"
          id="guest-salutation"
          name="salutation"
          defaultValue={guest?.salutation ?? ''}
        >
          <option value="">Otomatis (deteksi dari nama)</option>
          {SALUTATIONS.map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
      </div>

      <div>
        <button className="admin-btn admin-btn--primary" type="submit" disabled={pending}>
          {pending ? 'Menyimpan…' : guest ? 'Simpan perubahan' : 'Tambah tamu'}
        </button>
      </div>
    </form>
  );
}
