'use client';

import { useEffect, useRef, useState } from 'react';

export default function CopyLinkButton({ slug }: { slug: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    const url = `${window.location.origin}/${slug}`;

    try {
      await navigator.clipboard.writeText(url);
    } catch {
      // Fallback untuk non-secure context (mis. preview via IP LAN)
      const field = document.createElement('textarea');
      field.value = url;
      field.setAttribute('readonly', '');
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.append(field);
      field.select();
      document.execCommand('copy');
      field.remove();
    }

    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <>
      <button
        type="button"
        className="admin-btn admin-btn--ghost admin-btn--small"
        onClick={copy}
        title={`Salin link /${slug}`}
      >
        {copied ? 'Tersalin ✓' : 'Salin link'}
      </button>
      <span className="admin-sr" role="status" aria-live="polite">
        {copied ? `Link /${slug} tersalin` : ''}
      </span>
    </>
  );
}
