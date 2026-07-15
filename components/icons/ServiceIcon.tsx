/* Single-weight line icons, drawn in Ink (currentColor) — icons clarify,
   never decorate (§9). One weight, consistent grid. */

const COMMON = {
  width: 28,
  height: 28,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.4,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
  focusable: false as const,
};

export default function ServiceIcon({ name }: { name: string }) {
  switch (name) {
    case 'shield': // Crisis & Issues Management
      return (
        <svg {...COMMON}>
          <path d="M12 3 5 6v5c0 4.4 3 8 7 10 4-2 7-5.6 7-10V6l-7-3Z" />
          <path d="M9 11.5 11.2 14 15 9.5" />
        </svg>
      );
    case 'broadcast': // Corporate Communications
      return (
        <svg {...COMMON}>
          <circle cx="12" cy="12" r="2.2" />
          <path d="M7.5 7.5a6.4 6.4 0 0 0 0 9M16.5 7.5a6.4 6.4 0 0 1 0 9" />
          <path d="M5 5a9.5 9.5 0 0 0 0 14M19 5a9.5 9.5 0 0 1 0 14" />
        </svg>
      );
    case 'capitol': // Government Advocacy
      return (
        <svg {...COMMON}>
          <path d="M12 3 4 7h16l-8-4Z" />
          <path d="M5 7v10M9 7v10M15 7v10M19 7v10" />
          <path d="M3.5 20.5h17M4 17h16" />
        </svg>
      );
    case 'radar': // Reputation Management
      return (
        <svg {...COMMON}>
          <circle cx="12" cy="12" r="8.5" />
          <circle cx="12" cy="12" r="4.5" />
          <path d="M12 12 18 7" />
          <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'mic': // Media Training & Coaching
      return (
        <svg {...COMMON}>
          <rect x="9" y="3" width="6" height="11" rx="3" />
          <path d="M6 11a6 6 0 0 0 12 0" />
          <path d="M12 17v4M9 21h6" />
        </svg>
      );
    default:
      return (
        <svg {...COMMON}>
          <circle cx="12" cy="12" r="8.5" />
        </svg>
      );
  }
}
