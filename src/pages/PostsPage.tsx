import { useState } from 'react';
import { FileText, ChevronDown } from 'lucide-react';
import { apiClient } from '@/services/apiClient';
import { useFetch } from '@/hooks/useFetch';
import { LoadingState, EmptyState, ErrorState } from '@/components/StateViews';
import type { JsonPlaceholderPost } from '@/types/api.types';
import type { Translations } from '@/i18n/translations';

interface Props {
  t: Translations;
}

export function PostsPage({ t }: Props) {
  const { status, data, error, retry } = useFetch<JsonPlaceholderPost>(apiClient.getPosts);
  const [expanded, setExpanded] = useState<number | null>(null);

  if (status === 'loading') return <LoadingState label={t.loadingPosts} />;
  if (status === 'empty') return <EmptyState label={t.emptyPosts} />;
  if (status === 'error')
    return (
      <ErrorState
        title={t.errorTitle}
        message={error ?? t.errorTitle}
        onRetry={retry}
        retryLabel={t.retry}
      />
    );

  return (
    <div className="space-y-4">
      <p className="text-sm font-medium text-slate-500">{t.postCount(data.length)}</p>
      <ul className="space-y-3">
        {data.map((post) => {
          const isOpen = expanded === post.id;
          const shortBody = post.body.length > 140 ? `${post.body.slice(0, 140)}…` : post.body;

          return (
            <li key={post.id}>
              <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-slate-300 hover:shadow-md">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-800">
                    <FileText className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-base font-semibold capitalize leading-snug text-slate-900">
                      {post.title}
                    </h2>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{shortBody}</p>
                    {post.body.length > 140 && (
                      <button
                        type="button"
                        onClick={() => setExpanded(isOpen ? null : post.id)}
                        aria-expanded={isOpen}
                        className="mt-2 inline-flex items-center gap-1 rounded text-sm font-medium text-teal-700 underline-offset-2 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
                      >
                        {isOpen ? t.readLess : t.readMore}
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                          aria-hidden="true"
                        />
                      </button>
                    )}
                    {isOpen && (
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">{post.body}</p>
                    )}
                  </div>
                </div>
              </article>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
