import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Undangan Gala Dinner Fellowship 2026',
  description:
    'Undangan Gala Dinner Fellowship 2026 — What Remains, The Meaning We Leave.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#060d1f" />
        <link rel="stylesheet" href="/assets/style.css" />
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js');",
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
