'use client';

import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

interface MainNavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const navigationTabs = [
  { id: 'overview', icon: '📊', labelKey: 'nav.overview' },
  { id: 'letters', icon: '🔤', labelKey: 'nav.letters' },
  { id: 'words', icon: '📝', labelKey: 'nav.words' },
  { id: 'phrases', icon: '💬', labelKey: 'nav.phrases' },
  { id: 'dialogues', icon: '🎭', labelKey: 'nav.dialogues' },
  { id: 'mistakes', icon: '❌', labelKey: 'nav.mistakes' },
  { id: 'daily_review', icon: '📅', labelKey: 'nav.daily_review' },
  { id: 'challenge', icon: '🏆', labelKey: 'nav.challenge' },
  { id: 'parent_dashboard', icon: '👨‍👩‍👧‍👦', labelKey: 'nav.parent_dashboard' },
];

export default function MainNavigation({ activeTab, onTabChange }: MainNavigationProps) {
  const { t } = useLanguage();

  return (
    <div className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
      <div className="container mx-auto px-4">
        {/* Desktop navigation */}
        <div className="hidden md:block">
          <nav className="flex space-x-1 py-2">
            {navigationTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`flex items-center space-x-2 px-4 py-3 rounded-lg transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <span className="text-lg">{tab.icon}</span>
                <span className="font-medium chinese-text text-sm">
                  {t(tab.labelKey)}
                </span>
              </button>
            ))}
          </nav>
        </div>

        {/* Mobile navigation - horizontal scroll */}
        <div className="md:hidden">
          <div className="flex space-x-1 py-2 overflow-x-auto scrollbar-hide">
            {navigationTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`flex flex-col items-center space-y-1 px-3 py-2 rounded-lg transition-all duration-200 whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <span className="text-lg">{tab.icon}</span>
                <span className="font-medium chinese-text text-xs">
                  {t(tab.labelKey)}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
