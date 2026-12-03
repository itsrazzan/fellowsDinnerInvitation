'use client';

import { useActionState } from 'react';
import { loginAction } from '@/app/admin/actions';
import type { ActionState } from '@/lib/action-state';

export default function LoginForm({ next }: { next: string }) {
  const [state, formAction, pending] = useActionState<ActionState, FormData>(loginAction, null);

  return (
    <form action={formAction} className="admin-grid">
      <input type="hidden" name="next" value={next} />

      {state?.error ? (
        <p className="admin-alert admin-alert--error" role="alert">
          {state.error}
        </p>
      ) : null}

      <div>
        <label className="admin-label" htmlFor="admin-password">
          Password
        </label>
        <input
          className="admin-input"
          id="admin-password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          autoFocus
        />
      </div>

      <div>
        <button className="admin-btn admin-btn--primary" type="submit" disabled={pending}>
          {pending ? 'Memeriksa…' : 'Masuk'}
        </button>
      </div>
    </form>
  );
}
