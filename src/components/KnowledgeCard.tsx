import React, { useState } from 'react';
import {
  Bookmark,
  Copy,
  Share2,
  Clapperboard,
  ExternalLink,
  Atom,
  Cpu,
  Landmark,
  Orbit,
  Leaf,
  Lightbulb,
  Globe,
} from 'lucide-react';
import { KnowledgeCategory, KnowledgeItem } from '../types';

interface KnowledgeCardProps {
  item: KnowledgeItem;
  isSaved: boolean;
  onOpen: (item: KnowledgeItem) => void;
  onToggleSave: (item: KnowledgeItem) => void;
  onCopy: (text: string, label?: string) => void;
  onShare: (item: KnowledgeItem) => void;
  onCreateWithAi: (topic: string, category: KnowledgeCategory) => void;
  compact?: boolean;
}

const CATEGORY_ACCENT: Record<KnowledgeCategory, { bg: string; icon: React.ComponentType<{ className?: string }> }> = {
  Science: { bg: 'from-blue-600/20 via-indigo-900/30 to-slate-900', icon: Atom },
  Technology: { bg: 'from-indigo-600/20 via-blue-900/30 to-slate-900', icon: Cpu },
  History: { bg: 'from-amber-600/15 via-slate-800/60 to-slate-900', icon: Landmark },
  Space: { bg: 'from-violet-600/25 via-indigo-950/60 to-slate-950', icon: Orbit },
  Nature: { bg: 'from-cyan-600/20 via-blue-950/50 to-slate-900', icon: Leaf },
  Inventions: { bg: 'from-blue-500/20 via-violet-950/40 to-slate-900', icon: Lightbulb },
  World: { bg: 'from-sky-600/20 via-slate-900/70 to-slate-950', icon: Globe },
};

export const KnowledgeCard: React.FC<KnowledgeCardProps> = ({
  item,
  isSaved,
  onOpen,
  onToggleSave,
  onCopy,
  onShare,
  onCreateWithAi,
  compact = false,
}) => {
  const [imgError, setImgError] = useState(false);
  const meta = CATEGORY_ACCENT[item.category] ?? CATEGORY_ACCENT.Science;
  const CategoryIcon = meta.icon;

  const formattedCopy = `${item.title}\n\n${item.summary}\n\n${item.details}`;

  return (
    <article className="group flex flex-col justify-between rounded-2xl bg-white dark:bg-[#0D1426] border border-slate-200 dark:border-white/[0.08] overflow-hidden transition-colors duration-150 hover:border-blue-500/40 dark:hover:border-blue-500/35">
      <div>
        {!compact && (
          <button
            type="button"
            onClick={() => onOpen(item)}
            className="relative w-full aspect-[16/10] overflow-hidden bg-slate-900 block text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            {item.imageUrl && !imgError ? (
              <img
                src={item.imageUrl}
                alt={item.title}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            ) : (
              <div className={`w-full h-full bg-gradient-to-br ${meta.bg} flex flex-col items-center justify-center p-6`}>
                <CategoryIcon className="w-10 h-10 text-blue-400/80 mb-2" />
                <span className="text-xs font-medium text-slate-300 text-center line-clamp-1">{item.category}</span>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
            <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-slate-200/90">
              <span className="font-medium tracking-wide">
                {item.kind === 'daily' ? 'Daily Knowledge' : item.kind === 'trend' ? 'Trending Topic' : 'Amazing Fact'}
              </span>
              <span className="font-mono text-[11px] text-slate-300">{item.readTime}</span>
            </div>
          </button>
        )}

        <div className="p-4 sm:p-5">
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-2">
            <span className="font-medium text-blue-600 dark:text-blue-400">{item.category}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{item.sourceLabel}</span>
            {item.audienceAngle && (
              <>
                <span aria-hidden="true">·</span>
                <span className="truncate">{item.audienceAngle}</span>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => onOpen(item)}
            className="text-left w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-md"
          >
            <h3 className="font-display text-base sm:text-lg font-semibold leading-snug text-slate-900 dark:text-slate-50 text-balance group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
              {item.title}
            </h3>
          </button>

          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300 line-clamp-3">
            {item.summary}
          </p>

          {item.sourceUrls && item.sourceUrls.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1">
              {item.sourceUrls.slice(0, 2).map((src) => (
                <a
                  key={src.uri}
                  href={src.uri}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-blue-600 dark:text-blue-400 hover:underline max-w-[200px] truncate"
                >
                  <ExternalLink className="w-3 h-3 shrink-0" />
                  <span className="truncate">{src.title}</span>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="px-4 sm:px-5 py-3 border-t border-slate-100 dark:border-white/[0.06] flex items-center justify-between gap-2">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onToggleSave(item)}
            aria-label={isSaved ? 'Remove from saved' : 'Save item'}
            className={`min-h-[40px] min-w-[40px] px-2.5 rounded-xl flex items-center justify-center gap-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              isSaved
                ? 'bg-blue-600/15 text-blue-600 dark:text-blue-400'
                : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/[0.06] hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
            <span className="hidden sm:inline">{isSaved ? 'Saved' : 'Save'}</span>
          </button>

          <button
            type="button"
            onClick={() => onCopy(formattedCopy, 'Copied fact to clipboard')}
            aria-label="Copy content"
            className="min-h-[40px] min-w-[40px] px-2.5 rounded-xl flex items-center justify-center text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/[0.06] hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
          >
            <Copy className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => onShare(item)}
            aria-label="Share content"
            className="min-h-[40px] min-w-[40px] px-2.5 rounded-xl flex items-center justify-center text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/[0.06] hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => onCreateWithAi(item.title, item.category)}
          className="min-h-[40px] px-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
        >
          <Clapperboard className="w-3.5 h-3.5" />
          <span>Create Video</span>
        </button>
      </div>
    </article>
  );
};
