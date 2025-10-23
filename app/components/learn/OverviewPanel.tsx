'use client';

import React, { useEffect, useState } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { getUserProgress, getDueTodayItems } from '../../utils/storage';
import { UserProgress, SRSItem } from '../../utils/storage';

interface OverviewPanelProps {
  onNavigate: (tab: string) => void;
}

export default function OverviewPanel({ onNavigate }: OverviewPanelProps) {
  const { t } = useLanguage();
  const [progress, setProgress] = useState<UserProgress>(getUserProgress());
  const [dueItems, setDueItems] = useState<SRSItem[]>([]);

  useEffect(() => {
    // Update progress and due items
    setProgress(getUserProgress());
    setDueItems(getDueTodayItems());
  }, []);

  const formatTime = (minutes: number): string => {
    if (minutes < 60) {
      return `${minutes}${t('time.minutes')}`;
    }
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return `${hours}${t('time.hours')}${remainingMinutes > 0 ? ` ${remainingMinutes}${t('time.minutes')}` : ''}`;
  };

  const getAccuracyColor = (accuracy: number): string => {
    if (accuracy >= 90) return 'text-green-600';
    if (accuracy >= 80) return 'text-blue-600';
    if (accuracy >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getStreakEmoji = (streak: number): string => {
    if (streak >= 30) return '🔥';
    if (streak >= 14) return '⭐';
    if (streak >= 7) return '💪';
    if (streak >= 3) return '👍';
    return '🌱';
  };

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white chinese-text mb-2">
          {t('overview.title')}
        </h2>
        <p className="text-gray-600 dark:text-gray-400 chinese-text">
          {new Date().toLocaleDateString('zh-CN', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            weekday: 'long'
          })}
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Due Today */}
        <div className="card p-6 text-center">
          <div className="text-3xl font-bold text-primary-600 mb-2">
            {dueItems.length}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400 chinese-text mb-1">
            {t('overview.due_today')}
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-500">
            SRS复习项目
          </div>
        </div>

        {/* Weekly Time */}
        <div className="card p-6 text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">
            {formatTime(progress.weeklyTime)}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400 chinese-text mb-1">
            {t('overview.weekly_time')}
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-500">
            本周学习时长
          </div>
        </div>

        {/* Weekly Accuracy */}
        <div className="card p-6 text-center">
          <div className={`text-3xl font-bold mb-2 ${getAccuracyColor(progress.weeklyAccuracy)}`}>
            {progress.weeklyAccuracy}%
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400 chinese-text mb-1">
            {t('overview.weekly_accuracy')}
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-500">
            本周正确率
          </div>
        </div>

        {/* Streak */}
        <div className="card p-6 text-center">
          <div className="text-3xl font-bold text-orange-600 mb-2 flex items-center justify-center">
            <span className="mr-2">{getStreakEmoji(progress.streak)}</span>
            {progress.streak}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400 chinese-text mb-1">
            {t('overview.streak')}
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-500">
            连续学习天数
          </div>
        </div>
      </div>

      {/* Coins and Achievements */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Coins */}
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-yellow-600 mb-1">
                {progress.coins}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400 chinese-text">
                {t('overview.coins')}
              </div>
            </div>
            <div className="text-3xl">🪙</div>
          </div>
        </div>

        {/* Achievements */}
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-purple-600 mb-1">
                {progress.achievements.length}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400 chinese-text">
                成就徽章
              </div>
            </div>
            <div className="text-3xl">🏆</div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white chinese-text">
          快速开始
        </h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Continue Learning */}
          <button
            onClick={() => onNavigate('words')}
            className="card-hover card p-6 text-left group"
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <span className="text-2xl">📚</span>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white chinese-text mb-1">
                  {t('common.continue_learning')}
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 chinese-text">
                  继续学习单词
                </p>
              </div>
            </div>
          </button>

          {/* Daily Review */}
          <button
            onClick={() => onNavigate('daily_review')}
            className="card-hover card p-6 text-left group"
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <span className="text-2xl">📅</span>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white chinese-text mb-1">
                  {t('nav.daily_review')}
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 chinese-text">
                  {dueItems.length} 项待复习
                </p>
              </div>
            </div>
          </button>

          {/* Practice Mistakes */}
          <button
            onClick={() => onNavigate('mistakes')}
            className="card-hover card p-6 text-left group"
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <span className="text-2xl">❌</span>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white chinese-text mb-1">
                  {t('nav.mistakes')}
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 chinese-text">
                  练习错题
                </p>
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* Progress Summary */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white chinese-text mb-4">
          学习进度
        </h3>
        
        <div className="space-y-4">
          {/* Total Time */}
          <div className="flex items-center justify-between">
            <span className="text-gray-600 dark:text-gray-400 chinese-text">总学习时长</span>
            <span className="font-semibold text-gray-900 dark:text-white">
              {formatTime(progress.totalTime)}
            </span>
          </div>

          {/* Completed Units */}
          <div className="flex items-center justify-between">
            <span className="text-gray-600 dark:text-gray-400 chinese-text">已完成单元</span>
            <span className="font-semibold text-gray-900 dark:text-white">
              {progress.completedUnits.length} / 8
            </span>
          </div>

          {/* Last Active */}
          <div className="flex items-center justify-between">
            <span className="text-gray-600 dark:text-gray-400 chinese-text">最后学习</span>
            <span className="font-semibold text-gray-900 dark:text-white">
              {new Date(progress.lastActiveDate).toLocaleDateString('zh-CN')}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}