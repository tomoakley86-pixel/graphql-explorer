'use client';

import { useState, useCallback } from 'react';
import { ExternalLink, Copy, Check } from 'lucide-react';

export interface GraphQLExampleQueryProps {
  title: string;
  description: string;
  code: string;
  onOpenInPlayground?: () => void;
  showCopyButton?: boolean;
}

export default function GraphQLExampleQuery({
  title,
  description,
  code,
  onOpenInPlayground,
  showCopyButton = true,
}: GraphQLExampleQueryProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }, [code]);

  return (
    <div className="rounded-lg border border-gray-200 bg-white overflow-hidden">
      {/* Header: title + description */}
      <div className="border-b border-gray-200 bg-gray-50/80 px-5 py-4">
        <h3 className="text-base font-semibold text-gray-900 mb-1.5">
          {title}
        </h3>
        <p className="text-sm text-gray-600 leading-relaxed">
          {description}
        </p>
      </div>

      {/* Code block */}
      <div className="bg-gray-100 border-b border-gray-200">
        <pre className="p-5 m-0 overflow-x-auto text-sm font-mono text-gray-800 leading-relaxed">
          <code>{code}</code>
        </pre>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap items-center gap-3 px-5 py-3 bg-gray-50/50 border-t border-gray-200">
        {onOpenInPlayground && (
          <button
            type="button"
            onClick={onOpenInPlayground}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-gray-900 text-white text-sm font-medium hover:bg-gray-800 transition-colors"
          >
            Open in Playground
            <ExternalLink className="w-4 h-4 opacity-70" />
          </button>
        )}
        {showCopyButton && (
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-gray-300 bg-white text-gray-700 text-sm font-medium hover:bg-gray-50 hover:border-gray-400 transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-green-600" />
                Copied
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-gray-500" />
                Copy Query
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}
