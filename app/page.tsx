'use client';

import Link from "next/link";
import { LanguageProvider, useLanguage } from "./contexts/LanguageContext";

function HomeContent() {
  const { t } = useLanguage();

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-primary-50 to-secondary-100 dark:from-gray-900 dark:to-gray-800 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white dark:bg-gray-800 shadow-xl p-8 text-center">
        <h1 className="text-4xl font-bold text-gray-800 dark:text-white mb-3 chinese-text">
          G3 English
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 chinese-text">
          用趣味游戏学英文
        </p>
        <Link 
          href="/learn"
          className="inline-block w-full py-3 px-6 bg-primary-500 hover:bg-primary-600 text-white font-semibold rounded-lg shadow-md transition-colors duration-200"
        >
          {t('common.start_learning')}
        </Link>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <LanguageProvider>
      <HomeContent />
    </LanguageProvider>
  );
}
