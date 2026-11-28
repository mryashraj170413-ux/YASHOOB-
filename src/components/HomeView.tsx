import React from 'react';
import {
  Search,
  ArrowRight,
  Compass,
  Lightbulb,
  FileText,
  Type as TypeIcon,
  TrendingUp,
  Image as ImageIcon,
  Film,
  Bookmark,
  Copy,
  Clapperboard,
  Clock,
  Globe,
  RefreshCw,
} from 'lucide-react';
import { KnowledgeCategory, KnowledgeItem, NavTab, ToolId, UserProfile } from '../types';
import { KnowledgeCard } from './KnowledgeCard';

interface HomeViewProps {
  profile: UserProfile;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSearchSubmit: () => void;
  featuredDaily: KnowledgeItem;
  amazingFacts: KnowledgeItem[];
  trendingTopics: KnowledgeItem[];
  recentlyViewed: KnowledgeItem[];
  savedIds: Set<string>;
  isLoadingTrends: boolean;
  onFetchTrends: () => void;
  onOpenItem: (item: KnowledgeItem) => void;
  onToggleSave: (item: KnowledgeItem) => void;
  onCopy: (text: string, label?: string) => void;
  onShare: (item: KnowledgeItem) => void;
  onNavigateTab: (tab: NavTab) => void;
  onLaunchTool: (tool: ToolId, topic?: string, category?: KnowledgeCategory) => void;
  onClearRecent: () => void;
}

