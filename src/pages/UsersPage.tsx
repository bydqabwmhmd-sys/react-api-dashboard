import { Users as UsersIcon, Mail, Phone, Globe, Building2, MapPin } from 'lucide-react';
import { apiClient } from '@/services/apiClient';
import { useFetch } from '@/hooks/useFetch';
import { LoadingState, EmptyState, ErrorState } from '@/components/StateViews';
import type { JsonPlaceholderUser } from '@/types/api.types';
import type { Translations } from '@/i18n/translations';

interface Props {
  t: Translations;
}

export function UsersPage({ t }: Props) {
  const { status, data, error, retry } = useFetch<JsonPlaceholderUser>(apiClient.getUsers);

  if (status === 'loading') return <LoadingState label={t.loadingUsers} />;
  if (status === 'empty') return <EmptyState label={t.emptyUsers} />;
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
      <p className="text-sm font-medium text-slate-500">{t.userCount(data.length)}</p>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {data.map((user) => (
          <li key={user.id}>
            <article className="group h-full rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md focus-within:border-slate-300 focus-within:shadow-md">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-teal-100 text-teal-800">
                  <UsersIcon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h2 className="truncate text-base font-semibold text-slate-900">{user.name}</h2>
                  <p className="truncate text-sm text-slate-500">@{user.username}</p>
                </div>
              </div>

              <dl className="mt-4 space-y-2 text-sm text-slate-600">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                  <dt className="sr-only">{t.email}</dt>
                  <dd className="truncate">
                    <a
                      href={`mailto:${user.email}`}
                      className="rounded text-teal-700 underline-offset-2 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
                    >
                      {user.email}
                    </a>
                  </dd>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                  <dt className="sr-only">{t.phone}</dt>
                  <dd className="truncate" dir="ltr">
                    {user.phone}
                  </dd>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                  <dt className="sr-only">{t.website}</dt>
                  <dd className="truncate" dir="ltr">
                    {user.website}
                  </dd>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                  <dt className="sr-only">{t.city}</dt>
                  <dd className="truncate">{user.address.city}</dd>
                </div>
                <div className="flex items-center gap-2">
                  <Building2 className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                  <dt className="sr-only">{t.company}</dt>
                  <dd className="truncate">{user.company.name}</dd>
                </div>
              </dl>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
