import React, { useEffect, useState } from 'react';
import {
  Lightbulb,
  FileText,
  Type as TypeIcon,
  TrendingUp,
  Image as ImageIcon,
  Film,
  Copy,
  Bookmark,
  AlertCircle,
  Loader2,
  ArrowRight,
  Wand2,
} from 'lucide-react';
import {
  IdeaItem,
  KNOWLEDGE_CATEGORIES,
  KnowledgeCategory,
  SavedEntryType,
  ScriptResult,
  SeoResult,
  ThumbnailConcept,
  TitleItem,
  ToolId,
  VideoPromptItem,
} from '../types';

interface AiToolsViewProps {
  activeTool: ToolId;
  onSelectTool: (tool: ToolId) => void;
  prefillTopic: string;
  prefillCategory: KnowledgeCategory;
  onSaveResult: (entry: {
    id: string;
    type: SavedEntryType;
    title: string;
    subtitle: string;
    copyText: string;
    payload: unknown;
  }) => void;
  onCopy: (text: string, label?: string) => void;
}

const TOOLS: Array<{
  id: ToolId;
  label: string;
  shortLabel: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  {
    id: 'idea',
    label: 'Video Idea Generator',
    shortLabel: 'Ideas',
    desc: 'Generate high-retention concepts for Shorts, Reels, and long videos.',
    icon: Lightbulb,
  },
  {
    id: 'script',
    label: 'AI Script Writer',
    shortLabel: 'Script',
    desc: 'Structured scripts with Hook, Intro, Main Content, Ending & CTA.',
    icon: FileText,
  },
  {
    id: 'title',
    label: 'Title Generator',
    shortLabel: 'Titles',
    desc: 'Craft catchy, clickable titles calibrated for curiosity and clarity.',
    icon: TypeIcon,
  },
  {
    id: 'seo',
    label: 'YouTube SEO Tool',
    shortLabel: 'SEO',
    desc: 'Generate video descriptions, keywords, hashtags, tags & titles.',
    icon: TrendingUp,
  },
  {
    id: 'thumbnail',
    label: 'Thumbnail Idea Generator',
    shortLabel: 'Thumbnails',
    desc: 'Design visual concepts, overlay text, focal layout & contrast palette.',
    icon: ImageIcon,
  },
  {
    id: 'videoPrompt',
    label: 'AI Video Prompt Generator',
    shortLabel: 'Video Prompts',
    desc: 'Detailed cinematography prompts ready for AI video generation tools.',
    icon: Film,
  },
];

const CONTENT_TYPES = ['YouTube Shorts', 'Instagram Reels', 'Long-form YouTube Video'];
const TONES = ['Curious & Engaging', 'Fast-Paced & Punchy', 'Calm Documentary', 'Storytelling'];
const VISUAL_STYLES = ['Cinematic Documentary', '3D Scientific Render', 'Photorealistic Macro', 'Minimalist Motion'];
const ASPECT_RATIOS = ['9:16 Vertical', '16:9 Widescreen', '1:1 Square'];

