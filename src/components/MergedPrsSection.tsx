import React, { useState } from 'react';
import { ArrowUpRight, GitMerge, RefreshCw, X } from 'lucide-react';
import { MergedPR, PROFILE, VERIFIED_MERGED_PRS } from '../data/portfolio';

interface GitHubSearchItem {
  id: number;
  number: number;
  title: string;
  html_url: string;
  repository_url: string;
  closed_at: string | null;
  body?: string | null;
}

function formatDate(isoDate: string): string {
  const d = new Date(isoDate);
  if (Number.isNaN(d.getTime())) return isoDate;
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
  });
}

export const MergedPrsSection: React.FC = () => {
  const [prs, setPrs] = useState<MergedPR[]>(VERIFIED_MERGED_PRS);
  const [repoFilter, setRepoFilter] = useState<'all' | 'mofa-org/mofa' | 'other'>('all');
  const [syncState, setSyncState] = useState<'idle' | 'loading' | 'synced' | 'error'>('idle');
  const [syncMessage, setSyncMessage] = useState<string>('');
  const [selectedPr, setSelectedPr] = useState<MergedPR | null>(null);

  const handleSyncGitHub = async () => {
    setSyncState('loading');
    setSyncMessage('');
    try {
      const res = await fetch(
        `https://api.github.com/search/issues?q=author:${PROFILE.githubHandle}+type:pr+is:merged&sort=updated&order=desc&per_page=20`,
        {
          headers: {
            Accept: 'application/vnd.github+json',
          },
        }
      );
      if (!res.ok) {
        throw new Error(`GitHub API returned ${res.status}`);
      }
      const data = (await res.json()) as { items?: GitHubSearchItem[] };
      const items = data.items || [];

      const byUrl = new Map(VERIFIED_MERGED_PRS.map((p) => [p.url, p]));
      const mergedList: MergedPR[] = [];

      for (const item of items) {
        const repoName = item.repository_url.split('repos/')[1] || 'unknown';
        // Skip redundant personal fork PR that mirrors upstream mofa-org/mofa#765
        if (repoName === `${PROFILE.githubHandle}/mofa`) {
          continue;
        }
        const existing = byUrl.get(item.html_url);
        if (existing) {
          mergedList.push(existing);
        } else {
          mergedList.push({
            id: `gh-${item.id}`,
            number: item.number,
            repo: repoName,
            title: item.title,
            url: item.html_url,
            mergedAt: item.closed_at || new Date().toISOString(),
            language: repoName.includes('mofa') ? 'Rust' : 'TypeScript',
            summary:
              (item.body || '').replace(/[#*`]/g, '').trim().slice(0, 200) ||
              `Merged pull request #${item.number} in ${repoName}.`,
          });
        }
      }

      if (mergedList.length > 0) {
        setPrs(mergedList);
        setSyncState('synced');
        setSyncMessage(`Synced ${mergedList.length} merged PRs from GitHub`);
      } else {
        setSyncState('synced');
        setSyncMessage('Verified snapshot up to date');
      }
    } catch {
      setSyncState('error');
      setSyncMessage('Unable to reach GitHub right now; showing verified snapshot.');
    }
  };

  const filteredPrs = prs.filter((pr) => {
    if (repoFilter === 'all') return true;
    if (repoFilter === 'mofa-org/mofa') return pr.repo === 'mofa-org/mofa';
    return pr.repo !== 'mofa-org/mofa';
  });

  return (
    <section id="merged-prs" className="py-14 sm:py-20 border-b border-[#DDD8C9]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Header + Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
          <div>
            <p className="text-xs font-semibold text-[#3D6B4F] mb-2">
              03. Open Source &amp; Upstream Contributions
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#1B241E]">
              Merged Pull Requests
            </h2>
            <p className="mt-2 text-sm text-[#526056] max-w-2xl">
              Production concurrency, error-handling, and timeout-safety patches merged into upstream agent frameworks and TypeScript repositories.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="tablist"
              aria-label="Filter pull requests by repository"
              className="inline-flex items-center gap-1 p-1 bg-[#EFECE1] border border-[#DDD8C9] rounded-lg"
            >
              {[
                { key: 'all', label: 'All PRs' },
                { key: 'mofa-org/mofa', label: 'mofa-org/mofa' },
                { key: 'other', label: 'Other Repos' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={repoFilter === tab.key}
                  onClick={() => setRepoFilter(tab.key as typeof repoFilter)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    repoFilter === tab.key
                      ? 'bg-[#FBF9F3] text-[#1B241E] shadow-xs'
                      : 'text-[#526056] hover:text-[#1B241E]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleSyncGitHub}
              disabled={syncState === 'loading'}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#1B241E] bg-[#FBF9F3] hover:bg-[#EFECE1] border border-[#DDD8C9] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 text-[#3D6B4F] ${
                  syncState === 'loading' ? 'animate-spin' : ''
                }`}
              />
              <span>{syncState === 'loading' ? 'Syncing…' : 'Sync GitHub'}</span>
            </button>
          </div>
        </div>

        {syncMessage && (
          <p
            role="status"
            className={`mb-4 text-xs font-medium ${
              syncState === 'error' ? 'text-[#8C3B2B]' : 'text-[#3D6B4F]'
            }`}
          >
            {syncMessage}
          </p>
        )}

        {/* PR Ledger */}
        <div className="bg-[#FBF9F3] border border-[#DDD8C9] rounded-2xl overflow-hidden">
          <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-3 bg-[#EFECE1]/70 border-b border-[#DDD8C9] text-xs font-semibold text-[#526056]">
            <div className="col-span-2">Repository</div>
            <div className="col-span-5">Pull Request</div>
            <div className="col-span-2">Diff &amp; Scope</div>
            <div className="col-span-2">Merged Date</div>
            <div className="col-span-1 text-right">Status</div>
          </div>

          <div className="divide-y divide-[#EFECE1]">
            {filteredPrs.map((pr) => (
              <div
                key={pr.id}
                onClick={() => setSelectedPr(pr)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedPr(pr);
                  }
                }}
                role="button"
                tabIndex={0}
                className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 px-5 sm:px-6 py-4 sm:py-5 items-start md:items-center hover:bg-[#F7F4EC] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#3D6B4F]"
              >
                {/* Repo + PR Number */}
                <div className="md:col-span-2">
                  <div className="font-mono text-xs font-medium text-[#1B241E]">
                    {pr.repo}
                  </div>
                  <div className="text-xs text-[#526056] mt-0.5 tabular-nums">
                    #{pr.number} · {pr.language}
                  </div>
                </div>

                {/* Title & Issue */}
                <div className="md:col-span-5 pr-2">
                  <div className="text-sm font-semibold text-[#1B241E] leading-snug">
                    {pr.title}
                  </div>
                  <p className="text-xs text-[#526056] mt-1 line-clamp-1">
                    {pr.fixesIssue ? `Fixes ${pr.fixesIssue} · ` : ''}
                    {pr.summary}
                  </p>
                </div>

                {/* Diff stats */}
                <div className="md:col-span-2 font-mono text-xs tabular-nums">
                  {pr.additions !== undefined && pr.deletions !== undefined ? (
                    <div className="flex items-center gap-2">
                      <span className="text-[#3D6B4F]">+{pr.additions}</span>
                      <span className="text-[#7B4B3A]">-{pr.deletions}</span>
                      {pr.changedFiles !== undefined && (
                        <span className="text-[#526056]">
                          · {pr.changedFiles} {pr.changedFiles === 1 ? 'file' : 'files'}
                        </span>
                      )}
                    </div>
                  ) : (
                    <span className="text-[#526056]">Verified Commit</span>
                  )}
                </div>

                {/* Date */}
                <div className="md:col-span-2 font-mono text-xs text-[#526056] tabular-nums">
                  {formatDate(pr.mergedAt)}
                </div>

                {/* Explicit Text + Icon Status */}
                <div className="md:col-span-1 flex md:justify-end items-center gap-1.5 text-xs font-semibold text-[#3D6B4F]">
                  <GitMerge className="w-3.5 h-3.5 shrink-0" />
                  <span>Merged</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 text-xs text-[#526056]">
          <span>Click any row to inspect the patch summary or open the diff on GitHub.</span>
          <a
            href={`https://github.com/pulls?q=is%3Apr+author%3A${PROFILE.githubHandle}+is%3Amerged`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-[#3D6B4F] hover:text-[#2F553E]"
          >
            <span>View full PR archive on GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* PR Detail Modal */}
      {selectedPr && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pr-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1B241E]/45 backdrop-blur-xs"
          onClick={() => setSelectedPr(null)}
        >
          <div
            className="w-full max-w-xl bg-[#FBF9F3] border border-[#DDD8C9] rounded-2xl p-6 sm:p-7 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#EFECE1]">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-[#3D6B4F] mb-1">
                  <span>{selectedPr.repo}</span>
                  <span>·</span>
                  <span>PR #{selectedPr.number}</span>
                  <span>·</span>
                  <span>{selectedPr.language}</span>
                </div>
                <h3
                  id="pr-modal-title"
                  className="font-serif text-xl font-semibold text-[#1B241E]"
                >
                  {selectedPr.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPr(null)}
                aria-label="Close pull request details"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[#DDD8C9] bg-[#F7F4EC] text-[#1B241E] hover:bg-[#EFECE1] cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="py-5 space-y-4">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#526056]">
                <span className="inline-flex items-center gap-1 font-semibold text-[#3D6B4F]">
                  <GitMerge className="w-3.5 h-3.5" />
                  Merged {formatDate(selectedPr.mergedAt)}
                </span>
                {selectedPr.fixesIssue && (
                  <span>Closes {selectedPr.fixesIssue}</span>
                )}
                {selectedPr.additions !== undefined && (
                  <span className="font-mono tabular-nums">
                    +{selectedPr.additions} / -{selectedPr.deletions} lines across{' '}
                    {selectedPr.changedFiles}{' '}
                    {selectedPr.changedFiles === 1 ? 'file' : 'files'}
                  </span>
                )}
              </div>

              <p className="text-sm leading-relaxed text-[#1B241E]/90">
                {selectedPr.summary}
              </p>
            </div>

            <div className="pt-4 border-t border-[#EFECE1] flex items-center justify-end gap-3">
              <a
                href={selectedPr.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#FBF9F3] bg-[#3D6B4F] hover:bg-[#2F553E] rounded-lg"
              >
                <span>Open PR on GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={() => setSelectedPr(null)}
                className="px-4 py-2 text-xs font-semibold text-[#1B241E] bg-[#EFECE1] hover:bg-[#DDD8C9] rounded-lg cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
