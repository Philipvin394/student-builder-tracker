'use client';

interface IconProps {
  className?: string;
}

export function Icon45DayLoginStreak({ className = 'h-8 w-8' }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path
        d="M24 4L42 14v20L24 44 6 34V14L24 4z"
        stroke="#72ef36"
        strokeWidth="2.5"
        fill="#0a0f08"
      />
      <path
        d="M24 12c2 5 7 8 7 14a7 7 0 11-14 0c0-3 1.5-5.5 3-7 0 2 1 3 2 3 0-4 1-7 2-10z"
        fill="#72ef36"
        opacity="0.9"
      />
      <circle cx="24" cy="28" r="2.5" fill="#0a0f08" />
    </svg>
  );
}

export function IconRead20Articles({ className = 'h-8 w-8' }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path
        d="M8 14c5-2 11-2 16 1v21c-5-3-11-3-16-1V14zM40 14c-5-2-11-2-16 1v21c5-3 11-3 16-1V14z"
        stroke="#38bdf8"
        strokeWidth="2.5"
        fill="#081018"
        strokeLinejoin="round"
      />
      <path d="M13 21h6M13 26h5M29 21h6M29 26h5" stroke="#72ef36" strokeWidth="2" strokeLinecap="round" />
      <circle cx="24" cy="9" r="2.5" fill="#72ef36" />
      <path d="M24 11.5V15" stroke="#72ef36" strokeWidth="2" />
    </svg>
  );
}

export function IconFirstMobileLogin({ className = 'h-8 w-8' }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <rect
        x="14"
        y="6"
        width="20"
        height="36"
        rx="4"
        stroke="#72ef36"
        strokeWidth="2.5"
        fill="#0a0f08"
      />
      <path d="M21 11h6" stroke="#525252" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M19.5 24.5l3 3 6-6"
        stroke="#72ef36"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="24" cy="36" r="1.5" fill="#72ef36" />
    </svg>
  );
}

export function Icon45DayLikeStreak({ className = 'h-8 w-8' }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <ellipse
        cx="24"
        cy="24"
        rx="18"
        ry="9"
        transform="rotate(-22 24 24)"
        stroke="#38bdf8"
        strokeWidth="1.8"
        opacity="0.7"
      />
      <path
        d="M24 34s-9-5.8-9-12.5a5 5 0 019-3 5 5 0 019 3C33 28.2 24 34 24 34z"
        fill="#72ef36"
        stroke="#0a0f08"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export function IconFirstVoteFeaturedPoll({ className = 'h-8 w-8' }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <rect x="8" y="22" width="32" height="18" rx="3" stroke="#72ef36" strokeWidth="2.5" fill="#0a0f08" />
      <path d="M16 22l8-12 8 12" fill="#081018" stroke="#38bdf8" strokeWidth="2.5" strokeLinejoin="round" />
      <path
        d="M20 31l3 3 6-6"
        stroke="#72ef36"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Icon4VotesIn4Weeks({ className = 'h-8 w-8' }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <rect x="7" y="7" width="34" height="34" rx="6" stroke="#38bdf8" strokeWidth="2.5" fill="#081018" />
      <rect x="13" y="25" width="4" height="10" rx="1" fill="#72ef36" opacity="0.5" />
      <rect x="19" y="21" width="4" height="14" rx="1" fill="#72ef36" opacity="0.7" />
      <rect x="25" y="17" width="4" height="18" rx="1" fill="#72ef36" opacity="0.85" />
      <rect x="31" y="13" width="4" height="22" rx="1" fill="#72ef36" />
    </svg>
  );
}