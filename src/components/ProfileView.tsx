import React, { useState } from 'react';
import {
  Sun,
  Moon,
  Info,
  Shield,
  MessageSquare,
  HelpCircle,
  ChevronRight,
  X,
  Star,
  Check,
  User,
} from 'lucide-react';
import {
  AppTheme,
  FeedbackEntry,
  KNOWLEDGE_CATEGORIES,
  UserProfile,
} from '../types';
import { PWAInstallButton } from './PWAInstallButton';

interface ProfileViewProps {
  profile: UserProfile;
  onUpdateProfile: (next: UserProfile) => void;
  theme: AppTheme;
  onToggleTheme: (theme: AppTheme) => void;
  savedCount: number;
  recentCount: number;
  trendsCount: number;
  feedbackHistory: FeedbackEntry[];
  onSubmitFeedback: (entry: Omit<FeedbackEntry, 'id' | 'submittedAt'>) => void;
}

type InfoModalType = 'app-info' | 'privacy' | 'feedback' | 'about' | null;

export const ProfileView: React.FC<ProfileViewProps> = ({
  profile,
  onUpdateProfile,
  theme,
  onToggleTheme,
  savedCount,
  recentCount,
  trendsCount,
  feedbackHistory,
  onSubmitFeedback,
}) => {
  const [editingProfile, setEditingProfile] = useState(false);
  const [draftName, setDraftName] = useState(profile.displayName);
  const [draftNiche, setDraftNiche] = useState(profile.creatorNiche);
  const [draftFormat, setDraftFormat] = useState(profile.preferredFormat);

  const [activeModal, setActiveModal] = useState<InfoModalType>(null);
  const [rating, setRating] = useState(5);
  const [feedbackCategory, setFeedbackCategory] = useState('Feature Suggestion');
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      displayName: draftName.trim() || 'Creator',
      creatorNiche: draftNiche,
      preferredFormat: draftFormat,
    });
    setEditingProfile(false);
  };

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackMessage.trim()) return;
    onSubmitFeedback({
      rating,
      category: feedbackCategory,
      message: feedbackMessage.trim(),
    });
    setFeedbackMessage('');
    setFeedbackSubmitted(true);
    setTimeout(() => setFeedbackSubmitted(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Creator Profile Card */}
      <section className="rounded-3xl bg-white dark:bg-[#0D1426] border border-slate-200 dark:border-white/[0.08] p-5 sm:p-7">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center text-white font-display text-xl font-bold shrink-0">
              {(profile.displayName || 'Y').charAt(0).toUpperCase()}
            </div>
            <div>
              <h1 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                {profile.displayName || 'Creator'}
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                {profile.creatorNiche} · {profile.preferredFormat}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setDraftName(profile.displayName);
              setDraftNiche(profile.creatorNiche);
              setDraftFormat(profile.preferredFormat);
              setEditingProfile((prev) => !prev);
            }}
            className="min-h-[44px] px-4 rounded-xl border border-slate-200 dark:border-white/[0.12] text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/[0.05] flex items-center justify-center gap-2 self-start sm:self-auto"
          >
            <User className="w-4 h-4" />
            <span>{editingProfile ? 'Cancel Edit' : 'Edit Profile'}</span>
          </button>
        </div>

        {editingProfile && (
          <form
            onSubmit={handleProfileSave}
            className="mt-6 pt-5 border-t border-slate-100 dark:border-white/[0.08] grid grid-cols-1 sm:grid-cols-3 gap-4"
          >
            <div>
              <label htmlFor="profile-name" className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
                Display Name
              </label>
              <input
                id="profile-name"
                type="text"
                value={draftName}
                onChange={(e) => setDraftName(e.target.value)}
                className="w-full min-h-[44px] px-3.5 rounded-xl bg-slate-50 dark:bg-[#060913] border border-slate-200 dark:border-white/[0.1] text-sm text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label htmlFor="profile-niche" className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
                Primary Topic Niche
              </label>
              <select
                id="profile-niche"
                value={draftNiche}
                onChange={(e) => setDraftNiche(e.target.value)}
                className="w-full min-h-[44px] px-3.5 rounded-xl bg-slate-50 dark:bg-[#060913] border border-slate-200 dark:border-white/[0.1] text-sm text-slate-900 dark:text-white"
              >
                {KNOWLEDGE_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="profile-format" className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
                Preferred Format
              </label>
              <select
                id="profile-format"
                value={draftFormat}
                onChange={(e) => setDraftFormat(e.target.value)}
                className="w-full min-h-[44px] px-3.5 rounded-xl bg-slate-50 dark:bg-[#060913] border border-slate-200 dark:border-white/[0.1] text-sm text-slate-900 dark:text-white"
              >
                <option value="YouTube Shorts">YouTube Shorts</option>
                <option value="Instagram Reels">Instagram Reels</option>
                <option value="Long-form YouTube">Long-form YouTube</option>
              </select>
            </div>
            <div className="sm:col-span-3 flex justify-end">
              <button
                type="submit"
                className="min-h-[44px] px-5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold"
              >
                Save Profile
              </button>
            </div>
          </form>
        )}

        {/* Stats row */}
        <div className="mt-6 pt-5 border-t border-slate-100 dark:border-white/[0.08] grid grid-cols-3 gap-3 text-center sm:text-left">
          <div>
            <div className="font-mono text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
              {savedCount}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">Saved Items</div>
          </div>
          <div>
            <div className="font-mono text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
              {recentCount}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">Recently Viewed</div>
          </div>
          <div>
            <div className="font-mono text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
              {trendsCount}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">Live Trends Loaded</div>
          </div>
        </div>
      </section>

      {/* Settings List */}
      <section className="rounded-3xl bg-white dark:bg-[#0D1426] border border-slate-200 dark:border-white/[0.08] divide-y divide-slate-100 dark:divide-white/[0.08] overflow-hidden">
        {/* Theme Setting */}
        <div className="p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-blue-600/10 dark:bg-blue-500/15 flex items-center justify-center">
              {theme === 'dark' ? (
                <Moon className="w-5 h-5 text-blue-500" />
              ) : (
                <Sun className="w-5 h-5 text-blue-600" />
              )}
            </div>
            <div>
              <h2 className="font-display text-sm sm:text-base font-semibold text-slate-900 dark:text-white">
                Appearance Theme
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Switch between deep black-navy Dark Mode and crisp Light Mode
              </p>
            </div>
          </div>

          <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-[#060913] border border-slate-200 dark:border-white/[0.08]">
            <button
              type="button"
              onClick={() => onToggleTheme('dark')}
              className={`min-h-[38px] px-3.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors ${
                theme === 'dark'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Moon className="w-3.5 h-3.5" />
              <span>Dark</span>
            </button>
            <button
              type="button"
              onClick={() => onToggleTheme('light')}
              className={`min-h-[38px] px-3.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors ${
                theme === 'light'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Sun className="w-3.5 h-3.5" />
              <span>Light</span>
            </button>
          </div>
        </div>

        {/* PWA Android Install Row */}
        <div className="p-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-sm sm:text-base font-semibold text-slate-900 dark:text-white">
              Android Mobile App (PWA)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Install YASHOOB on your Android home screen for full-screen offline access
            </p>
          </div>
          <PWAInstallButton />
        </div>

        {/* Interactive Settings Rows */}
        {[
          {
            id: 'app-info' as InfoModalType,
            title: 'App Information',
            subtitle: 'Version, architecture, and AI service overview',
            icon: Info,
          },
          {
            id: 'privacy' as InfoModalType,
            title: 'Privacy Policy',
            subtitle: 'How YASHOOB handles local data and AI requests',
            icon: Shield,
          },
          {
            id: 'feedback' as InfoModalType,
            title: 'Feedback',
            subtitle: 'Share suggestions or rate your YASHOOB experience',
            icon: MessageSquare,
          },
          {
            id: 'about' as InfoModalType,
            title: 'About YASHOOB',
            subtitle: 'Discover More. Know More.',
            icon: HelpCircle,
          },
        ].map((row) => {
          const Icon = row.icon;
          return (
            <button
              key={row.id}
              type="button"
              onClick={() => setActiveModal(row.id)}
              className="w-full p-5 flex items-center justify-between gap-4 text-left hover:bg-slate-50 dark:hover:bg-white/[0.03] transition-colors min-h-[72px]"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-white/[0.06] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-slate-600 dark:text-slate-300" />
                </div>
                <div>
                  <div className="font-display text-sm sm:text-base font-semibold text-slate-900 dark:text-white">
                    {row.title}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">{row.subtitle}</div>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
            </button>
          );
        })}
      </section>

      {/* Settings Modals */}
      {activeModal && (
        <div
          className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/65 backdrop-blur-sm p-0 md:p-6"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveModal(null)}
        >
          <div
            className="w-full md:max-w-lg max-h-[88vh] flex flex-col rounded-t-3xl md:rounded-3xl bg-white dark:bg-[#0D1426] border border-slate-200 dark:border-white/[0.1] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 dark:border-white/[0.08]">
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                {activeModal === 'app-info' && 'App Information'}
                {activeModal === 'privacy' && 'Privacy Policy'}
                {activeModal === 'feedback' && 'Send Feedback'}
                {activeModal === 'about' && 'About YASHOOB'}
              </h3>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                aria-label="Close settings modal"
                className="min-h-[44px] min-w-[44px] -mr-2 rounded-xl flex items-center justify-center text-slate-500 hover:bg-slate-100 dark:hover:bg-white/[0.06]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-y-auto p-5 sm:p-6 space-y-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {activeModal === 'app-info' && (
                <div className="space-y-3">
                  <div className="flex justify-between py-2 border-b border-slate-100 dark:border-white/[0.06]">
                    <span className="text-slate-500 dark:text-slate-400">Application</span>
                    <span className="font-semibold text-slate-900 dark:text-white">YASHOOB</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-slate-100 dark:border-white/[0.06]">
                    <span className="text-slate-500 dark:text-slate-400">Tagline</span>
                    <span className="font-medium text-slate-900 dark:text-white">Discover More. Know More.</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-slate-100 dark:border-white/[0.06]">
                    <span className="text-slate-500 dark:text-slate-400">Platform</span>
                    <span className="font-medium text-slate-900 dark:text-white">Mobile-First Web & Android PWA</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-slate-100 dark:border-white/[0.06]">
                    <span className="text-slate-500 dark:text-slate-400">AI Integration</span>
                    <span className="font-medium text-slate-900 dark:text-white">Server-Side Gemini API + Google Search</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-slate-500 dark:text-slate-400">Local Storage</span>
                    <span className="font-medium text-slate-900 dark:text-white">Offline Curated Library & Vault</span>
                  </div>
                </div>
              )}

              {activeModal === 'privacy' && (
                <div className="space-y-3">
                  <p>
                    YASHOOB respects your privacy and keeps your creative library under your control:
                  </p>
                  <p>
                    <strong>1. Local Device Storage:</strong> Your saved facts, scripts, titles, SEO packages, recently viewed history, profile settings, and feedback entries are stored locally on your device.
                  </p>
                  <p>
                    <strong>2. Server-Side AI Proxy:</strong> When you generate creator content or fetch live Google Search-grounded trends, requests travel over encrypted HTTPS through our backend API route so no credentials are stored in the client app.
                  </p>
                  <p>
                    <strong>3. Zero Ad Tracking:</strong> YASHOOB includes no third-party advertising trackers or behavioral profiling SDKs.
                  </p>
                  <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 dark:border-white/[0.08]">
                    <a
                      href="/privacy-policy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      Open public Privacy Policy page →
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        try {
                          localStorage.removeItem('yashoob_saved');
                          localStorage.removeItem('yashoob_recent');
                          localStorage.removeItem('yashoob_live_daily');
                          localStorage.removeItem('yashoob_live_trends');
                          localStorage.removeItem('yashoob_feedback');
                          window.location.reload();
                        } catch {
                          // ignore
                        }
                      }}
                      className="min-h-[38px] px-3.5 rounded-xl border border-red-300 dark:border-red-500/40 text-red-600 dark:text-red-400 text-xs font-semibold hover:bg-red-50 dark:hover:bg-red-950/30"
                    >
                      Delete Local Data
                    </button>
                  </div>
                </div>
              )}

              {activeModal === 'about' && (
                <div className="space-y-3">
                  <p className="font-display text-base font-semibold text-slate-900 dark:text-white">
                    YASHOOB — Discover More. Know More.
                  </p>
                  <p>
                    YASHOOB brings curious learners and digital creators together in one calm, futuristic workspace. Explore verified knowledge across Science, Technology, History, Space, Nature, Inventions, and World cultures—then turn any insight into ready-to-record YouTube Shorts, Instagram Reels, or long-form video scripts.
                  </p>
                  <p>
                    Unlike platforms that invent fake popularity metrics, YASHOOB pairs an offline-ready curated knowledge archive with live Google Search grounding so trending discoveries link to real web sources.
                  </p>
                </div>
              )}

              {activeModal === 'feedback' && (
                <div className="space-y-4">
                  <form onSubmit={handleFeedbackSubmit} className="space-y-4">
                    <div>
                      <span className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-2">
                        Rate your experience
                      </span>
                      <div className="flex items-center gap-1.5">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setRating(star)}
                            aria-label={`Rate ${star} stars`}
                            className="min-h-[44px] min-w-[44px] rounded-xl flex items-center justify-center hover:bg-slate-100 dark:hover:bg-white/[0.06]"
                          >
                            <Star
                              className={`w-6 h-6 ${
                                star <= rating
                                  ? 'fill-blue-500 text-blue-500'
                                  : 'text-slate-300 dark:text-slate-700'
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="feedback-cat" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                        Feedback Type
                      </label>
                      <select
                        id="feedback-cat"
                        value={feedbackCategory}
                        onChange={(e) => setFeedbackCategory(e.target.value)}
                        className="w-full min-h-[44px] px-3.5 rounded-xl bg-slate-50 dark:bg-[#060913] border border-slate-200 dark:border-white/[0.1] text-sm text-slate-900 dark:text-white"
                      >
                        <option value="Feature Suggestion">Feature Suggestion</option>
                        <option value="Content Quality">Content Quality</option>
                        <option value="AI Tools">AI Tools</option>
                        <option value="Bug Report">Bug Report</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="feedback-msg" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                        Your Message
                      </label>
                      <textarea
                        id="feedback-msg"
                        rows={3}
                        value={feedbackMessage}
                        onChange={(e) => setFeedbackMessage(e.target.value)}
                        placeholder="Share what works well or what you'd like added to YASHOOB..."
                        className="w-full p-3.5 rounded-xl bg-slate-50 dark:bg-[#060913] border border-slate-200 dark:border-white/[0.1] text-sm text-slate-900 dark:text-white"
                      />
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      {feedbackSubmitted ? (
                        <span className="text-xs font-medium text-blue-600 dark:text-blue-400 flex items-center gap-1.5">
                          <Check className="w-4 h-4" />
                          <span>Feedback saved</span>
                        </span>
                      ) : (
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          Stored locally in your feedback log
                        </span>
                      )}
                      <button
                        type="submit"
                        className="min-h-[44px] px-5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold"
                      >
                        Submit Feedback
                      </button>
                    </div>
                  </form>

                  {feedbackHistory.length > 0 && (
                    <div className="pt-4 border-t border-slate-100 dark:border-white/[0.08] space-y-2.5">
                      <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        Previous Feedback ({feedbackHistory.length})
                      </h4>
                      {feedbackHistory.slice(0, 3).map((fb) => (
                        <div
                          key={fb.id}
                          className="p-3 rounded-xl bg-slate-50 dark:bg-[#060913] border border-slate-200 dark:border-white/[0.06] text-xs"
                        >
                          <div className="font-medium text-slate-900 dark:text-white">
                            {fb.category} · {fb.rating}/5 stars
                          </div>
                          <p className="mt-1 text-slate-600 dark:text-slate-300">{fb.message}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
