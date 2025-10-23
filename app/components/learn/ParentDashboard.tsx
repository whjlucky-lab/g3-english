'use client';

import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { getUserProgress } from '../../utils/storage';
import { UserProgress } from '../../utils/storage';

interface ParentDashboardProps {
  onNavigate: (tab: string) => void;
}

export default function ParentDashboard({ onNavigate }: ParentDashboardProps) {
  const { t } = useLanguage();
  const [progress, setProgress] = useState<UserProgress>(getUserProgress());
  const [selectedWeek, setSelectedWeek] = useState(0); // 0 = current week, 1 = last week, etc.

  useEffect(() => {
    setProgress(getUserProgress());
  }, []);

  const formatTime = (minutes: number): string => {
    if (minutes < 60) {
      return `${minutes}${t('time.minutes')}`;
    }
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return `${hours}${t('time.hours')}${remainingMinutes > 0 ? ` ${remainingMinutes}${t('time.minutes')}` : ''}`;
  };

  const getWeekDates = (weekOffset: number) => {
    const now = new Date();
    const startOfWeek = new Date(now);
    startOfWeek.setDate(now.getDate() - now.getDay() - (weekOffset * 7));
    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 6);
    
    return {
      start: startOfWeek.toLocaleDateString('zh-CN'),
      end: endOfWeek.toLocaleDateString('zh-CN'),
    };
  };

  const currentWeek = getWeekDates(0);
  const lastWeek = getWeekDates(1);

  return (
    <div className="p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white chinese-text mb-4">
            {t('parent.title')}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 chinese-text">
            学习进度报告与数据分析
          </p>
        </div>

        {/* Week Selector */}
        <div className="card p-4 mb-6">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-900 dark:text-white chinese-text">
              {t('parent.weekly_report')}
            </h3>
            <div className="flex space-x-2">
              <button
                onClick={() => setSelectedWeek(0)}
                className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                  selectedWeek === 0
                    ? 'bg-primary-500 text-white'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                }`}
              >
                本周
              </button>
              <button
                onClick={() => setSelectedWeek(1)}
                className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                  selectedWeek === 1
                    ? 'bg-primary-500 text-white'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                }`}
              >
                上周
              </button>
            </div>
          </div>
          <div className="mt-2 text-sm text-gray-600 dark:text-gray-400 chinese-text">
            {selectedWeek === 0 ? currentWeek.start : lastWeek.start} - {selectedWeek === 0 ? currentWeek.end : lastWeek.end}
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {/* Total Time */}
          <div className="card p-6 text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">
              {formatTime(progress.totalTime)}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400 chinese-text mb-1">
              总学习时长
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-500">
              累计学习时间
            </div>
          </div>

          {/* Weekly Time */}
          <div className="card p-6 text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">
              {formatTime(progress.weeklyTime)}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400 chinese-text mb-1">
              {selectedWeek === 0 ? '本周时长' : '上周时长'}
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-500">
              {t('parent.time_trend')}
            </div>
          </div>

          {/* Accuracy */}
          <div className="card p-6 text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">
              {progress.weeklyAccuracy}%
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400 chinese-text mb-1">
              {selectedWeek === 0 ? '本周正确率' : '上周正确率'}
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-500">
              {t('parent.accuracy_trend')}
            </div>
          </div>

          {/* Streak */}
          <div className="card p-6 text-center">
            <div className="text-3xl font-bold text-orange-600 mb-2">
              {progress.streak}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400 chinese-text mb-1">
              连续学习天数
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-500">
              学习习惯
            </div>
          </div>
        </div>

        {/* Detailed Analysis */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Learning Progress */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white chinese-text mb-4">
              学习进度
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-600 dark:text-gray-400 chinese-text">已完成单元</span>
                <span className="font-semibold text-gray-900 dark:text-white">
                  {progress.completedUnits.length} / 8
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div 
                  className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(progress.completedUnits.length / 8) * 100}%` }}
                ></div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600 dark:text-gray-400 chinese-text">获得金币</span>
                <span className="font-semibold text-yellow-600">
                  {progress.coins} 🪙
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600 dark:text-gray-400 chinese-text">成就徽章</span>
                <span className="font-semibold text-purple-600">
                  {progress.achievements.length} 🏆
                </span>
              </div>
            </div>
          </div>

          {/* Weak Points Analysis */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white chinese-text mb-4">
              {t('parent.weak_points')}
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                <span className="text-red-800 dark:text-red-300 chinese-text">单词拼写</span>
                <span className="text-red-600 font-semibold">需要加强</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                <span className="text-yellow-800 dark:text-yellow-300 chinese-text">语音发音</span>
                <span className="text-yellow-600 font-semibold">继续练习</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <span className="text-green-800 dark:text-green-300 chinese-text">对话理解</span>
                <span className="text-green-600 font-semibold">表现良好</span>
              </div>
            </div>
          </div>
        </div>

        {/* Next Week Goals */}
        <div className="card p-6 mb-8">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white chinese-text mb-4">
            {t('parent.next_week_goal')}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
              <div className="font-semibold text-blue-800 dark:text-blue-300 chinese-text mb-1">
                学习时长目标
              </div>
              <div className="text-2xl font-bold text-blue-600">
                {Math.max(progress.weeklyTime + 30, 120)} 分钟
              </div>
            </div>
            <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
              <div className="font-semibold text-green-800 dark:text-green-300 chinese-text mb-1">
                正确率目标
              </div>
              <div className="text-2xl font-bold text-green-600">
                {Math.min(progress.weeklyAccuracy + 5, 95)}%
              </div>
            </div>
            <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
              <div className="font-semibold text-purple-800 dark:text-purple-300 chinese-text mb-1">
                新单元目标
              </div>
              <div className="text-2xl font-bold text-purple-600">
                {Math.min(progress.completedUnits.length + 1, 8)} 个单元
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <button
            onClick={() => onNavigate('family_words')}
            className="card-hover card p-6 text-center group"
          >
            <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">📚</div>
            <h4 className="font-semibold text-gray-900 dark:text-white chinese-text mb-2">
              {t('parent.family_words')}
            </h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 chinese-text">
              自定义学习内容
            </p>
          </button>

          <button
            onClick={() => window.print()}
            className="card-hover card p-6 text-center group"
          >
            <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">🖨️</div>
            <h4 className="font-semibold text-gray-900 dark:text-white chinese-text mb-2">
              {t('parent.printable_list')}
            </h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 chinese-text">
              打印学习报告
            </p>
          </button>

          <button
            onClick={() => onNavigate('overview')}
            className="card-hover card p-6 text-center group"
          >
            <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">📊</div>
            <h4 className="font-semibold text-gray-900 dark:text-white chinese-text mb-2">
              详细数据
            </h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 chinese-text">
              查看完整统计
            </p>
          </button>
        </div>

        {/* Print Styles */}
        <style jsx>{`
          @media print {
            .no-print {
              display: none !important;
            }
            .card {
              break-inside: avoid;
              margin-bottom: 1rem;
            }
          }
        `}</style>
      </div>
    </div>
  );
}