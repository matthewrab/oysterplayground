import Image from 'next/image';
import Link from 'next/link';

/* Logo usage per §4. Ink wordmark on Shell (default), reversed on Ink.
   The gold full stop is part of the mark — never dropped or recoloured.
   Min size 22px; we render at sensible header/footer heights. */

const WORDMARK = {
  ink: '/logo/oyster-wordmark-ink.png',
  reversed: '/logo/oyster-wordmark-reversed.png',
} as const;

// Native art is 1800 × 960 (two-line stacked wordmark).
const RATIO = 1800 / 960;

export default function Logo({
  variant = 'ink',
  height = 46,
  href = '/',
  priority = false,
}: {
  variant?: 'ink' | 'reversed';
  height?: number;
  href?: string | null;
  priority?: boolean;
}) {
  const img = (
    <Image
      src={WORDMARK[variant]}
      alt="Oyster Group."
      width={Math.round(height * RATIO)}
      height={height}
      priority={priority}
      style={{ height, width: 'auto' }}
    />
  );

  if (href === null) return img;

  return (
    <Link href={href} aria-label="Oyster Group — home" style={{ display: 'inline-flex' }}>
      {img}
    </Link>
  );
}
