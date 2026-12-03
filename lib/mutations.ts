import {
  detectSalutation,
  getNameClass,
  isValidSlug,
  normalizeSlug,
  type Guest,
  type GuestData,
} from '@/lib/guests';

export type GuestInput = {
  name: string;
  slug?: string;
  salutation?: string;
};

function nextNo(guests: Guest[]): number {
  return guests.reduce((max, guest) => Math.max(max, guest.no), 0) + 1;
}

function uniqueSlug(guests: Guest[], base: string): string {
  if (!guests.some((guest) => guest.slug.toLowerCase() === base)) return base;

  let counter = 2;
  while (guests.some((guest) => guest.slug.toLowerCase() === `${base}-${counter}`)) {
    counter += 1;
  }
  return `${base}-${counter}`;
}

function resolveSlug(input: GuestInput): string {
  const slug = (input.slug ?? '').trim() || normalizeSlug(input.name);

  if (!slug) {
    throw new Error('Slug tidak bisa dibuat dari nama tersebut. Isi slug manual.');
  }
  if (!isValidSlug(slug)) {
    throw new Error('Slug hanya boleh huruf kecil, angka, dan tanda hubung.');
  }
  return slug;
}

function resolveSalutation(name: string, salutation?: string): string {
  const value = (salutation ?? '').trim();
  return value || detectSalutation(name);
}

export function createGuest(data: GuestData, input: GuestInput): Guest {
  const name = input.name.trim();
  if (!name) throw new Error('Nama tamu wajib diisi.');

  const guest: Guest = {
    id: `g-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
    no: nextNo(data.guests),
    name,
    slug: uniqueSlug(data.guests, resolveSlug(input)),
    salutation: resolveSalutation(name, input.salutation),
    nameClass: getNameClass(name),
    createdAt: new Date().toISOString(),
  };

  data.guests.push(guest);
  data.guests.sort((a, b) => a.no - b.no);
  return guest;
}

export function updateGuest(data: GuestData, id: string, input: GuestInput): Guest {
  const guest = data.guests.find((item) => item.id === id);
  if (!guest) throw new Error('Tamu tidak ditemukan.');

  const name = input.name.trim();
  if (!name) throw new Error('Nama tamu wajib diisi.');

  const slug = resolveSlug(input);
  const duplicate = data.guests.some(
    (item) => item.id !== id && item.slug.toLowerCase() === slug.toLowerCase(),
  );
  if (duplicate) throw new Error(`Slug "${slug}" sudah dipakai tamu lain.`);

  guest.name = name;
  guest.slug = slug;
  guest.salutation = resolveSalutation(name, input.salutation);
  guest.nameClass = getNameClass(name);
  return guest;
}

export function removeGuest(data: GuestData, id: string): void {
  const index = data.guests.findIndex((item) => item.id === id);
  if (index === -1) throw new Error('Tamu tidak ditemukan.');
  data.guests.splice(index, 1);
}
