'use client';

import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { getDueTodayItems, updateSRSItem, addCoins, addStudyTime } from '../../utils/storage';
import { SRSItem } from '../../utils/storage';

interface DailyReviewPanelProps {
  onNavigate: (tab: string) => void;
}

export default function DailyReviewPanel({ onNavigate }: DailyReviewPanelProps) {
  const { t } = useLanguage();
  const [dueItems, setDueItems] = useState<SRSItem[]>([]);
  const [currentItemIndex, setCurrentItemIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [showResult, setShowResult] = useState(false);
  const [sessionCompleted, setSessionCompleted] = useState(false);
  const [score, setScore] = useState(0);
  const [startTime, setStartTime] = useState<number | null>(null);

  useEffect(() => {
    setDueItems(getDueTodayItems());
    setStartTime(Date.now());
  }, []);

  const currentItem = dueItems[currentItemIndex];

  const handleSubmitAnswer = () => {
    if (!currentItem || showResult) return;
    
    // Simple answer checking (in real implementation, this would be more sophisticated)
    const isCorrect = userAnswer.toLowerCase().trim() === currentItem.content.toLowerCase().trim();
    
    // Update SRS item
    updateSRSItem(currentItem.id, isCorrect);
    
    if (isCorrect) {
      setScore(score + 1);
      addCoins(5);
    }
    
    setShowResult(true);
  };

  const handleNextItem = () => {
    if (currentItemIndex < dueItems.length - 1) {
      setCurrentItemIndex(currentItemIndex + 1);
      setUserAnswer('');
      setShowResult(false);
    } else {
      // Session completed
      if (startTime) {
        const duration = Math.round((Date.now() - startTime) / 1000 / 60); // minutes
        addStudyTime(duration);
      }
      setSessionCompleted(true);
    }
  };

  const handleRestartSession = () => {
    setDueItems(getDueTodayItems());
    setCurrentItemIndex(0);
    setUserAnswer('');
    setShowResult(false);
    setSessionCompleted(false);
    setScore(0);
    setStartTime(Date.now());
  };

  const getBoxLabel = (box: number) => {
    const labels = ['今天', '明天', '3天后', '7天后', '14天后'];
    return labels[box] || '未知';
  };

  const getBoxColor = (box: number) => {
    const colors = [
      'text-red-600 bg-red-100 dark:bg-red-900/20',
      'text-orange-600 bg-orange-100 dark:bg-orange-900/20',
      'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20',
      'text-blue-600 bg-blue-100 dark:bg-blue-900/20',
      'text-green-600 bg-green-100 dark:bg-green-900/20',
    ];
    return colors[box] || 'text-gray-600 bg-gray-100 dark:bg-gray-900/20';
  };

  if (dueItems.length === 0) {
    return (
      <div className="p-6 text-center">
        <div className="card p-8 max-w-md mx-auto">
          <div className="text-6xl mb-4">🎉</div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white chinese-text mb-4">
            今日复习完成！
          </h3>
          <p className="text-gray-600 dark:text-gray-400 chinese-text mb-6">
            今天没有需要复习的内容，继续保持学习节奏！
          </p>
          <button
            onClick={() => onNavigate('overview')}
            className="btn-primary w-full"
          >
            返回总览
          </button>
        </div>
      </div>
    );
  }

  if (sessionCompleted) {
    const percentage = Math.round((score / dueItems.length) * 100);
    
    return (
      <div className="p-6">
        <div className="card p-8 max-w-md mx-auto text-center">
          <div className="text-6xl mb-4">🎉</div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white chinese-text mb-4">
            复习完成！
          </h3>
          <div className="text-4xl font-bold text-primary-600 mb-2">
            {score} / {dueItems.length}
          </div>
          <div className="text-lg text-gray-600 dark:text-gray-400 chinese-text mb-6">
            正确率: {percentage}%
          </div>
          <div className="space-y-3">
            <button
              onClick={handleRestartSession}
              className="btn-primary w-full"
            >
              重新复习
            </button>
            <button
              onClick={() => onNavigate('overview')}
              className="btn-secondary w-full"
            >
              返回总览
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!currentItem) {
    return (
      <div className="p-6 text-center">
        <div className="text-lg text-gray-600 dark:text-gray-400 chinese-text">
          加载中...
        </div>
      </div>
    );
  }

  const isCorrect = showResult ? userAnswer.toLowerCase().trim() === currentItem.content.toLowerCase().trim() : null;

  return (
    <div className="p-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white chinese-text mb-4">
            {t('daily_review.title')}
          </h2>
          <div className="flex items-center justify-center space-x-4 text-sm text-gray-600 dark:text-gray-400 chinese-text">
            <span>第 {currentItemIndex + 1} 题 / 共 {dueItems.length} 题</span>
            <span>•</span>
            <span>当前得分: {score}</span>
          </div>
        </div>

        {/* SRS Box Info */}
        <div className="card p-4 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <span className="text-2xl">📦</span>
              <div>
                <div className="font-semibold text-gray-900 dark:text-white chinese-text">
                  SRS 复习盒
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400 chinese-text">
                  当前项目在 {getBoxLabel(currentItem.box)} 复习
                </div>
              </div>
            </div>
            <div className={`px-3 py-1 rounded-full text-sm font-medium ${getBoxColor(currentItem.box)}`}>
              盒 {currentItem.box}
            </div>
          </div>
        </div>

        {/* Review Item */}
        <div className="card p-8">
          <div className="text-center mb-8">
            <div className="text-2xl font-bold text-primary-600 mb-4">
              {currentItem.content}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400 chinese-text mb-2">
              {currentItem.type === 'word' ? '单词' :
               currentItem.type === 'letter' ? '字母' :
               currentItem.type === 'phrase' ? '短语' : '对话'}
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-500">
              Unit {currentItem.unitId} • 复习次数: {currentItem.reviewCount}
            </div>
          </div>

          {/* Input Section */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 chinese-text mb-2">
                请输入答案
              </label>
              <input
                type="text"
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && !showResult && handleSubmitAnswer()}
                disabled={showResult}
                className="input text-center text-lg"
                placeholder="输入你的答案"
                autoFocus
              />
            </div>

            {/* Submit Button */}
            {!showResult && (
              <button
                onClick={handleSubmitAnswer}
                disabled={!userAnswer.trim()}
                className="btn-primary w-full"
              >
                检查答案
              </button>
            )}

            {/* Result Display */}
            {showResult && (
              <div className="space-y-4">
                <div className={`text-center p-4 rounded-xl ${
                  isCorrect ? 'bg-green-50 dark:bg-green-900/20' : 'bg-red-50 dark:bg-red-900/20'
                }`}>
                  <div className={`text-2xl font-bold mb-2 ${
                    isCorrect ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {isCorrect ? '✅ 正确！' : '❌ 错误'}
                  </div>
                  <div className="text-lg text-gray-600 dark:text-gray-400 chinese-text mb-2">
                    {isCorrect ? '很好！继续加油！' : '没关系，继续努力！'}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
                    <div className="font-medium text-gray-700 dark:text-gray-300 chinese-text mb-1">
                      正确答案
                    </div>
                    <div className="text-lg font-mono text-gray-900 dark:text-white">
                      {currentItem.content}
                    </div>
                  </div>
                  <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
                    <div className="font-medium text-gray-700 dark:text-gray-300 chinese-text mb-1">
                      你的答案
                    </div>
                    <div className="text-lg font-mono text-gray-900 dark:text-white">
                      {userAnswer || '(空)'}
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleNextItem}
                  className="btn-primary w-full"
                >
                  {currentItemIndex < dueItems.length - 1 ? '下一题' : '完成复习'}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* SRS Algorithm Info */}
        <div className="mt-6 card p-4">
          <h4 className="font-semibold text-gray-900 dark:text-white chinese-text mb-2">
            SRS 算法说明
          </h4>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-sm">
            {[
              { box: 0, label: '今天', desc: '答错回到盒0' },
              { box: 1, label: '明天', desc: '答对进入盒1' },
              { box: 2, label: '3天后', desc: '答对进入盒2' },
              { box: 3, label: '7天后', desc: '答对进入盒3' },
              { box: 4, label: '14天后', desc: '答对进入盒4' },
            ].map((item) => (
              <div key={item.box} className={`p-2 rounded-lg text-center ${getBoxColor(item.box)}`}>
                <div className="font-medium">{item.label}</div>
                <div className="text-xs opacity-75">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}