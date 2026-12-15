"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronUp, ExternalLink, GitMerge } from "lucide-react";

export type PullRequestItem = {
  title: string;
  html_url: string;
  repo: string;
  number: number;
  merged: boolean;
  closed_at: string;
};

const INITIAL_VISIBLE = 6;

function formatMonthYear(iso: string) {
  if (!iso) return "";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    year: "numeric",
  }).format(new Date(iso));
}

export default function OpenSourceList({
  pullRequests,
}: {
  pullRequests: PullRequestItem[];
}) {
  const [expanded, setExpanded] = useState(false);

  const visible = expanded
    ? pullRequests
    : pullRequests.slice(0, INITIAL_VISIBLE);
  const hasMore = pullRequests.length > INITIAL_VISIBLE;

  return (
    <section id="opensource" className="py-10 scroll-mt-16">
      <div className="flex items-baseline justify-between mb-6">
        <h2 className="text-2xl font-bold tracking-tight text-zinc-100">
          Open Source Contributions
        </h2>
        <span className="text-xs font-mono text-zinc-500">
          {pullRequests.length} merged pull requests
        </span>
      </div>

      <div className="divide-y divide-zinc-800/80 rounded-xl border border-zinc-800 bg-zinc-900/20">
        {visible.map((pr) => (
          <Link
            key={pr.html_url}
            href={pr.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-start justify-between gap-4 p-4 hover:bg-zinc-900/50 transition-colors"
          >
            <div className="flex items-start gap-3 min-w-0">
              <span className="mt-0.5 shrink-0">
                <GitMerge className="w-4 h-4 text-violet-400" />
              </span>

              <div className="min-w-0">
                <p className="text-sm font-medium text-zinc-200 group-hover:text-emerald-400 transition-colors truncate sm:whitespace-normal">
                  {pr.title}
                </p>
                <div className="flex flex-wrap items-center gap-2 mt-1 text-xs font-mono text-zinc-500">
                  <span className="text-zinc-400">{pr.repo}</span>
                  <span>#{pr.number}</span>
                  {pr.closed_at && (
                    <>
                      <span>·</span>
                      <span>{formatMonthYear(pr.closed_at)}</span>
                    </>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="px-2 py-0.5 rounded-full text-[11px] font-mono border border-violet-500/30 bg-violet-500/10 text-violet-300">
                Merged
              </span>
              <ExternalLink className="w-3.5 h-3.5 text-zinc-600 group-hover:text-zinc-300 transition-colors hidden sm:block" />
            </div>
          </Link>
        ))}
      </div>

      {hasMore && (
        <div className="mt-4">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-zinc-800 bg-zinc-900/40 hover:border-zinc-700 hover:bg-zinc-900 text-xs font-mono text-zinc-300 transition-colors cursor-pointer"
          >
            {expanded ? (
              <>
                <ChevronUp className="w-3.5 h-3.5" />
                Show less
              </>
            ) : (
              <>
                <ChevronDown className="w-3.5 h-3.5" />
                Show all {pullRequests.length} pull requests
              </>
            )}
          </button>
        </div>
      )}
    </section>
  );
}