export const AiToolsView: React.FC<AiToolsViewProps> = ({
  activeTool,
  onSelectTool,
  prefillTopic,
  prefillCategory,
  onSaveResult,
  onCopy,
}) => {
  const [topic, setTopic] = useState(prefillTopic);
  const [category, setCategory] = useState<KnowledgeCategory>(prefillCategory);
  const [contentType, setContentType] = useState(CONTENT_TYPES[0]);
  const [tone, setTone] = useState(TONES[0]);
  const [visualStyle, setVisualStyle] = useState(VISUAL_STYLES[0]);
  const [aspectRatio, setAspectRatio] = useState(ASPECT_RATIOS[0]);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [ideas, setIdeas] = useState<IdeaItem[]>([]);
  const [script, setScript] = useState<ScriptResult | null>(null);
  const [titles, setTitles] = useState<TitleItem[]>([]);
  const [seo, setSeo] = useState<SeoResult | null>(null);
  const [thumbnails, setThumbnails] = useState<ThumbnailConcept[]>([]);
  const [videoPrompts, setVideoPrompts] = useState<VideoPromptItem[]>([]);

  useEffect(() => {
    if (prefillTopic) setTopic(prefillTopic);
  }, [prefillTopic]);

  useEffect(() => {
    setCategory(prefillCategory);
  }, [prefillCategory]);

  const currentToolMeta = TOOLS.find((t) => t.id === activeTool) ?? TOOLS[0];

  const handleGenerate = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setError(null);

    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      setError('You are currently offline. Reconnect to the internet to run AI generation.');
      return;
    }

    if (activeTool !== 'idea' && !topic.trim()) {
      setError('Please enter a topic or concept above before generating.');
      return;
    }

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 35000);

    setIsLoading(true);
    try {
      const response = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          tool: activeTool,
          topic: topic.trim(),
          category,
          contentType,
          tone,
          visualStyle,
          aspectRatio,
        }),
      });

      const payload = await response.json();
      if (!response.ok) {
        throw new Error(payload?.error || 'Failed to generate AI content.');
      }

      const data = payload.data;
      if (activeTool === 'idea') setIdeas(data.ideas ?? []);
      if (activeTool === 'script') setScript(data ?? null);
      if (activeTool === 'title') setTitles(data.titles ?? []);
      if (activeTool === 'seo') setSeo(data ?? null);
      if (activeTool === 'thumbnail') setThumbnails(data.concepts ?? []);
      if (activeTool === 'videoPrompt') setVideoPrompts(data.prompts ?? []);
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        setError('Request timed out. Check your connection and try again.');
      } else {
        setError(err instanceof Error ? err.message : 'Unable to reach AI generation service.');
      }
    } finally {
      window.clearTimeout(timeoutId);
      setIsLoading(false);
    }
  };

  const formatScriptCopy = (s: ScriptResult) =>
    `${s.title} (${s.format} · ${s.estimatedRuntime})\n\n[HOOK]\n${s.hook}\n\n[INTRODUCTION]\n${s.introduction}\n\n[MAIN CONTENT]\n${s.mainContent
      .map((b, i) => `${i + 1}. ${b.beatTitle}\nSpoken: ${b.spokenLine}\nVisual: ${b.visualDirection}`)
      .join('\n\n')}\n\n[ENDING]\n${s.ending}\n\n[CALL TO ACTION]\n${s.callToAction}`;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          AI Creator Studio
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Turn curiosity into structured scripts, titles, SEO metadata, thumbnails, and video prompts.
        </p>
      </div>

      {/* Horizontal Tool Switcher */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {TOOLS.map((tool) => {
          const Icon = tool.icon;
          const active = tool.id === activeTool;
          return (
            <button
              key={tool.id}
              type="button"
              onClick={() => {
                onSelectTool(tool.id);
                setError(null);
              }}
              className={`min-h-[44px] px-3.5 sm:px-4 rounded-xl text-xs sm:text-sm font-medium flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 border ${
                active
                  ? 'bg-blue-600 border-blue-600 text-white'
                  : 'bg-white dark:bg-[#0D1426] border-slate-200 dark:border-white/[0.08] text-slate-700 dark:text-slate-300 hover:border-blue-500/40'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{tool.shortLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Generator Input Card */}
      <form
        onSubmit={handleGenerate}
        className="rounded-3xl bg-white dark:bg-[#0D1426] border border-slate-200 dark:border-white/[0.08] p-5 sm:p-6 space-y-5"
      >
        <div>
          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            {currentToolMeta.label}
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            {currentToolMeta.desc}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label
              htmlFor="ai-topic-input"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
            >
              {activeTool === 'idea' ? 'Topic Focus (Optional)' : 'Topic or Concept'}
            </label>
            <input
              id="ai-topic-input"
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder={
                activeTool === 'idea'
                  ? 'e.g., Quantum computers, deep ocean mysteries, or leave blank for fresh ideas'
                  : 'e.g., Why neutron stars spin 700 times per second'
              }
              className="w-full min-h-[48px] px-4 rounded-xl bg-slate-50 dark:bg-[#060913] border border-slate-200 dark:border-white/[0.1] text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label
              htmlFor="ai-category-select"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
            >
              Category
            </label>
            <select
              id="ai-category-select"
              value={category}
              onChange={(e) => setCategory(e.target.value as KnowledgeCategory)}
              className="w-full min-h-[44px] px-3.5 rounded-xl bg-slate-50 dark:bg-[#060913] border border-slate-200 dark:border-white/[0.1] text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {KNOWLEDGE_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {activeTool === 'videoPrompt' ? (
            <>
              <div>
                <label
                  htmlFor="ai-style-select"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  Visual Style
                </label>
                <select
                  id="ai-style-select"
                  value={visualStyle}
                  onChange={(e) => setVisualStyle(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 rounded-xl bg-slate-50 dark:bg-[#060913] border border-slate-200 dark:border-white/[0.1] text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {VISUAL_STYLES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="ai-ratio-select"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  Aspect Ratio
                </label>
                <select
                  id="ai-ratio-select"
                  value={aspectRatio}
                  onChange={(e) => setAspectRatio(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 rounded-xl bg-slate-50 dark:bg-[#060913] border border-slate-200 dark:border-white/[0.1] text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {ASPECT_RATIOS.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>
            </>
          ) : (
            <>
              <div>
                <label
                  htmlFor="ai-format-select"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  Content Type
                </label>
                <select
                  id="ai-format-select"
                  value={contentType}
                  onChange={(e) => setContentType(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 rounded-xl bg-slate-50 dark:bg-[#060913] border border-slate-200 dark:border-white/[0.1] text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {CONTENT_TYPES.map((ct) => (
                    <option key={ct} value={ct}>
                      {ct}
                    </option>
                  ))}
                </select>
              </div>

              {(activeTool === 'idea' || activeTool === 'script' || activeTool === 'title') && (
                <div>
                  <label
                    htmlFor="ai-tone-select"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Tone & Pacing
                  </label>
                  <select
                    id="ai-tone-select"
                    value={tone}
                    onChange={(e) => setTone(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 rounded-xl bg-slate-50 dark:bg-[#060913] border border-slate-200 dark:border-white/[0.1] text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {TONES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </>
          )}
        </div>

        {error && (
          <div
            role="alert"
            className="rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-500/30 p-3.5 flex items-start gap-2.5 text-sm text-red-800 dark:text-red-200"
          >
            <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Powered by Gemini AI · Server-side secured
          </span>
          <button
            type="submit"
            disabled={isLoading}
            className="min-h-[46px] px-6 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white text-sm font-semibold flex items-center gap-2 transition-opacity disabled:opacity-60 whitespace-nowrap"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Generating...</span>
              </>
            ) : (
              <>
                <Wand2 className="w-4 h-4" />
                <span>Generate {currentToolMeta.shortLabel}</span>
              </>
            )}
          </button>
        </div>
      </form>

      {/* Loading Skeleton */}
      {isLoading && (
        <div className="rounded-3xl bg-white dark:bg-[#0D1426] border border-slate-200 dark:border-white/[0.08] p-6 space-y-4 animate-pulse">
          <div className="h-5 w-48 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="h-20 w-full rounded-xl bg-slate-100 dark:bg-slate-800/60" />
          <div className="h-20 w-full rounded-xl bg-slate-100 dark:bg-slate-800/60" />
        </div>
      )}

      {/* Results: Video Ideas */}
      {!isLoading && activeTool === 'idea' && ideas.length > 0 && (
        <div className="space-y-4">
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Generated Video Ideas
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ideas.map((idea, idx) => (
              <div
                key={`${idea.title}-${idx}`}
                className="rounded-2xl bg-white dark:bg-[#0D1426] border border-slate-200 dark:border-white/[0.08] p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="text-xs text-blue-600 dark:text-blue-400 font-medium tabular-nums">
                    {contentType} · {idea.estimatedDuration}
                  </div>
                  <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
                    {idea.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                    <span className="font-semibold text-violet-600 dark:text-violet-400">Hook: </span>
                    {idea.hook}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">{idea.angle}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-medium">Visual: </span>
                    {idea.visualCue}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-white/[0.06] flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        onCopy(`${idea.title}\nHook: ${idea.hook}\nAngle: ${idea.angle}\nVisual: ${idea.visualCue}`, 'Copied video idea')
                      }
                      className="min-h-[40px] px-3 rounded-xl border border-slate-200 dark:border-white/[0.1] text-xs font-medium text-slate-700 dark:text-slate-200 flex items-center gap-1.5"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onSaveResult({
                          id: `idea-${Date.now()}-${idx}`,
                          type: 'idea',
                          title: idea.title,
                          subtitle: `${category} · ${contentType} · ${idea.estimatedDuration}`,
                          copyText: `${idea.title}\nHook: ${idea.hook}\nAngle: ${idea.angle}`,
                          payload: idea,
                        })
                      }
                      className="min-h-[40px] px-3 rounded-xl border border-slate-200 dark:border-white/[0.1] text-xs font-medium text-slate-700 dark:text-slate-200 flex items-center gap-1.5"
                    >
                      <Bookmark className="w-3.5 h-3.5" />
                      <span>Save</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setTopic(idea.title);
                      onSelectTool('script');
                    }}
                    className="min-h-[40px] px-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center gap-1.5"
                  >
                    <span>Write Script</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Results: AI Script Writer */}
      {!isLoading && activeTool === 'script' && script && (
        <div className="rounded-3xl bg-white dark:bg-[#0D1426] border border-slate-200 dark:border-white/[0.08] p-5 sm:p-7 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 dark:border-white/[0.08] pb-4">
            <div>
              <div className="text-xs text-blue-600 dark:text-blue-400 font-medium tabular-nums">
                {script.format} · {script.estimatedRuntime}
              </div>
              <h3 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
                {script.title}
              </h3>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onCopy(formatScriptCopy(script), 'Copied full script')}
                className="min-h-[42px] px-3.5 rounded-xl border border-slate-200 dark:border-white/[0.1] text-xs font-medium text-slate-700 dark:text-slate-200 flex items-center gap-1.5"
              >
                <Copy className="w-4 h-4" />
                <span>Copy Script</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  onSaveResult({
                    id: `script-${Date.now()}`,
                    type: 'script',
                    title: script.title,
                    subtitle: `${script.format} · ${script.estimatedRuntime}`,
                    copyText: formatScriptCopy(script),
                    payload: script,
                  })
                }
                className="min-h-[42px] px-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center gap-1.5"
              >
                <Bookmark className="w-4 h-4" />
                <span>Save Script</span>
              </button>
            </div>
          </div>

          <div className="space-y-5">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#131C33] border border-slate-200 dark:border-white/[0.06]">
              <h4 className="text-xs font-semibold text-violet-600 dark:text-violet-400 mb-1">01. Hook</h4>
              <p className="text-sm sm:text-base text-slate-800 dark:text-slate-100 leading-relaxed">{script.hook}</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#131C33] border border-slate-200 dark:border-white/[0.06]">
              <h4 className="text-xs font-semibold text-blue-600 dark:text-blue-400 mb-1">02. Introduction</h4>
              <p className="text-sm sm:text-base text-slate-800 dark:text-slate-100 leading-relaxed">
                {script.introduction}
              </p>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400">03. Main Content</h4>
              {script.mainContent.map((beat, i) => (
                <div
                  key={`${beat.beatTitle}-${i}`}
                  className="p-4 rounded-2xl border border-slate-200 dark:border-white/[0.08] space-y-2"
                >
                  <div className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                    {beat.beatTitle}
                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">{beat.spokenLine}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Visual cue: {beat.visualDirection}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#131C33] border border-slate-200 dark:border-white/[0.06]">
                <h4 className="text-xs font-semibold text-blue-600 dark:text-blue-400 mb-1">04. Ending</h4>
                <p className="text-sm text-slate-800 dark:text-slate-100 leading-relaxed">{script.ending}</p>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#131C33] border border-slate-200 dark:border-white/[0.06]">
                <h4 className="text-xs font-semibold text-violet-600 dark:text-violet-400 mb-1">05. Call to Action</h4>
                <p className="text-sm text-slate-800 dark:text-slate-100 leading-relaxed">{script.callToAction}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Results: Title Generator */}
      {!isLoading && activeTool === 'title' && titles.length > 0 && (
        <div className="rounded-3xl bg-white dark:bg-[#0D1426] border border-slate-200 dark:border-white/[0.08] p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Generated Title Variations
            </h3>
            <button
              type="button"
              onClick={() =>
                onSaveResult({
                  id: `titles-${Date.now()}`,
                  type: 'title',
                  title: `Titles: ${topic}`,
                  subtitle: `${titles.length} variations · ${contentType}`,
                  copyText: titles.map((t) => t.text).join('\n'),
                  payload: titles,
                })
              }
              className="min-h-[40px] px-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center gap-1.5"
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span>Save All Titles</span>
            </button>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-white/[0.06]">
            {titles.map((t, idx) => (
              <div key={`${t.text}-${idx}`} className="py-3.5 flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs text-violet-600 dark:text-violet-400 font-medium">{t.style}</div>
                  <div className="mt-0.5 font-display text-base font-semibold text-slate-900 dark:text-white">
                    {t.text}
                  </div>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{t.whyItWorks}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onCopy(t.text, 'Copied title')}
                  aria-label="Copy title"
                  className="min-h-[40px] min-w-[40px] rounded-xl border border-slate-200 dark:border-white/[0.1] flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/[0.06] shrink-0"
                >
                  <Copy className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Results: YouTube SEO Tool */}
      {!isLoading && activeTool === 'seo' && seo && (
        <div className="rounded-3xl bg-white dark:bg-[#0D1426] border border-slate-200 dark:border-white/[0.08] p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-white/[0.08] pb-4">
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              YouTube SEO Package
            </h3>
            <button
              type="button"
              onClick={() =>
                onSaveResult({
                  id: `seo-${Date.now()}`,
                  type: 'seo',
                  title: `SEO Pack: ${topic}`,
                  subtitle: `${category} · ${seo.seoTags.length} tags`,
                  copyText: `${seo.description}\n\nHashtags: ${seo.hashtags.join(' ')}\n\nTags: ${seo.seoTags.join(', ')}`,
                  payload: seo,
                })
              }
              className="min-h-[40px] px-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center gap-1.5"
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span>Save SEO Pack</span>
            </button>
          </div>

          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#131C33] border border-slate-200 dark:border-white/[0.06]">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-xs font-semibold text-blue-600 dark:text-blue-400">Title Suggestions</h4>
                <button
                  type="button"
                  onClick={() => onCopy(seo.titleSuggestions.join('\n'), 'Copied title suggestions')}
                  className="text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline"
                >
                  Copy all
                </button>
              </div>
              <ul className="space-y-1.5 text-sm text-slate-800 dark:text-slate-100">
                {seo.titleSuggestions.map((title, i) => (
                  <li key={i}>• {title}</li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#131C33] border border-slate-200 dark:border-white/[0.06]">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-xs font-semibold text-blue-600 dark:text-blue-400">Video Description</h4>
                <button
                  type="button"
                  onClick={() => onCopy(seo.description, 'Copied video description')}
                  className="text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline"
                >
                  Copy
                </button>
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-200 whitespace-pre-line leading-relaxed">
                {seo.description}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl border border-slate-200 dark:border-white/[0.08]">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400">Keywords</h4>
                  <button
                    type="button"
                    onClick={() => onCopy(seo.keywords.join(', '), 'Copied keywords')}
                    className="text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    Copy
                  </button>
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  {seo.keywords.join(' · ')}
                </p>
              </div>

              <div className="p-4 rounded-2xl border border-slate-200 dark:border-white/[0.08]">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400">Hashtags</h4>
                  <button
                    type="button"
                    onClick={() => onCopy(seo.hashtags.join(' '), 'Copied hashtags')}
                    className="text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    Copy
                  </button>
                </div>
                <p className="text-sm font-mono text-violet-600 dark:text-violet-400 leading-relaxed">
                  {seo.hashtags.join(' ')}
                </p>
              </div>
            </div>

            <div className="p-4 rounded-2xl border border-slate-200 dark:border-white/[0.08]">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Comma-Separated SEO Tags
                </h4>
                <button
                  type="button"
                  onClick={() => onCopy(seo.seoTags.join(', '), 'Copied SEO tags')}
                  className="text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline"
                >
                  Copy Tags
                </button>
              </div>
              <p className="text-xs sm:text-sm font-mono text-slate-600 dark:text-slate-300 leading-relaxed">
                {seo.seoTags.join(', ')}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Results: Thumbnail Idea Generator */}
      {!isLoading && activeTool === 'thumbnail' && thumbnails.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {thumbnails.map((c, idx) => (
            <div
              key={`${c.conceptName}-${idx}`}
              className="rounded-2xl bg-white dark:bg-[#0D1426] border border-slate-200 dark:border-white/[0.08] p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                {/* Schematic visual preview */}
                <div className="aspect-[16/9] rounded-xl bg-gradient-to-br from-[#0B1224] via-[#131C33] to-[#1E1B4B] border border-white/[0.08] p-4 flex flex-col justify-between relative overflow-hidden">
                  <div className="text-[10px] font-mono text-blue-300/80 uppercase tracking-wider">
                    {c.focalPosition}
                  </div>
                  <div className="font-display text-lg font-extrabold text-white leading-tight drop-shadow">
                    {c.overlayText}
                  </div>
                  <div className="text-[11px] text-slate-300/80 truncate">{c.colorPalette}</div>
                </div>

                <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  {c.conceptName}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {c.layoutGuide}
                </p>
                <div className="text-xs text-slate-500 dark:text-slate-400 space-y-1">
                  <div className="font-semibold text-slate-700 dark:text-slate-200">Visual Elements:</div>
                  {c.visualElements.map((el, i) => (
                    <div key={i}>• {el}</div>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-white/[0.06] flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    onCopy(
                      `${c.conceptName}\nOverlay Text: ${c.overlayText}\nLayout: ${c.layoutGuide}\nElements: ${c.visualElements.join(', ')}\nPalette: ${c.colorPalette}`,
                      'Copied thumbnail concept',
                    )
                  }
                  className="min-h-[40px] flex-1 rounded-xl border border-slate-200 dark:border-white/[0.1] text-xs font-medium text-slate-700 dark:text-slate-200 flex items-center justify-center gap-1.5"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onSaveResult({
                      id: `thumb-${Date.now()}-${idx}`,
                      type: 'thumbnail',
                      title: `${c.conceptName}: ${c.overlayText}`,
                      subtitle: `${category} · ${c.focalPosition}`,
                      copyText: `${c.conceptName}\nText: ${c.overlayText}\nLayout: ${c.layoutGuide}`,
                      payload: c,
                    })
                  }
                  className="min-h-[40px] flex-1 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center justify-center gap-1.5"
                >
                  <Bookmark className="w-3.5 h-3.5" />
                  <span>Save</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Results: AI Video Prompt Generator */}
      {!isLoading && activeTool === 'videoPrompt' && videoPrompts.length > 0 && (
        <div className="space-y-4">
          {videoPrompts.map((vp, idx) => (
            <div
              key={`${vp.sceneLabel}-${idx}`}
              className="rounded-2xl bg-white dark:bg-[#0D1426] border border-slate-200 dark:border-white/[0.08] p-5 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-xs text-blue-600 dark:text-blue-400 font-medium">
                    {aspectRatio} · {vp.durationAndPacing}
                  </div>
                  <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
                    {vp.sceneLabel}
                  </h4>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onCopy(vp.fullPrompt, 'Copied AI video prompt')}
                    className="min-h-[40px] px-3 rounded-xl border border-slate-200 dark:border-white/[0.1] text-xs font-medium text-slate-700 dark:text-slate-200 flex items-center gap-1.5"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Prompt</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onSaveResult({
                        id: `vprompt-${Date.now()}-${idx}`,
                        type: 'prompt',
                        title: `${vp.sceneLabel} (${aspectRatio})`,
                        subtitle: `${visualStyle} · ${vp.durationAndPacing}`,
                        copyText: vp.fullPrompt,
                        payload: vp,
                      })
                    }
                    className="min-h-[40px] px-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center gap-1.5"
                  >
                    <Bookmark className="w-3.5 h-3.5" />
                    <span>Save</span>
                  </button>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#060913] border border-slate-200 dark:border-white/[0.08] font-mono text-xs sm:text-sm text-slate-800 dark:text-slate-100 leading-relaxed">
                {vp.fullPrompt}
              </div>

              <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                <span>Camera: {vp.cameraMovement}</span>
                <span>Lighting: {vp.lightingAndMood}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
