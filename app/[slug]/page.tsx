import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Invitation from '@/components/Invitation';
import { readGuestData } from '@/lib/blob';
import { findGuest } from '@/lib/guests';

export const dynamic = 'force-dynamic';

type Props = {
  params: Promise<{ slug: string }>;
};

async function getGuest(slug: string) {
  const { data } = await readGuestData();
  return findGuest(data.guests, slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guest = await getGuest(slug);

  if (!guest) {
    return { title: 'Undangan tidak ditemukan | Gala Dinner Fellowship 2026' };
  }

  return {
    title: `Undangan untuk ${guest.name} | Gala Dinner Fellowship 2026`,
    alternates: { canonical: `/${guest.slug}` },
  };
}

export default async function GuestPage({ params }: Props) {
  const { slug } = await params;
  const guest = await getGuest(slug);

  if (!guest) notFound();

  return <Invitation guest={guest} />;
}
