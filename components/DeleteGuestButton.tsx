'use client';

import { deleteGuestAction } from '@/app/admin/actions';

export default function DeleteGuestButton({ id, name }: { id: string; name: string }) {
  return (
    <form
      action={deleteGuestAction}
      onSubmit={(event) => {
        if (!window.confirm(`Hapus undangan untuk "${name}"?`)) {
          event.preventDefault();
        }
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button className="admin-btn admin-btn--danger admin-btn--small" type="submit">
        Hapus
      </button>
    </form>
  );
}
