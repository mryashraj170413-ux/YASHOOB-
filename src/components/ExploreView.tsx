import React, { useState } from 'react';
import { Search, RefreshCw, AlertCircle, Globe, Sparkles, Compass } from 'lucide-react';
import { KNOWLEDGE_CATEGORIES, KnowledgeCategory, KnowledgeItem } from '../types';
import { KnowledgeCard } from './KnowledgeCard';

interface ExploreViewProps {
  items: KnowledgeItem[];
  trendingTopics: KnowledgeItem[];
  searchQuery: string;
  onSearchChange: (q: string) => void;
  savedIds: Set<string>;
  isLoadingTrends: boolean;
  trendsError: string | null;
  onFetchTrends: (focus: string) => void;
  isLoadingDaily: boolean;
  dailyError: string | null;
  onRefreshDaily: (category: KnowledgeCategory) => void;
  onOpenItem: (item: KnowledgeItem) => void;
  onToggleSave: (item: KnowledgeItem) => void;
  onCopy: (text: string, label?: string) => void;
  onShare: (item: KnowledgeItem) => void;
  onCreateWithAi: (topic: string, category: KnowledgeCategory) => void;
}

type ExploreSubTab = 'daily' | 'facts' | 'trending';

const TREND_FOCUSES = ['All', 'Video Creation', 'Educational Content', 'General Knowledge'];

