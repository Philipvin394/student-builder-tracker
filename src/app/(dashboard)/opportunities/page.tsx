'use client';

import { useState } from 'react';
import { Bookmark, ExternalLink } from 'lucide-react';
import { INITIAL_OPPORTUNITIES, type OpportunityItem } from '@/data/seed';
import { useTracker } from '@/lib/useTracker';

const TABS: { label: string; value: 'ALL' | OpportunityItem['category'] }[] = [
  { label: 'All', value: 'ALL' },
  { label: 'Hackathons', value: 'HACKATHON' },
  { label: 'Student rewards', value: 'REWARD' },
  { label: 'Learning', value: 'LEARNING' },
];

export default function OpportunitiesPage() {
  const { savedOpportunityIds, toggleSaveOpportunity } = useTracker();
  const [tab, setTab] = useState<'ALL' | OpportunityItem['category']>('ALL');

  const items =
    tab === 'ALL'
      ? INITIAL_OPPORTUNITIES
      : INITIAL_OPPORTUNITIES.filter((o) => o.category === tab);

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-neutral-800 pb-5">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest text-neutral-500">
            Explore / AWS Opportunities
          </p>
          <h1 className="mt-1 font-sans text-3xl font-semibold tracking-tight text-white">
            Build what&apos;s next.
          </h1>
          <p className="mt-1 text-sm text-neutral-400">
            AWS learning, student rewards, and builder opportunities in one place.
          </p>
        </div>

        <span className="border border-[#72ef36]/60 bg-[#72ef36]/10 px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#72ef36]">
          Curated from AWS
        </span>
      </div>

      {/* Category tabs */}
      <div className="flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button
            key={t.value}
            onClick={() => setTab(t.value)}
            className={`cursor-pointer px-3.5 py-1.5 font-mono text-xs font-bold uppercase tracking-wider transition ${
              tab === t.value
                ? 'bg-[#72ef36] text-black'
                : 'border border-neutral-700 bg-black text-neutral-300 hover:border-neutral-500'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Cards */}
      <div className="space-y-4">
        {items.map((opp) => {
          const isSaved = savedOpportunityIds.includes(opp.id);
          return (
            <article
              key={opp.id}
              className="border border-neutral-800 bg-black p-6"
            >
              <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#72ef36]">
                {opp.badgeText}
              </p>
              <h2 className="mt-2 font-sans text-xl font-semibold text-white">
                {opp.title}
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-neutral-400">
                {opp.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {opp.meta.map((tag) => (
                  <span
                    key={tag}
                    className="border border-neutral-700 bg-neutral-950 px-2.5 py-1 font-mono text-[11px] text-neutral-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={opp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#72ef36] px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-black transition hover:bg-[#82f54a]"
                >
                  Open official link
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>

                <button
                  onClick={() => toggleSaveOpportunity(opp.id)}
                  className={`inline-flex cursor-pointer items-center gap-2 border px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider transition ${
                    isSaved
                      ? 'border-purple-500 bg-purple-500/20 text-purple-300'
                      : 'border-neutral-700 bg-black text-neutral-300 hover:border-neutral-500'
                  }`}
                >
                  <Bookmark className="h-3.5 w-3.5" />
                  {isSaved ? 'Saved' : 'Save'}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}