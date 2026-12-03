'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import type { ActionState } from '@/lib/action-state';
import { clearSessionCookie, getSession, setSessionCookie } from '@/lib/auth';
import { mutateGuestData } from '@/lib/blob';
import { createGuest, removeGuest, updateGuest, type GuestInput } from '@/lib/mutations';

async function ensureAdmin(): Promise<void> {
  if (!(await getSession())) redirect('/admin/login');
}

function toMessage(error: unknown): string {
  if (error instanceof Error && error.message) return error.message;
  return 'Terjadi kesalahan saat menyimpan data.';
}

function readGuestInput(formData: FormData): GuestInput {
  return {
    name: String(formData.get('name') ?? ''),
    slug: String(formData.get('slug') ?? ''),
    salutation: String(formData.get('salutation') ?? ''),
  };
}

export async function loginAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const expected = process.env.ADMIN_PASSWORD;

  if (!expected) {
    return { error: 'ADMIN_PASSWORD belum diset di server.' };
  }

  const password = String(formData.get('password') ?? '');
  if (password !== expected) {
    return { error: 'Password salah. Coba lagi.' };
  }

  await setSessionCookie();

  const requested = String(formData.get('next') ?? '/admin');
  redirect(requested.startsWith('/admin') ? requested : '/admin');
}

export async function logoutAction(): Promise<void> {
  await clearSessionCookie();
  redirect('/admin/login');
}

export async function createGuestAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await ensureAdmin();

  try {
    const guest = await mutateGuestData((data) => createGuest(data, readGuestInput(formData)));
    revalidatePath('/admin');
    revalidatePath('/daftar-link');
    return { success: `Undangan untuk ${guest.name} dibuat: /${guest.slug}` };
  } catch (error) {
    return { error: toMessage(error) };
  }
}

export async function updateGuestAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await ensureAdmin();

  const id = String(formData.get('id') ?? '');

  try {
    const guest = await mutateGuestData((data) => updateGuest(data, id, readGuestInput(formData)));
    revalidatePath('/admin');
    revalidatePath('/daftar-link');
    return { success: `Perubahan untuk ${guest.name} tersimpan.` };
  } catch (error) {
    return { error: toMessage(error) };
  }
}

export async function deleteGuestAction(formData: FormData): Promise<void> {
  await ensureAdmin();

  const id = String(formData.get('id') ?? '');

  try {
    await mutateGuestData((data) => removeGuest(data, id));
  } catch {
    // Sudah terhapus atau tidak ada — abaikan supaya tabel tetap konsisten.
  }

  revalidatePath('/admin');
  revalidatePath('/daftar-link');
}
