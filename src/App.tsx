import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { NavBar } from '@/components/NavBar';
import { UsersPage } from '@/pages/UsersPage';
import { PostsPage } from '@/pages/PostsPage';
import { LanguageProvider, useLanguage } from '@/context/LanguageContext';

function Shell() {
  const { language, direction, t } = useLanguage();
  const location = useLocation();

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = direction;
  }, [language, direction]);

  return (
    <div dir={direction} lang={language} className="min-h-screen bg-slate-50">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-teal-600 focus:px-4 focus:py-2 focus:text-white"
      >
        {t.skipToContent}
      </a>

      <NavBar />

      <main id="main-content" className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <Routes>
          <Route path="/" element={<Navigate to="/users" replace />} />
          <Route path="/users" element={<UsersPage t={t} key={location.pathname} />} />
          <Route path="/posts" element={<PostsPage t={t} />} />
          <Route path="*" element={<Navigate to="/users" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <Shell />
    </LanguageProvider>
  );
}
