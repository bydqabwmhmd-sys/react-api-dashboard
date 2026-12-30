import { NavLink } from 'react-router-dom';
import { Users, FileText, Languages } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export function NavBar() {
  const { t, toggleLanguage, language } = useLanguage();

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 ${
      isActive
        ? 'bg-teal-600 text-white'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    }`;

  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <span className="text-base font-bold tracking-tight text-slate-900">{t.appName}</span>

        <div className="flex items-center gap-2">
          <nav aria-label="Main navigation" className="flex items-center gap-1">
            <NavLink to="/users" className={navLinkClass}>
              <Users className="h-4 w-4" aria-hidden="true" />
              {t.users}
            </NavLink>
            <NavLink to="/posts" className={navLinkClass}>
              <FileText className="h-4 w-4" aria-hidden="true" />
              {t.posts}
            </NavLink>
          </nav>

          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={t.toggleLabel}
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
          >
            <Languages className="h-4 w-4" aria-hidden="true" />
            {t.toggleToArabic}
          </button>
        </div>
      </div>
    </header>
  );
}
