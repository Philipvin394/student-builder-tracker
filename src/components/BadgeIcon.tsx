'use client';

interface BadgeIconProps {
  slug: string;
  className?: string;
}

function LoopMonitorIcon({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className="h-full w-full" shapeRendering="crispEdges">
      {/* Looping pixel arrows */}
      <path d="M16 6h16v4H16zM32 10h4v4h-4zM36 14h4v18h-4zM32 32h4v4h-4zM16 38h16v4H16zM12 34h4v4h-4zM8 16h4v18H8zM12 12h4v4h-4z" fill="currentColor" opacity="0.85" />
      <path d="M30 4h4v4h-4zM34 6h4v4h-4zM14 40h4v4h-4zM10 38h4v4h-4z" fill="currentColor" />
      {/* Monitor */}
      <rect x="15" y="16" width="18" height="14" stroke="currentColor" strokeWidth="2.5" fill="none" />
      <rect x="21" y="30" width="6" height="3" fill="currentColor" />
      <rect x="17" y="33" width="14" height="2" fill="currentColor" />
      <text
        x="24"
        y="26"
        textAnchor="middle"
        fill="currentColor"
        fontSize={label.length >= 2 ? '8' : '9'}
        fontWeight="700"
        fontFamily="monospace"
      >
        {label}
      </text>
    </svg>
  );
}

function HeartNumberIcon({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className="h-full w-full" shapeRendering="crispEdges">
      <path
        d="M12 12h8v4h8v-4h8v4h4v12h-4v4h-4v4h-4v4h-8v-4h-4v-4h-4v-4H8V16h4v-4z"
        fill="currentColor"
        opacity="0.9"
      />
      <text
        x="24"
        y="28"
        textAnchor="middle"
        fill="#000000"
        fontSize="10"
        fontWeight="800"
        fontFamily="monospace"
      >
        {label}
      </text>
    </svg>
  );
}

function BooksNumberIcon({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className="h-full w-full" shapeRendering="crispEdges">
      <text
        x="24"
        y="17"
        textAnchor="middle"
        fill="currentColor"
        fontSize="11"
        fontWeight="800"
        fontFamily="monospace"
      >
        {label}
      </text>
      {/* Stacked pixel books */}
      <rect x="10" y="21" width="28" height="6" fill="currentColor" opacity="0.9" />
      <rect x="12" y="23" width="22" height="2" fill="#000000" opacity="0.35" />
      <rect x="8" y="29" width="30" height="6" fill="currentColor" opacity="0.75" />
      <rect x="10" y="31" width="24" height="2" fill="#000000" opacity="0.35" />
      <rect x="11" y="37" width="26" height="5" fill="currentColor" />
    </svg>
  );
}