export const ExploreView: React.FC<ExploreViewProps> = ({
  items,
  trendingTopics,
  searchQuery,
  onSearchChange,
  savedIds,
  isLoadingTrends,
  trendsError,
  onFetchTrends,
  isLoadingDaily,
  dailyError,
  onRefreshDaily,
  onOpenItem,
  onToggleSave,
  onCopy,
  onShare,
  onCreateWithAi,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<ExploreSubTab>('facts');
  const [selectedCategory, setSelectedCategory] = useState<'All' | KnowledgeCategory>('All');
  const [trendFocus, setTrendFocus] = useState<string>('All');

  const query = searchQuery.trim().toLowerCase();

  const filteredItems = items.filter((item) => {
    const matchesKind =
      activeSubTab === 'daily'
        ? item.kind === 'daily'
        : activeSubTab === 'facts'
          ? item.kind === 'fact' || item.kind === 'daily'
          : false;
    if (!matchesKind) return false;
    if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
    if (query) {
      return (
        item.title.toLowerCase().includes(query) ||
        item.summary.toLowerCase().includes(query) ||
        item.details.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query)
      );
    }
    return true;
  });

  const filteredTrends = trendingTopics.filter((topic) => {
    if (selectedCategory !== 'All' && topic.category !== selectedCategory) return false;
    if (trendFocus !== 'All' && topic.audienceAngle && topic.audienceAngle !== trendFocus) return false;
    if (query) {
      return (
        topic.title.toLowerCase().includes(query) ||
        topic.summary.toLowerCase().includes(query) ||
        topic.category.toLowerCase().includes(query)
      );
    }
    return true;
  });

  const refreshCategory: KnowledgeCategory =
    selectedCategory === 'All' ? 'Science' : selectedCategory;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Explore Knowledge
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Browse curated daily insights, surprising facts, and live Google Search-grounded topics.
          </p>
        </div>

        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Filter by keyword or category..."
            aria-label="Search knowledge and topics"
            className="w-full min-h-[44px] pl-10 pr-4 rounded-xl bg-white dark:bg-[#0D1426] border border-slate-200 dark:border-white/[0.1] text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Sub-navigation segmented tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex p-1 rounded-xl bg-slate-200/70 dark:bg-[#0D1426] border border-slate-200 dark:border-white/[0.08]">
          {[
            { id: 'facts' as ExploreSubTab, label: 'Amazing Facts' },
            { id: 'daily' as ExploreSubTab, label: 'Daily Knowledge' },
            { id: 'trending' as ExploreSubTab, label: 'Trending Topics' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveSubTab(tab.id)}
              className={`min-h-[40px] px-3.5 sm:px-4 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                activeSubTab === tab.id
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeSubTab === 'trending' ? (
          <button
            type="button"
            onClick={() => onFetchTrends(trendFocus)}
            disabled={isLoadingTrends}
            className="min-h-[44px] px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold flex items-center gap-2 transition-colors disabled:opacity-60 whitespace-nowrap shrink-0"
          >
            <RefreshCw className={`w-4 h-4 ${isLoadingTrends ? 'animate-spin' : ''}`} />
            <span>{isLoadingTrends ? 'Searching Web...' : 'Discover Live Trends'}</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onRefreshDaily(refreshCategory)}
            disabled={isLoadingDaily}
            className="min-h-[44px] px-4 rounded-xl border border-slate-200 dark:border-white/[0.12] bg-white dark:bg-[#0D1426] hover:border-blue-500/40 text-slate-800 dark:text-slate-100 text-xs sm:text-sm font-medium flex items-center gap-2 transition-colors disabled:opacity-60 whitespace-nowrap shrink-0"
          >
            <RefreshCw className={`w-4 h-4 text-blue-600 dark:text-blue-400 ${isLoadingDaily ? 'animate-spin' : ''}`} />
            <span>
              {isLoadingDaily ? 'Verifying...' : `Discover Fresh ${refreshCategory}`}
            </span>
          </button>
        )}
      </div>

      {/* Category Filter Strip */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {(['All', ...KNOWLEDGE_CATEGORIES] as const).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`min-h-[40px] px-3.5 rounded-xl text-xs font-medium transition-colors whitespace-nowrap shrink-0 border ${
              selectedCategory === cat
                ? 'bg-blue-600/15 border-blue-500/45 text-blue-600 dark:text-blue-400'
                : 'bg-white dark:bg-[#0D1426] border-slate-200 dark:border-white/[0.08] text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-white/20'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {activeSubTab === 'trending' && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-slate-500 dark:text-slate-400 mr-1">Focus:</span>
          {TREND_FOCUSES.map((focus) => (
            <button
              key={focus}
              type="button"
              onClick={() => setTrendFocus(focus)}
              className={`min-h-[36px] px-3 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                trendFocus === focus
                  ? 'bg-violet-600 text-white'
                  : 'bg-slate-100 dark:bg-white/[0.05] text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {focus}
            </button>
          ))}
        </div>
      )}

      {/* Error messages */}
      {activeSubTab === 'trending' && trendsError && (
        <div
          role="alert"
          className="rounded-2xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-500/30 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
            <p className="text-sm text-red-800 dark:text-red-200">{trendsError}</p>
          </div>
          <button
            type="button"
            onClick={() => onFetchTrends(trendFocus)}
            className="min-h-[40px] px-4 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-semibold shrink-0"
          >
            Retry
          </button>
        </div>
      )}

      {activeSubTab !== 'trending' && dailyError && (
        <div
          role="alert"
          className="rounded-2xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-500/30 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
            <p className="text-sm text-red-800 dark:text-red-200">{dailyError}</p>
          </div>
          <button
            type="button"
            onClick={() => onRefreshDaily(refreshCategory)}
            className="min-h-[40px] px-4 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-semibold shrink-0"
          >
            Retry
          </button>
        </div>
      )}

      {/* Main Grid */}
      {activeSubTab === 'trending' ? (
        isLoadingTrends ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[0, 1, 2, 3, 4, 5].map((n) => (
              <div
                key={n}
                className="rounded-2xl bg-white dark:bg-[#0D1426] border border-slate-200 dark:border-white/[0.08] p-5 space-y-3 animate-pulse"
              >
                <div className="h-3 w-32 rounded bg-slate-200 dark:bg-slate-800" />
                <div className="h-5 w-4/5 rounded bg-slate-200 dark:bg-slate-800" />
                <div className="h-16 w-full rounded bg-slate-100 dark:bg-slate-800/60" />
              </div>
            ))}
          </div>
        ) : filteredTrends.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {filteredTrends.map((topic) => (
              <KnowledgeCard
                key={topic.id}
                item={topic}
                compact
                isSaved={savedIds.has(topic.id)}
                onOpen={onOpenItem}
                onToggleSave={onToggleSave}
                onCopy={onCopy}
                onShare={onShare}
                onCreateWithAi={onCreateWithAi}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl bg-white dark:bg-[#0D1426] border border-slate-200 dark:border-white/[0.08] p-8 sm:p-12 text-center max-w-xl mx-auto">
            <div className="w-12 h-12 rounded-2xl bg-blue-600/10 dark:bg-blue-500/15 flex items-center justify-center mx-auto mb-4">
              <Globe className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              {trendingTopics.length === 0
                ? 'Discover real trending topics via Google Search'
                : 'No trending topics match your current filter'}
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              {trendingTopics.length === 0
                ? 'Fetch live web-grounded topics across Video Creation, Educational Content, and General Knowledge—never fake static lists.'
                : 'Reset your filters or fetch fresh trending topics for this focus.'}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => onFetchTrends(trendFocus)}
                className="min-h-[44px] px-5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold"
              >
                Fetch Live Trends
              </button>
              {trendingTopics.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('All');
                    setTrendFocus('All');
                    onSearchChange('');
                  }}
                  className="min-h-[44px] px-4 rounded-xl border border-slate-200 dark:border-white/[0.12] text-sm font-medium text-slate-700 dark:text-slate-200"
                >
                  Reset Filters
                </button>
              )}
            </div>
          </div>
        )
      ) : isLoadingDaily ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[0, 1, 2].map((n) => (
            <div
              key={n}
              className="rounded-2xl bg-white dark:bg-[#0D1426] border border-slate-200 dark:border-white/[0.08] overflow-hidden animate-pulse"
            >
              <div className="aspect-[16/10] bg-slate-200 dark:bg-slate-800" />
              <div className="p-5 space-y-3">
                <div className="h-3 w-28 rounded bg-slate-200 dark:bg-slate-800" />
                <div className="h-5 w-4/5 rounded bg-slate-200 dark:bg-slate-800" />
                <div className="h-12 w-full rounded bg-slate-100 dark:bg-slate-800/60" />
              </div>
            </div>
          ))}
        </div>
      ) : filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {filteredItems.map((item) => (
            <KnowledgeCard
              key={item.id}
              item={item}
              isSaved={savedIds.has(item.id)}
              onOpen={onOpenItem}
              onToggleSave={onToggleSave}
              onCopy={onCopy}
              onShare={onShare}
              onCreateWithAi={onCreateWithAi}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl bg-white dark:bg-[#0D1426] border border-slate-200 dark:border-white/[0.08] p-8 sm:p-12 text-center max-w-xl mx-auto">
          <div className="w-12 h-12 rounded-2xl bg-blue-600/10 dark:bg-blue-500/15 flex items-center justify-center mx-auto mb-4">
            <Compass className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          </div>
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            No matching knowledge cards found
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Try clearing your search filter, or generate custom video ideas directly in the AI Creator Studio.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                onSearchChange('');
              }}
              className="min-h-[44px] px-4 rounded-xl border border-slate-200 dark:border-white/[0.12] text-sm font-medium text-slate-700 dark:text-slate-200"
            >
              Reset Filters
            </button>
            {searchQuery.trim() && (
              <button
                type="button"
                onClick={() => onCreateWithAi(searchQuery.trim(), refreshCategory)}
                className="min-h-[44px] px-5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>Create Video on “{searchQuery.trim()}”</span>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
