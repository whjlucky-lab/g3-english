'use client';

import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { getMistakes, clearMistakes, removeMistake } from '../../utils/storage';
import { Mistake } from '../../types';

interface MistakesPanelProps {
  onNavigate: (tab: string) => void;
}

export default function MistakesPanel({ onNavigate }: MistakesPanelProps) {
  const { t } = useLanguage();
  const [mistakes, setMistakes] = useState<Mistake[]>([]);
  const [isMistakesOnlyMode, setIsMistakesOnlyMode] = useState(false);
  const [filterType, setFilterType] = useState<'all' | 'word' | 'letter' | 'phrase' | 'dialogue'>('all');

  useEffect(() => {
    setMistakes(getMistakes());
  }, []);

  const filteredMistakes = mistakes.filter(mistake => {
    if (filterType === 'all') return true;
    return mistake.type === filterType;
  });

  const handleClearAllMistakes = () => {
    if (confirm('确定要清空所有错题吗？此操作不可恢复。')) {
      clearMistakes();
      setMistakes([]);
    }
  };

  const handleRemoveMistake = (index: number) => {
    removeMistake(index);
    setMistakes(getMistakes());
  };

  const handlePracticeMistakes = () => {
    setIsMistakesOnlyMode(true);
    // Navigate to appropriate practice mode based on mistake type
    onNavigate('words');
  };

  const formatDate = (timestamp: string | number | undefined) => {
    if (!timestamp) return '未知时间';
    const date = new Date(typeof timestamp === 'string' ? timestamp : timestamp);
    return date.toLocaleString('zh-CN');
  };

  const getTypeIcon = (type: string | undefined) => {
    switch (type) {
      case 'word': return '📝';
      case 'letter': return '🔤';
      case 'phrase': return '💬';
      case 'dialogue': return '🎭';
      default: return '❓';
    }
  };

  const getTypeLabel = (type: string | undefined) => {
    switch (type) {
      case 'word': return '单词';
      case 'letter': return '字母';
      case 'phrase': return '短语';
      case 'dialogue': return '对话';
      default: return '未知';
    }
  };

  if (mistakes.length === 0) {
    return (
      <div className="p-6 text-center">
        <div className="card p-8 max-w-md mx-auto">
          <div className="text-6xl mb-4">🎉</div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white chinese-text mb-4">
            {t('mistakes.no_mistakes')}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 chinese-text mb-6">
            太棒了！你还没有错题，继续保持！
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

  return (
    <div className="p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white chinese-text mb-4">
            {t('mistakes.title')}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 chinese-text">
            共 {mistakes.length} 道错题
          </p>
        </div>

        {/* Controls */}
        <div className="card p-6 mb-6">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={handlePracticeMistakes}
                className="btn-primary"
              >
                {t('mistakes.practice_mistakes_only')} ({filteredMistakes.length})
              </button>
              <div className="text-sm text-gray-600 dark:text-gray-400 chinese-text">
                {t('mistakes.double_points')}
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value as any)}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                <option value="all">全部类型</option>
                <option value="word">单词</option>
                <option value="letter">字母</option>
                <option value="phrase">短语</option>
                <option value="dialogue">对话</option>
              </select>
              
              <button
                onClick={handleClearAllMistakes}
                className="px-4 py-2 text-sm text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
              >
                {t('mistakes.clear_all')}
              </button>
            </div>
          </div>
        </div>

        {/* Mistakes List */}
        <div className="space-y-4">
          {filteredMistakes.map((mistake, index) => (
            <div key={index} className="card p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-3">
                    <span className="text-2xl">{getTypeIcon(mistake.type)}</span>
                    <div>
                      <div className="font-semibold text-gray-900 dark:text-white">
                        {getTypeLabel(mistake.type)} - Unit {mistake.unitId || '?'}
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-500">
                        {formatDate(mistake.timestamp || mistake.ts)}
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <div className="text-sm font-medium text-gray-700 dark:text-gray-300 chinese-text mb-1">
                        正确答案
                      </div>
                      <div className="text-lg font-mono text-gray-900 dark:text-white">
                        {mistake.answer || mistake.word || mistake.letter || 'N/A'}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-700 dark:text-gray-300 chinese-text mb-1">
                        你的答案
                      </div>
                      <div className="text-lg font-mono text-red-600 dark:text-red-400">
                        {mistake.userAnswer || '(空)'}
                      </div>
                    </div>
                  </div>
                </div>
                
                <button
                  onClick={() => handleRemoveMistake(index)}
                  className="ml-4 p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State for Filtered Results */}
        {filteredMistakes.length === 0 && filterType !== 'all' && (
          <div className="card p-8 text-center">
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white chinese-text mb-2">
              没有找到 {getTypeLabel(filterType)} 类型的错题
            </h3>
            <p className="text-gray-600 dark:text-gray-400 chinese-text">
              尝试选择其他类型或清空筛选条件
            </p>
          </div>
        )}

        {/* Practice Tips */}
        <div className="mt-6 card p-4">
          <h4 className="font-semibold text-gray-900 dark:text-white chinese-text mb-2">
            练习提示
          </h4>
          <ul className="text-sm text-gray-600 dark:text-gray-400 chinese-text space-y-1">
            <li>• 错题练习模式会获得双倍积分奖励</li>
            <li>• 建议定期复习错题，加深记忆</li>
            <li>• 可以按类型筛选错题进行专项练习</li>
            <li>• 掌握错题后可以手动删除记录</li>
          </ul>
        </div>
      </div>
    </div>
  );
}