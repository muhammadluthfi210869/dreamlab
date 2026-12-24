'use client';

import React, { useState } from 'react';
import { CheckCircle2, Copy, Share2 } from 'lucide-react';

interface ArticleShareButtonsProps {
  articleTitle: string;
  articleUrl: string;
}

/**
 * Interactive share controls (copy link + WhatsApp share) isolated as a small
 * client island so ArticleTemplate remains a Server Component.
 */
export default function ArticleShareButtons({
  articleTitle,
  articleUrl,
}: ArticleShareButtonsProps) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(articleUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-b border-neutral-200/50 text-xs max-w-4xl mx-auto xl:max-w-none">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={copyToClipboard}
          className="flex items-center gap-2 bg-white hover:bg-neutral-50 text-neutral-600 px-3.5 py-2 rounded-xl transition-all font-bold border border-neutral-200"
        >
          {copied ? (
            <>
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span className="text-emerald-500">Tersalin</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              <span>Salin Link</span>
            </>
          )}
        </button>

        <a
          href={`https://wa.me/?text=${encodeURIComponent(`${articleTitle} - ${articleUrl}`)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-white hover:bg-neutral-50 text-neutral-600 px-3.5 py-2 rounded-xl transition-all font-bold border border-neutral-200"
        >
          <Share2 className="w-4 h-4" />
          <span>Bagikan WA</span>
        </a>
      </div>
    </div>
  );
}
