import type { ReactNode } from 'react';

// Lucide paths, the same set the desktop window uses.
function Svg({ children }: { children: ReactNode }) {
  return (
    <svg
      className="h-3.5 w-3.5 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {children}
    </svg>
  );
}

export function IconChevron({ up = false }: { up?: boolean }) {
  return (
    <Svg>
      <path d={up ? 'm18 15-6-6-6 6' : 'm6 9 6 6 6-6'} />
    </Svg>
  );
}

export function IconCheck() {
  return (
    <Svg>
      <path d="M20 6 9 17l-5-5" />
    </Svg>
  );
}

export function IconPlus() {
  return (
    <Svg>
      <path d="M5 12h14M12 5v14" />
    </Svg>
  );
}

export function IconClose() {
  return (
    <Svg>
      <path d="M18 6 6 18M6 6l12 12" />
    </Svg>
  );
}

export function IconEllipsis() {
  return (
    <Svg>
      <circle cx="12" cy="12" r="1" />
      <circle cx="19" cy="12" r="1" />
      <circle cx="5" cy="12" r="1" />
    </Svg>
  );
}
