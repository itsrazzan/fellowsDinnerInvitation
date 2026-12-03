import seed from '@/data/guests.seed.json';
import type { GuestData } from '@/lib/guests';

export async function readGuestData(): Promise<GuestData> {
  return seed as GuestData;
}
