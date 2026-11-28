import React, { useEffect, useMemo, useState } from 'react';
import {
  Home,
  Compass,
  Wand2,
  Bookmark,
  User,
  WifiOff,
  Sun,
  Moon,
} from 'lucide-react';
import {
  AppTheme,
  FeedbackEntry,
  KnowledgeCategory,
  KnowledgeItem,
  NavTab,
  SavedEntry,
  ToolId,
  UserProfile,
} from './types';
import { CURATED_KNOWLEDGE } from './data/curatedKnowledge';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useOnlineStatus } from './hooks/useOnlineStatus';
import { YashoobLogo } from './components/YashoobLogo';
import { HomeView } from './components/HomeView';
import { ExploreView } from './components/ExploreView';
import { AiToolsView } from './components/AiToolsView';
import { SavedView } from './components/SavedView';
import { ProfileView } from './components/ProfileView';
import { DetailSheet } from './components/DetailSheet';
import { Toast } from './components/Toast';

const NAV_ITEMS: Array<{
  id: NavTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'explore', label: 'Explore', icon: Compass },
  { id: 'ai-tools', label: 'AI Tools', icon: Wand2 },
  { id: 'saved', label: 'Saved', icon: Bookmark },
  { id: 'profile', label: 'Profile', icon: User },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [theme, setTheme] = useLocalStorage<AppTheme>('yashoob_theme', 'dark');
  const [profile, setProfile] = useLocalStorage<UserProfile>('yashoob_profile', {
    displayName: 'Creator',
    creatorNiche: 'Science',
    preferredFormat: 'YouTube Shorts',
  });
  const [savedEntries, setSavedEntries] = useLocalStorage<SavedEntry[]>('yashoob_saved', []);
  const [recentlyViewed, setRecentlyViewed] = useLocalStorage<KnowledgeItem[]>('yashoob_recent', []);
  const [liveDailyItems, setLiveDailyItems] = useLocalStorage<KnowledgeItem[]>('yashoob_live_daily', []);
  const [trendingTopics, setTrendingTopics] = useLocalStorage<KnowledgeItem[]>('yashoob_live_trends', []);
  const [feedbackHistory, setFeedbackHistory] = useLocalStorage<FeedbackEntry[]>('yashoob_feedback', []);

  const [selectedTool, setSelectedTool] = useState<ToolId>('idea');
  const [prefillTopic, setPrefillTopic] = useState('');
  const [prefillCategory, setPrefillCategory] = useState<KnowledgeCategory>('Science');
  const [activeDetailItem, setActiveDetailItem] = useState<KnowledgeItem | null>(null);

  const [isLoadingTrends, setIsLoadingTrends] = useState(false);
  const [trendsError, setTrendsError] = useState<string | null>(null);
  const [isLoadingDaily, setIsLoadingDaily] = useState(false);
  const [dailyError, setDailyError] = useState<string | null>(null);

  const [toast, setToast] = useState<{ message: string; variant: 'success' | 'error' } | null>(null);
  const isOnline = useOnlineStatus();

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#060913');
    } else {
      root.classList.remove('dark');
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#F8FAFC');
    }
  }, [theme]);

  const showToast = (message: string, variant: 'success' | 'error' = 'success') => {
    setToast({ message, variant });
    window.setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 2600);
  };

  const allKnowledgeItems = useMemo(
    () => [...liveDailyItems, ...CURATED_KNOWLEDGE],
    [liveDailyItems],
  );

  const featuredDaily = useMemo(
    () => allKnowledgeItems.find((i) => i.kind === 'daily') ?? CURATED_KNOWLEDGE[0],
    [allKnowledgeItems],
  );

  const amazingFacts = useMemo(
    () => allKnowledgeItems.filter((i) => i.kind === 'fact'),
    [allKnowledgeItems],
  );

  const savedIds = useMemo(
    () => new Set(savedEntries.map((entry) => entry.id)),
    [savedEntries],
  );

  const handleCopy = async (text: string, label = 'Copied to clipboard') => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(label);
    } catch {
      showToast('Clipboard access unavailable', 'error');
    }
  };

  const handleShareText = async (title: string, text: string) => {
    if (navigator.share) {
      try {
        await navigator.share({ title, text });
        return;
      } catch {
        // User cancelled or share unsupported; fall back cleanly to copy
      }
    }
    await handleCopy(`${title}\n\n${text}`, 'Copied share text to clipboard');
  };

  const handleShareItem = (item: KnowledgeItem) => {
    handleShareText(item.title, `${item.summary}\n\n— Discovered on YASHOOB`);
  };

  const handleOpenItem = (item: KnowledgeItem) => {
    setActiveDetailItem(item);
    setRecentlyViewed((prev) => {
      const next = [item, ...prev.filter((x) => x.id !== item.id)];
      return next.slice(0, 8);
    });
  };

  const handleToggleSaveKnowledge = (item: KnowledgeItem) => {
    if (savedIds.has(item.id)) {
      setSavedEntries((prev) => prev.filter((e) => e.id !== item.id));
      showToast('Removed from Saved Library');
      return;
    }

    const entryType =
      item.kind === 'daily' ? 'knowledge' : item.kind === 'trend' ? 'trend' : 'fact';

    const newEntry: SavedEntry = {
      id: item.id,
      type: entryType,
      title: item.title,
      subtitle: `${item.category} · ${item.readTime}`,
      copyText: `${item.title}\n\n${item.summary}\n\n${item.details}`,
      payload: item,
      savedAt: new Date().toISOString(),
    };

    setSavedEntries((prev) => [newEntry, ...prev]);
    showToast('Saved to your library');
  };

  const handleSaveAiResult = (entry: Omit<SavedEntry, 'savedAt'>) => {
    setSavedEntries((prev) => [
      { ...entry, savedAt: new Date().toISOString() },
      ...prev.filter((e) => e.id !== entry.id),
    ]);
    showToast('Saved to your library');
  };

  const handleLaunchTool = (
    tool: ToolId,
    topic?: string,
    category?: KnowledgeCategory,
  ) => {
    setSelectedTool(tool);
    if (topic) setPrefillTopic(topic);
    if (category) setPrefillCategory(category);
    setActiveTab('ai-tools');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFetchTrends = async (focus = 'All') => {
    if (!isOnline) {
      const msg = 'You are offline. Reconnect to fetch live Google Search trends.';
      setTrendsError(msg);
      showToast(msg, 'error');
      return;
    }
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 35000);
    setTrendsError(null);
    setIsLoadingTrends(true);
    try {
      const res = await fetch('/api/discover/trending', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({ focus }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || 'Could not load trending topics.');
      }
      setTrendingTopics(data.topics ?? []);
      showToast('Loaded live Google Search trends');
    } catch (err) {
      const msg =
        err instanceof DOMException && err.name === 'AbortError'
          ? 'Trend request timed out. Please try again.'
          : err instanceof Error
            ? err.message
            : 'Unable to fetch trending topics.';
      setTrendsError(msg);
      showToast(msg, 'error');
    } finally {
      window.clearTimeout(timeoutId);
      setIsLoadingTrends(false);
    }
  };

  const handleRefreshDaily = async (category: KnowledgeCategory) => {
    if (!isOnline) {
      const msg = 'You are offline. Reconnect to discover fresh web-verified insights.';
      setDailyError(msg);
      showToast(msg, 'error');
      return;
    }
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 35000);
    setDailyError(null);
    setIsLoadingDaily(true);
    try {
      const res = await fetch('/api/discover/daily', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({ category }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || 'Could not refresh daily knowledge.');
      }
      const fetched: KnowledgeItem[] = data.items ?? [];
      setLiveDailyItems((prev) => [...fetched, ...prev].slice(0, 12));
      showToast(`Added ${fetched.length} verified ${category} insights`);
    } catch (err) {
      const msg =
        err instanceof DOMException && err.name === 'AbortError'
          ? 'Daily knowledge request timed out. Please try again.'
          : err instanceof Error
            ? err.message
            : 'Unable to refresh daily knowledge.';
      setDailyError(msg);
      showToast(msg, 'error');
    } finally {
      window.clearTimeout(timeoutId);
      setIsLoadingDaily(false);
    }
  };

  const handleNavigateTab = (tab: NavTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#060913] text-slate-900 dark:text-slate-100 transition-colors duration-200">
      {/* Desktop 3-Zone Top Bar */}
      <header className="hidden md:flex sticky top-0 z-40 h-16 border-b border-slate-200 dark:border-white/[0.08] bg-white/85 dark:bg-[#060913]/85 backdrop-blur-md">
        <div className="w-full max-w-6xl mx-auto px-6 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleNavigateTab('home')}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-xl"
          >
            <YashoobLogo size={34} />
            <span className="font-display text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
              YASHOOB
            </span>
          </button>

          {/* Zone 2: 5 Single-Line Navigation Links */}
          <nav aria-label="Primary navigation" className="flex items-center gap-6">
            {NAV_ITEMS.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigateTab(item.id)}
                  className={`min-h-[40px] px-1 text-sm font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                    active
                      ? 'border-blue-600 dark:border-blue-400 text-blue-600 dark:text-blue-400'
                      : 'border-transparent text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => handleLaunchTool('idea')}
              className="min-h-[40px] px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              Create Idea
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Compact Top Bar (56px height) */}
      <header className="md:hidden sticky top-0 z-40 h-14 px-4 border-b border-slate-200 dark:border-white/[0.08] bg-white/90 dark:bg-[#060913]/90 backdrop-blur-md flex items-center justify-between">
        <button
          type="button"
          onClick={() => handleNavigateTab('home')}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0"
        >
          <YashoobLogo size={30} />
          <span className="font-display text-base font-extrabold tracking-tight text-slate-900 dark:text-white">
            YASHOOB
          </span>
        </button>

        <button
          type="button"
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          className="min-h-[44px] min-w-[44px] rounded-xl flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.06]"
        >
          {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>
      </header>

      {/* Offline Status Notice */}
      {!isOnline && (
        <div
          role="status"
          className="bg-amber-500/15 border-b border-amber-500/30 px-4 py-2 text-xs font-medium text-amber-800 dark:text-amber-200 flex items-center justify-center gap-2"
        >
          <WifiOff className="w-3.5 h-3.5 shrink-0" />
          <span>Offline Mode — Curated knowledge and saved library remain available.</span>
        </div>
      )}

      {/* Main Content Workspace */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-5 pb-24 md:py-8">
        {activeTab === 'home' && (
          <HomeView
            profile={profile}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onSearchSubmit={() => handleNavigateTab('explore')}
            featuredDaily={featuredDaily}
            amazingFacts={amazingFacts}
            trendingTopics={trendingTopics}
            recentlyViewed={recentlyViewed}
            savedIds={savedIds}
            isLoadingTrends={isLoadingTrends}
            onFetchTrends={() => handleFetchTrends('All')}
            onOpenItem={handleOpenItem}
            onToggleSave={handleToggleSaveKnowledge}
            onCopy={handleCopy}
            onShare={handleShareItem}
            onNavigateTab={handleNavigateTab}
            onLaunchTool={handleLaunchTool}
            onClearRecent={() => {
              setRecentlyViewed([]);
              showToast('Cleared recently viewed history');
            }}
          />
        )}

        {activeTab === 'explore' && (
          <ExploreView
            items={allKnowledgeItems}
            trendingTopics={trendingTopics}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            savedIds={savedIds}
            isLoadingTrends={isLoadingTrends}
            trendsError={trendsError}
            onFetchTrends={handleFetchTrends}
            isLoadingDaily={isLoadingDaily}
            dailyError={dailyError}
            onRefreshDaily={handleRefreshDaily}
            onOpenItem={handleOpenItem}
            onToggleSave={handleToggleSaveKnowledge}
            onCopy={handleCopy}
            onShare={handleShareItem}
            onCreateWithAi={(topic, cat) => handleLaunchTool('idea', topic, cat)}
          />
        )}

        {activeTab === 'ai-tools' && (
          <AiToolsView
            activeTool={selectedTool}
            onSelectTool={setSelectedTool}
            prefillTopic={prefillTopic}
            prefillCategory={prefillCategory}
            onSaveResult={handleSaveAiResult}
            onCopy={handleCopy}
          />
        )}

        {activeTab === 'saved' && (
          <SavedView
            savedEntries={savedEntries}
            onRemoveEntry={(id) => {
              setSavedEntries((prev) => prev.filter((e) => e.id !== id));
              showToast('Removed from Saved Library');
            }}
            onClearAll={() => {
              setSavedEntries([]);
              showToast('Cleared Saved Library');
            }}
            onCopy={handleCopy}
            onShareText={handleShareText}
            onNavigateTab={handleNavigateTab}
          />
        )}

        {activeTab === 'profile' && (
          <ProfileView
            profile={profile}
            onUpdateProfile={(next) => {
              setProfile(next);
              showToast('Profile updated');
            }}
            theme={theme}
            onToggleTheme={setTheme}
            savedCount={savedEntries.length}
            recentCount={recentlyViewed.length}
            trendsCount={trendingTopics.length}
            feedbackHistory={feedbackHistory}
            onSubmitFeedback={(fb) => {
              setFeedbackHistory((prev) => [
                {
                  ...fb,
                  id: `fb-${Date.now()}`,
                  submittedAt: new Date().toISOString(),
                },
                ...prev,
              ]);
              showToast('Thank you for your feedback');
            }}
          />
        )}
      </main>

      {/* Mobile Fixed Bottom Tab Bar (64px height, <= 15% total mobile sticky height) */}
      <nav
        aria-label="Mobile bottom navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-[#060913]/95 backdrop-blur-md border-t border-slate-200 dark:border-white/[0.08] pb-safe"
      >
        <div className="grid grid-cols-5 items-center h-16">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigateTab(item.id)}
                className={`min-h-[48px] flex flex-col items-center justify-center gap-1 transition-colors ${
                  active
                    ? 'text-blue-600 dark:text-blue-400'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[11px] font-medium tracking-tight leading-none whitespace-nowrap">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Knowledge / Fact Detail Sheet */}
      <DetailSheet
        item={activeDetailItem}
        isSaved={activeDetailItem ? savedIds.has(activeDetailItem.id) : false}
        onClose={() => setActiveDetailItem(null)}
        onToggleSave={handleToggleSaveKnowledge}
        onCopy={handleCopy}
        onShare={handleShareItem}
        onCreateWithAi={(topic, cat) => handleLaunchTool('script', topic, cat)}
      />

      <Toast message={toast?.message ?? null} variant={toast?.variant ?? 'success'} />
    </div>
  );
}