export function BadgeIcon({ slug, className = 'h-9 w-9' }: BadgeIconProps) {
  const renderIcon = () => {
    switch (slug) {
      // Row 1: Visit streaks (looping monitor)
      case '7-day-visit-streak':
        return <LoopMonitorIcon label="7" />;
      case '30-day-visit-streak':
        return <LoopMonitorIcon label="30" />;
      case '45-day-visit-streak':
        return <LoopMonitorIcon label="45" />;
      case '90-day-visit-streak':
        return <LoopMonitorIcon label="90" />;

      // Row 2: Camera, Hello World, Comments, Magic Wand
      case 'photo-finisher':
        return (
          <svg viewBox="0 0 48 48" fill="none" className="h-full w-full" shapeRendering="crispEdges">
            <rect x="18" y="10" width="12" height="4" fill="currentColor" />
            <rect x="8" y="14" width="32" height="22" fill="currentColor" />
            <circle cx="24" cy="25" r="7" fill="#000000" />
            <circle cx="24" cy="25" r="3.5" fill="currentColor" />
            <rect x="33" y="18" width="3" height="3" fill="#000000" />
          </svg>
        );
      case 'hello-world':
        return (
          <svg viewBox="0 0 48 48" fill="none" className="h-full w-full">
            <text
              x="24"
              y="22"
              textAnchor="middle"
              fill="currentColor"
              fontSize="10"
              fontWeight="800"
              fontFamily="monospace"
              letterSpacing="0.5"
            >
              HELLO
            </text>
            <text
              x="24"
              y="34"
              textAnchor="middle"
              fill="currentColor"
              fontSize="10"
              fontWeight="800"
              fontFamily="monospace"
              letterSpacing="0.5"
            >
              WORLD
            </text>
          </svg>
        );
      case 'discussion-debut':
        return (
          <svg viewBox="0 0 48 48" fill="none" className="h-full w-full" shapeRendering="crispEdges">
            <path d="M8 12h22v14H16l-6 5v-5H8V12z" fill="currentColor" opacity="0.9" />
            <rect x="12" y="17" width="14" height="2" fill="#000000" />
            <rect x="12" y="21" width="10" height="2" fill="#000000" />
            <path d="M22 22h18v12h-4v5l-5-5h-9V22z" fill="currentColor" opacity="0.65" />
          </svg>
        );
      case 'first-wish':
        return (
          <svg viewBox="0 0 48 48" fill="none" className="h-full w-full" shapeRendering="crispEdges">
            <path d="M10 34l18-18 4 4-18 18z" fill="currentColor" />
            <path d="M26 14l4-4 4 4-4 4z" fill="currentColor" />
            <rect x="33" y="8" width="3" height="3" fill="currentColor" />
            <rect x="19" y="8" width="3" height="3" fill="currentColor" />
            <rect x="37" y="18" width="3" height="3" fill="currentColor" />
            <rect x="28" y="28" width="3" height="3" fill="currentColor" />
          </svg>
        );

      // Row 3: Article, 10 Books, Lightbulb, Flag 4
      case 'first-article':
        return (
          <svg viewBox="0 0 48 48" fill="none" className="h-full w-full" shapeRendering="crispEdges">
            <rect x="10" y="8" width="24" height="32" fill="currentColor" opacity="0.9" />
            <rect x="14" y="14" width="16" height="3" fill="#000000" />
            <rect x="14" y="20" width="16" height="3" fill="#000000" />
            <rect x="14" y="26" width="10" height="3" fill="#000000" />
            <rect x="28" y="28" width="10" height="10" fill="currentColor" stroke="#000000" strokeWidth="2" />
            <path d="M31 33l2 2 3-4" stroke="#000000" strokeWidth="2" fill="none" />
          </svg>
        );
      case 'knowledge-seeker':
        return <BooksNumberIcon label="10" />;
      case 'idea-influencer':
        return (
          <svg viewBox="0 0 48 48" fill="none" className="h-full w-full" shapeRendering="crispEdges">
            <path d="M16 10h16v4h4v12h-4v6H16v-6h-4V14h4v-4z" fill="currentColor" />
            <rect x="19" y="34" width="10" height="4" fill="currentColor" opacity="0.8" />
            <rect x="21" y="39" width="6" height="3" fill="currentColor" opacity="0.65" />
            <rect x="22" y="18" width="4" height="10" fill="#000000" opacity="0.4" />
          </svg>
        );
      case '4-week-article-publishing-streak':
        return (
          <svg viewBox="0 0 48 48" fill="none" className="h-full w-full" shapeRendering="crispEdges">
            <rect x="12" y="8" width="4" height="32" fill="currentColor" />
            <path d="M16 10h22l-5 8 5 8H16V10z" fill="currentColor" opacity="0.9" />
            <text x="24" y="22" textAnchor="middle" fill="#000000" fontSize="11" fontWeight="800" fontFamily="monospace">
              4
            </text>
          </svg>
        );

      // Row 4: Flame 4, Hearts
      case '4-week-wish-vote-streak':
        return (
          <svg viewBox="0 0 48 48" fill="none" className="h-full w-full" shapeRendering="crispEdges">
            <path
              d="M24 6h4v6h4v6h4v12h-4v6h-4v4h-8v-4h-4v-6h-4V20h4v-6h4v-4h4V6z"
              fill="currentColor"
            />
            <text x="24" y="30" textAnchor="middle" fill="#000000" fontSize="12" fontWeight="800" fontFamily="monospace">
              4
            </text>
          </svg>
        );
      case '30-day-like-streak':
        return <HeartNumberIcon label="30" />;
      case '45-day-like-streak':
        return <HeartNumberIcon label="45" />;
      case '90-day-like-streak':
        return <HeartNumberIcon label="90" />;

      // Row 5: Comment streak, 20 Books, Polls
      case '90-day-comment-streak':
        return <HeartNumberIcon label="90" />;
      case 'avid-reader':
        return <BooksNumberIcon label="20" />;
      case 'poll-participant':
        return (
          <svg viewBox="0 0 48 48" fill="none" className="h-full w-full" shapeRendering="crispEdges">
            <rect x="11" y="11" width="26" height="26" fill="currentColor" />
            <path d="M17 24l5 5 10-11" stroke="#000000" strokeWidth="4" fill="none" />
          </svg>
        );
      case 'poll-regular':
        return (
          <svg viewBox="0 0 48 48" fill="none" className="h-full w-full" shapeRendering="crispEdges">
            <rect x="8" y="10" width="18" height="18" fill="currentColor" />
            <path d="M12 19l4 4 6-7" stroke="#000000" strokeWidth="3" fill="none" />
            <rect x="22" y="22" width="18" height="18" fill="currentColor" stroke="#000000" strokeWidth="2" />
            <path d="M26 31l4 4 6-7" stroke="#000000" strokeWidth="3" fill="none" />
          </svg>
        );

      // Row 6: Mobile
      case 'builder-on-the-go':
        return (
          <svg viewBox="0 0 48 48" fill="none" className="h-full w-full" shapeRendering="crispEdges">
            <rect x="14" y="6" width="20" height="36" fill="currentColor" />
            <rect x="17" y="11" width="14" height="22" fill="#000000" />
            <rect x="22" y="36" width="4" height="3" fill="#000000" />
            <rect x="20" y="15" width="3" height="3" fill="currentColor" />
            <rect x="25" y="15" width="3" height="3" fill="currentColor" />
            <rect x="20" y="20" width="3" height="3" fill="currentColor" />
            <rect x="25" y="20" width="3" height="3" fill="currentColor" />
            <rect x="20" y="25" width="3" height="3" fill="currentColor" />
            <rect x="25" y="25" width="3" height="3" fill="currentColor" />
          </svg>
        );

      default:
        return (
          <svg viewBox="0 0 48 48" fill="none" className="h-full w-full" shapeRendering="crispEdges">
            <rect x="12" y="12" width="24" height="24" stroke="currentColor" strokeWidth="3" />
          </svg>
        );
    }
  };

  return <div className={`inline-flex shrink-0 items-center justify-center ${className}`}>{renderIcon()}</div>;
}