const TOOL_CARDS: Array<{
  id: ToolId;
  title: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'idea', title: 'Video Idea Generator', desc: 'Shorts, Reels & long-form concepts', icon: Lightbulb },
  { id: 'script', title: 'AI Script Writer', desc: 'Hook, intro, body, ending & CTA', icon: FileText },
  { id: 'title', title: 'Title Generator', desc: 'High-CTR titles for any topic', icon: TypeIcon },
  { id: 'seo', title: 'YouTube SEO Tool', desc: 'Descriptions, tags, keywords & hashtags', icon: TrendingUp },
  { id: 'thumbnail', title: 'Thumbnail Concepts', desc: 'Overlay text, layout & visual cues', icon: ImageIcon },
  { id: 'videoPrompt', title: 'AI Video Prompts', desc: 'Cinematic prompts for video models', icon: Film },
];

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export const HomeView: React.FC<HomeViewProps> = ({
  profile,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  featuredDaily,
  amazingFacts,
  trendingTopics,
  recentlyViewed,
  savedIds,
  isLoadingTrends,
  onFetchTrends,
  onOpenItem,
  onToggleSave,
  onCopy,
  onShare,
  onNavigateTab,
  onLaunchTool,
  onClearRecent,
}) => {
  const query = searchQuery.trim().toLowerCase();
  const quickMatches = query
    ? [...amazingFacts, featuredDaily, ...trendingTopics].filter(
        (item, index, self) =>
          self.findIndex((x) => x.id === item.id) === index &&
          (item.title.toLowerCase().includes(query) ||
            item.summary.toLowerCase().includes(query) ||
            item.category.toLowerCase().includes(query)),
      )
    : [];

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Greeting + Search Hero */}
      <section className="relative rounded-3xl bg-white dark:bg-[#0B1224] border border-slate-200 dark:border-white/[0.08] p-5 sm:p-8 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-blue-600/15 dark:bg-blue-600/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-12 w-64 h-64 rounded-full bg-violet-600/10 dark:bg-violet-600/15 blur-3xl"
        />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-blue-600 dark:text-blue-400">
              {getGreeting()}, {profile.displayName || 'Creator'} · Discover More. Know More.
            </p>
            <h1 className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
              Explore verified knowledge and turn discoveries into videos
            </h1>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              onSearchSubmit();
            }}
            className="w-full lg:max-w-md"
          >
            <label htmlFor="home-search" className="sr-only">
              Search knowledge, facts, and topics
            </label>
            <div className="relative flex items-center">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 pointer-events-none" />
              <input
                id="home-search"
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search facts, topics, or video ideas..."
                className="w-full min-h-[48px] pl-11 pr-24 rounded-2xl bg-slate-50 dark:bg-[#060913] border border-slate-200 dark:border-white/[0.1] text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="submit"
                className="absolute right-1.5 min-h-[38px] px-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium transition-colors"
              >
                Explore
              </button>
            </div>
          </form>
        </div>

        {query && (
          <div className="relative z-10 mt-5 pt-5 border-t border-slate-200 dark:border-white/[0.08]">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                {quickMatches.length} instant {quickMatches.length === 1 ? 'match' : 'matches'} for “{searchQuery}”
              </p>
              <button
                type="button"
                onClick={() => onLaunchTool('idea', searchQuery)}
                className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 min-h-[36px]"
              >
                <span>Generate video ideas for “{searchQuery}”</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            {quickMatches.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {quickMatches.slice(0, 4).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onOpenItem(item)}
                    className="text-left p-3.5 rounded-2xl bg-slate-50 dark:bg-[#0D1426] border border-slate-200 dark:border-white/[0.08] hover:border-blue-500/40 transition-colors"
                  >
                    <div className="text-xs text-blue-600 dark:text-blue-400 font-medium">
                      {item.category} · {item.readTime}
                    </div>
                    <div className="mt-1 font-display text-sm font-semibold text-slate-900 dark:text-white line-clamp-1">
                      {item.title}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </section>

      {/* Daily Featured Knowledge */}
      <section aria-labelledby="daily-featured-heading">
        <div className="flex items-center justify-between gap-4 mb-4">
          <h2 id="daily-featured-heading" className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            Daily Featured Knowledge
          </h2>
          <button
            type="button"
            onClick={() => onNavigateTab('explore')}
            className="min-h-[40px] px-2 text-xs sm:text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 whitespace-nowrap"
          >
            <span>Browse daily library</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden bg-white dark:bg-[#0D1426] border border-slate-200 dark:border-white/[0.08] items-stretch">
          <button
            type="button"
            onClick={() => onOpenItem(featuredDaily)}
            className="lg:col-span-6 relative min-h-[220px] sm:min-h-[280px] lg:h-full overflow-hidden bg-slate-900 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            {featuredDaily.imageUrl && (
              <img
                src={featuredDaily.imageUrl}
                alt={featuredDaily.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
            <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs text-slate-200">
              <span className="font-medium">Featured Insight</span>
              <span className="font-mono text-[11px]">{featuredDaily.readTime}</span>
            </div>
          </button>

          <div className="lg:col-span-6 p-5 sm:p-7 flex flex-col justify-between gap-5">
            <div>
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-2.5">
                <span className="font-semibold text-blue-600 dark:text-blue-400">{featuredDaily.category}</span>
                <span aria-hidden="true">·</span>
                <span>{featuredDaily.sourceLabel}</span>
              </div>

              <button
                type="button"
                onClick={() => onOpenItem(featuredDaily)}
                className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-md"
              >
                <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white leading-snug text-balance hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  {featuredDaily.title}
                </h3>
              </button>

              <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {featuredDaily.summary}
              </p>
              <p className="mt-2.5 text-sm text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3">
                {featuredDaily.details}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-white/[0.06] flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onToggleSave(featuredDaily)}
                  className={`min-h-[44px] px-3.5 rounded-xl border text-xs font-medium flex items-center gap-1.5 transition-colors ${
                    savedIds.has(featuredDaily.id)
                      ? 'bg-blue-600/15 border-blue-500/40 text-blue-600 dark:text-blue-400'
                      : 'border-slate-200 dark:border-white/[0.1] text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/[0.05]'
                  }`}
                >
                  <Bookmark className={`w-4 h-4 ${savedIds.has(featuredDaily.id) ? 'fill-current' : ''}`} />
                  <span>{savedIds.has(featuredDaily.id) ? 'Saved' : 'Save'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onCopy(`${featuredDaily.title}\n\n${featuredDaily.details}`, 'Copied daily knowledge')}
                  aria-label="Copy daily knowledge"
                  className="min-h-[44px] min-w-[44px] rounded-xl border border-slate-200 dark:border-white/[0.1] text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/[0.05] flex items-center justify-center"
                >
                  <Copy className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => onLaunchTool('script', featuredDaily.title, featuredDaily.category)}
                className="min-h-[44px] px-4 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white text-xs sm:text-sm font-semibold flex items-center gap-2 whitespace-nowrap"
              >
                <Clapperboard className="w-4 h-4" />
                <span>Turn Into Script</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Topics (Real Grounded Discovery) */}
      <section aria-labelledby="trending-heading">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h2 id="trending-heading" className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              Trending Topics
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Live web-grounded topics discovered via Google Search for creators and learners
            </p>
          </div>
          <button
            type="button"
            onClick={onFetchTrends}
            disabled={isLoadingTrends}
            className="min-h-[44px] px-4 rounded-xl bg-slate-900 dark:bg-white/[0.08] hover:bg-slate-800 dark:hover:bg-white/[0.12] text-white text-xs font-semibold flex items-center gap-2 transition-colors disabled:opacity-60 whitespace-nowrap"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoadingTrends ? 'animate-spin' : ''}`} />
            <span>{trendingTopics.length > 0 ? 'Refresh Live Trends' : 'Fetch Live Trends'}</span>
          </button>
        </div>

        {isLoadingTrends ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[0, 1, 2].map((skeleton) => (
              <div
                key={skeleton}
                className="rounded-2xl bg-white dark:bg-[#0D1426] border border-slate-200 dark:border-white/[0.08] p-5 space-y-3 animate-pulse"
              >
                <div className="h-3 w-28 rounded bg-slate-200 dark:bg-slate-800" />
                <div className="h-5 w-4/5 rounded bg-slate-200 dark:bg-slate-800" />
                <div className="h-12 w-full rounded bg-slate-100 dark:bg-slate-800/60" />
              </div>
            ))}
          </div>
        ) : trendingTopics.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {trendingTopics.slice(0, 3).map((topic) => (
              <KnowledgeCard
                key={topic.id}
                item={topic}
                compact
                isSaved={savedIds.has(topic.id)}
                onOpen={onOpenItem}
                onToggleSave={onToggleSave}
                onCopy={onCopy}
                onShare={onShare}
                onCreateWithAi={(t, c) => onLaunchTool('idea', t, c)}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl bg-white dark:bg-[#0D1426] border border-slate-200 dark:border-white/[0.08] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-blue-600/10 dark:bg-blue-500/15 flex items-center justify-center shrink-0">
                <Globe className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                  Load real-time grounded trends on demand
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 max-w-xl">
                  YASHOOB never fabricates fake trending feeds. Tap Fetch Live Trends to search current topics with verified web citations.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onFetchTrends}
              className="min-h-[44px] px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold whitespace-nowrap shrink-0"
            >
              Fetch Live Trends
            </button>
          </div>
        )}
      </section>

      {/* Amazing Facts Preview */}
      <section aria-labelledby="facts-heading">
        <div className="flex items-center justify-between gap-4 mb-4">
          <h2 id="facts-heading" className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            Amazing Facts
          </h2>
          <button
            type="button"
            onClick={() => onNavigateTab('explore')}
            className="min-h-[40px] px-2 text-xs sm:text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 whitespace-nowrap"
          >
            <span>Explore all facts</span>
            <Compass className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {amazingFacts.slice(0, 3).map((fact) => (
            <KnowledgeCard
              key={fact.id}
              item={fact}
              isSaved={savedIds.has(fact.id)}
              onOpen={onOpenItem}
              onToggleSave={onToggleSave}
              onCopy={onCopy}
              onShare={onShare}
              onCreateWithAi={(t, c) => onLaunchTool('idea', t, c)}
            />
          ))}
        </div>
      </section>

      {/* AI Creator Tools Grid */}
      <section aria-labelledby="tools-heading">
        <div className="flex items-center justify-between gap-4 mb-4">
          <div>
            <h2 id="tools-heading" className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              AI Creator Studio
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Six specialized tools for YouTube Shorts, Instagram Reels, and long-form videos
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab('ai-tools')}
            className="min-h-[40px] px-2 text-xs sm:text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 whitespace-nowrap"
          >
            <span>Open Studio</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {TOOL_CARDS.map((tool) => {
            const Icon = tool.icon;
            return (
              <button
                key={tool.id}
                type="button"
                onClick={() => onLaunchTool(tool.id)}
                className="group text-left p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#0D1426] border border-slate-200 dark:border-white/[0.08] hover:border-blue-500/50 transition-colors flex items-start gap-3.5 min-h-[84px]"
              >
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-600/15 to-violet-600/20 border border-blue-500/20 flex items-center justify-center shrink-0 group-hover:from-blue-600 group-hover:to-violet-600 transition-colors">
                  <Icon className="w-5 h-5 text-blue-600 dark:text-blue-400 group-hover:text-white transition-colors" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-sm sm:text-base font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {tool.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                    {tool.desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Recently Viewed */}
      <section aria-labelledby="recent-heading">
        <div className="flex items-center justify-between gap-4 mb-3">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-slate-400" />
            <h2 id="recent-heading" className="font-display text-base sm:text-lg font-bold text-slate-900 dark:text-white">
              Recently Viewed
            </h2>
          </div>
          {recentlyViewed.length > 0 && (
            <button
              type="button"
              onClick={onClearRecent}
              className="min-h-[36px] px-2 text-xs text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            >
              Clear history
            </button>
          )}
        </div>

        {recentlyViewed.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 dark:border-white/[0.1] p-5 text-sm text-slate-500 dark:text-slate-400">
            Items you open across Daily Knowledge, Amazing Facts, and Trending Topics will appear here for quick access.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {recentlyViewed.slice(0, 4).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenItem(item)}
                className="text-left p-4 rounded-2xl bg-white dark:bg-[#0D1426] border border-slate-200 dark:border-white/[0.08] hover:border-blue-500/40 transition-colors"
              >
                <div className="text-xs text-blue-600 dark:text-blue-400 font-medium">
                  {item.category} · {item.readTime}
                </div>
                <h3 className="mt-1 font-display text-sm font-semibold text-slate-900 dark:text-white line-clamp-2">
                  {item.title}
                </h3>
              </button>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
