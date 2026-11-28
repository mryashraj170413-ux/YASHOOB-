import React, { useState } from 'react';
import {
  Bookmark,
  Copy,
  Share2,
  Trash2,
  Search,
  Compass,
  Wand2,
  X,
  Eye,
} from 'lucide-react';
import { NavTab, SavedEntry, SavedEntryType } from '../types';

interface SavedViewProps {
  savedEntries: SavedEntry[];
  onRemoveEntry: (id: string) => void;
  onClearAll: () => void;
  onCopy: (text: string, label?: string) => void;
  onShareText: (title: string, text: string) => void;
  onNavigateTab: (tab: NavTab) => void;
}

type SavedFilter =
  | 'all'
  | 'knowledge'
  | 'trend'
  | 'idea_title'
  | 'script'
  | 'seo_thumb'
  | 'prompt';

const FILTERS: Array<{ id: SavedFilter; label: string }> = [
  { id: 'all', label: 'All Saved' },
  { id: 'knowledge', label: 'Facts & Knowledge' },
  { id: 'trend', label: 'Trends' },
  { id: 'idea_title', label: 'Ideas & Titles' },
  { id: 'script', label: 'Scripts' },
  { id: 'seo_thumb', label: 'SEO & Thumbnails' },
  { id: 'prompt', label: 'Video Prompts' },
];

const TYPE_LABEL: Record<SavedEntryType, string> = {
  fact: 'Amazing Fact',
  knowledge: 'Daily Knowledge',
  trend: 'Trending Topic',
  idea: 'Video Idea',
  script: 'Script',
  title: 'Title Pack',
  seo: 'YouTube SEO',
  thumbnail: 'Thumbnail Concept',
  prompt: 'Video Prompt',
};

