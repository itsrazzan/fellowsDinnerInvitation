export type Guest = {
  id: string;
  no: number;
  name: string;
  slug: string;
  salutation: string;
  nameClass?: string;
  createdAt?: string;
};

export type GuestData = {
  version: number;
  updatedAt?: string;
  guests: Guest[];
};

export function normalizeSlug(input: string): string {
  return input
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-{2,}/g, '-');
}

export function isValidSlug(slug: string): boolean {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug);
}

export function detectSalutation(name: string): string {
  const value = name.trim();
  const hasIbu = /\bIbu\b/.test(value);
  const hasBapak = /\bBapak\b/.test(value);

  if (hasIbu && hasBapak) {
    return value.toLowerCase().startsWith('ibu') ? 'Ibu dan Bapak' : 'Bapak dan Ibu';
  }
  if (value.toLowerCase().startsWith('ibu')) return 'Ibu';
  if (value.toLowerCase().startsWith('bapak')) return 'Bapak';
  return 'Bapak/Ibu';
}

export function getNameClass(name: string): string | undefined {
  if (name.length > 52) return 'is-xlong';
  if (name.length > 32) return 'is-long';
  return undefined;
}

export function stripHtmlSuffix(slug: string): string {
  return slug.replace(/\.html$/i, '');
}

export function findGuest(guests: Guest[], slug: string): Guest | undefined {
  const normalized = stripHtmlSuffix(slug).toLowerCase();
  return guests.find((guest) => guest.slug.toLowerCase() === normalized);
}
