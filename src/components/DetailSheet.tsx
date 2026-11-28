import React, { useState } from 'react';
import { X, Bookmark, Copy, Share2, Clapperboard, ExternalLink } from 'lucide-react';
import { KnowledgeCategory, KnowledgeItem } from '../types';

interface DetailSheetProps {
  item: KnowledgeItem | null;
  isSaved: boolean;
  onClose: () => void;
  onToggleSave: (item: KnowledgeItem) => void;
  onCopy: (text: string, label?: string) => void;
  onShare: (item: KnowledgeItem) => void;
  onCreateWithAi: (topic: string, category: KnowledgeCategory) => void;
}

export const DetailSheet: React.FC<DetailSheetProps> = ({
  item,
  isSaved,
  onClose,
  onToggleSave,
  onCopy,
  onShare,
  onCreateWithAi,
}) => {
  const [imgError, setImgError] = useState(false);
  if (!item) return null;

  const fullText = `${item.title}\n\n${item.summary}\n\n${item.details}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/65 backdrop-blur-sm p-0 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-sheet-title"
      onClick={onClose}
    >
      <div
        className="w-full md:max-w-2xl max-h-[90vh] flex flex-col rounded-t-3xl md:rounded-3xl bg-white dark:bg-[#0D1426] border border-slate-200 dark:border-white/[0.1] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="md:hidden pt-3 pb-1 flex justify-center shrink-0">
          <div className="w-10 h-1.5 rounded-full bg-slate-300 dark:bg-slate-700" />
        </div>

        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-100 dark:border-white/[0.08] shrink-0">
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-semibold text-blue-600 dark:text-blue-400">{item.category}</span>
            <span aria-hidden="true">·</span>
            <span>{item.readTime}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{item.sourceLabel}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close detail view"
            className="min-h-[44px] min-w-[44px] -mr-2 rounded-xl flex items-center justify-center text-slate-500 hover:bg-slate-100 dark:hover:bg-white/[0.06] dark:text-slate-400"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-5 sm:p-6 space-y-5">
          {item.imageUrl && !imgError && (
            <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden bg-slate-900">
              <img
                src={item.imageUrl}
                alt={item.title}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div>
            <h2
              id="detail-sheet-title"
              className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white leading-snug text-balance"
            >
              {item.title}
            </h2>
            <p className="mt-3 text-base font-medium text-slate-700 dark:text-slate-200 leading-relaxed">
              {item.summary}
            </p>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {item.details}
            </p>
          </div>

          {item.creatorHook && (
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#131C33] border border-slate-200 dark:border-white/[0.08]">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="text-xs font-semibold text-violet-600 dark:text-violet-400">
                  Suggested Video Hook
                </span>
                <button
                  type="button"
                  onClick={() => onCopy(item.creatorHook || '', 'Copied video hook')}
                  className="text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline min-h-[32px] px-2"
                >
                  Copy hook
                </button>
              </div>
              <p className="text-sm text-slate-800 dark:text-slate-100 leading-relaxed">
                “{item.creatorHook}”
              </p>
            </div>
          )}

          {item.sourceUrls && item.sourceUrls.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Grounded Web Sources
              </h3>
              <div className="flex flex-col gap-2">
                {item.sourceUrls.map((src) => (
                  <a
                    key={src.uri}
                    href={src.uri}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.06] text-xs text-blue-600 dark:text-blue-400 hover:border-blue-500/40"
                  >
                    <span className="truncate">{src.title}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="p-4 sm:px-6 border-t border-slate-100 dark:border-white/[0.08] bg-white dark:bg-[#0D1426] flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleSave(item)}
              className={`min-h-[44px] px-3.5 rounded-xl border text-xs font-medium flex items-center gap-1.5 transition-colors ${
                isSaved
                  ? 'bg-blue-600/15 border-blue-500/40 text-blue-600 dark:text-blue-400'
                  : 'border-slate-200 dark:border-white/[0.1] text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/[0.05]'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
              <span>{isSaved ? 'Saved' : 'Save'}</span>
            </button>
            <button
              type="button"
              onClick={() => onCopy(fullText, 'Copied full knowledge card')}
              className="min-h-[44px] px-3.5 rounded-xl border border-slate-200 dark:border-white/[0.1] text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/[0.05] text-xs font-medium flex items-center gap-1.5 transition-colors"
            >
              <Copy className="w-4 h-4" />
              <span>Copy</span>
            </button>
            <button
              type="button"
              onClick={() => onShare(item)}
              className="min-h-[44px] px-3.5 rounded-xl border border-slate-200 dark:border-white/[0.1] text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/[0.05] text-xs font-medium flex items-center gap-1.5 transition-colors"
            >
              <Share2 className="w-4 h-4" />
              <span>Share</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              onCreateWithAi(item.title, item.category);
              onClose();
            }}
            className="min-h-[44px] px-5 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white text-xs sm:text-sm font-semibold flex items-center gap-2 transition-opacity whitespace-nowrap"
          >
            <Clapperboard className="w-4 h-4" />
            <span>Open in AI Creator Studio</span>
          </button>
        </div>
      </div>
    </div>
  );
};