export const SavedView: React.FC<SavedViewProps> = ({
  savedEntries,
  onRemoveEntry,
  onClearAll,
  onCopy,
  onShareText,
  onNavigateTab,
}) => {
  const [filter, setFilter] = useState<SavedFilter>('all');
  const [query, setQuery] = useState('');
  const [inspecting, setInspecting] = useState<SavedEntry | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);

  const q = query.trim().toLowerCase();

  const filtered = savedEntries.filter((entry) => {
    if (filter === 'knowledge' && entry.type !== 'fact' && entry.type !== 'knowledge') return false;
    if (filter === 'trend' && entry.type !== 'trend') return false;
    if (filter === 'idea_title' && entry.type !== 'idea' && entry.type !== 'title') return false;
    if (filter === 'script' && entry.type !== 'script') return false;
    if (filter === 'seo_thumb' && entry.type !== 'seo' && entry.type !== 'thumbnail') return false;
    if (filter === 'prompt' && entry.type !== 'prompt') return false;
    if (q) {
      return (
        entry.title.toLowerCase().includes(q) ||
        entry.subtitle.toLowerCase().includes(q) ||
        entry.copyText.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Saved Library
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 tabular-nums">
            {savedEntries.length} {savedEntries.length === 1 ? 'saved item' : 'saved items'} stored locally on your device
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search saved library..."
              aria-label="Search saved items"
              className="w-full min-h-[44px] pl-10 pr-4 rounded-xl bg-white dark:bg-[#0D1426] border border-slate-200 dark:border-white/[0.1] text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {savedEntries.length > 0 && (
            confirmClear ? (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    onClearAll();
                    setConfirmClear(false);
                  }}
                  className="min-h-[44px] px-3.5 rounded-xl bg-red-600 text-white text-xs font-semibold"
                >
                  Confirm Clear
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="min-h-[44px] px-3 rounded-xl border border-slate-200 dark:border-white/[0.1] text-xs font-medium text-slate-600 dark:text-slate-300"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="min-h-[44px] px-3.5 rounded-xl border border-slate-200 dark:border-white/[0.1] text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-red-600 dark:hover:text-red-400"
              >
                Clear all
              </button>
            )
          )}
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            className={`min-h-[40px] px-3.5 rounded-xl text-xs font-medium transition-colors whitespace-nowrap shrink-0 border ${
              filter === f.id
                ? 'bg-blue-600 border-blue-600 text-white'
                : 'bg-white dark:bg-[#0D1426] border-slate-200 dark:border-white/[0.08] text-slate-600 dark:text-slate-300 hover:border-blue-500/40'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-3xl bg-white dark:bg-[#0D1426] border border-slate-200 dark:border-white/[0.08] p-8 sm:p-12 text-center max-w-xl mx-auto">
          <div className="w-12 h-12 rounded-2xl bg-blue-600/10 dark:bg-blue-500/15 flex items-center justify-center mx-auto mb-4">
            <Bookmark className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          </div>
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            {savedEntries.length === 0 ? 'Your saved library is empty' : 'No saved items match this filter'}
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            {savedEntries.length === 0
              ? 'Bookmark surprising facts, daily insights, scripts, SEO tags, and prompts to build your personal knowledge and creator vault.'
              : 'Try switching to All Saved or clearing your search query.'}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigateTab('explore')}
              className="min-h-[44px] px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold flex items-center gap-2"
            >
              <Compass className="w-4 h-4" />
              <span>Explore Knowledge</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigateTab('ai-tools')}
              className="min-h-[44px] px-4 rounded-xl border border-slate-200 dark:border-white/[0.12] text-sm font-medium text-slate-700 dark:text-slate-200 flex items-center gap-2"
            >
              <Wand2 className="w-4 h-4" />
              <span>Open AI Studio</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((entry) => (
            <article
              key={entry.id}
              className="rounded-2xl bg-white dark:bg-[#0D1426] border border-slate-200 dark:border-white/[0.08] p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-2">
                  <span className="font-semibold text-blue-600 dark:text-blue-400">
                    {TYPE_LABEL[entry.type]}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="truncate">{entry.subtitle}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setInspecting(entry)}
                  className="text-left w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
                >
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors line-clamp-2">
                    {entry.title}
                  </h3>
                </button>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 line-clamp-3 whitespace-pre-line">
                  {entry.copyText}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-white/[0.06] flex items-center justify-between gap-2">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setInspecting(entry)}
                    aria-label="View saved item"
                    className="min-h-[40px] px-2.5 rounded-xl text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.06] flex items-center gap-1.5"
                  >
                    <Eye className="w-4 h-4" />
                    <span>View</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onCopy(entry.copyText, 'Copied saved item')}
                    aria-label="Copy saved item"
                    className="min-h-[40px] min-w-[40px] rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/[0.06] flex items-center justify-center"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onShareText(entry.title, entry.copyText)}
                    aria-label="Share saved item"
                    className="min-h-[40px] min-w-[40px] rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/[0.06] flex items-center justify-center"
                  >
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onRemoveEntry(entry.id)}
                  aria-label="Delete saved item"
                  className="min-h-[40px] min-w-[40px] rounded-xl text-slate-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 flex items-center justify-center transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Saved Item Inspection Modal */}
      {inspecting && (
        <div
          className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/65 backdrop-blur-sm p-0 md:p-6"
          role="dialog"
          aria-modal="true"
          onClick={() => setInspecting(null)}
        >
          <div
            className="w-full md:max-w-2xl max-h-[88vh] flex flex-col rounded-t-3xl md:rounded-3xl bg-white dark:bg-[#0D1426] border border-slate-200 dark:border-white/[0.1] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 dark:border-white/[0.08]">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                <span className="font-semibold text-blue-600 dark:text-blue-400">
                  {TYPE_LABEL[inspecting.type]}
                </span>
                <span aria-hidden="true"> · </span>
                <span>{inspecting.subtitle}</span>
              </div>
              <button
                type="button"
                onClick={() => setInspecting(null)}
                aria-label="Close modal"
                className="min-h-[44px] min-w-[44px] -mr-2 rounded-xl flex items-center justify-center text-slate-500 hover:bg-slate-100 dark:hover:bg-white/[0.06]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-y-auto p-5 sm:p-6 space-y-4">
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                {inspecting.title}
              </h2>
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#060913] border border-slate-200 dark:border-white/[0.08] text-sm text-slate-700 dark:text-slate-200 whitespace-pre-line leading-relaxed">
                {inspecting.copyText}
              </div>
            </div>

            <div className="p-4 sm:px-6 border-t border-slate-100 dark:border-white/[0.08] flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => onCopy(inspecting.copyText, 'Copied saved content')}
                className="min-h-[44px] px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center gap-2"
              >
                <Copy className="w-4 h-4" />
                <span>Copy Full Text</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
