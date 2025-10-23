'use client';

import React, { useState } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { speakPhrase, getTTSService } from '../../utils/tts';
import { addMistake, addSRSItem, addCoins } from '../../utils/storage';
import { getSelectedUnit } from '../../utils/storage';
import { similarity, isAnswerCorrect, getSimilarityLevel } from '../../utils/levenshtein';
import { units } from '../../data/units';

interface PhrasesPanelProps {
  onNavigate: (tab: string) => void;
}

export default function PhrasesPanel({ onNavigate }: PhrasesPanelProps) {
  const { t } = useLanguage();
  const [currentUnit, setCurrentUnit] = useState(getSelectedUnit());
  const [isPlaying, setIsPlaying] = useState(false);
  const [practiceMode, setPracticeMode] = useState<'follow' | 'dictation' | 'fill_blank' | 'substitution'>('follow');
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [sessionCompleted, setSessionCompleted] = useState(false);

  const unit = units.find(u => u.id === currentUnit);
  const phrases = unit?.phrases || [];

  const currentPhrase = phrases[currentPhraseIndex];

  const handlePlayPhrase = async () => {
    if (isPlaying || !currentPhrase) return;
    
    setIsPlaying(true);
    try {
      await speakPhrase(currentPhrase.en);
    } catch (error) {
      console.error('TTS Error:', error);
    } finally {
      setIsPlaying(false);
    }
  };

  const handleSubmitAnswer = () => {
    if (!currentPhrase || showResult) return;
    
    const isCorrect = isAnswerCorrect(currentPhrase.en, userInput);
    const sim = similarity(currentPhrase.en, userInput);
    const level = getSimilarityLevel(sim);
    
    if (isCorrect) {
      setScore(score + 1);
      addCoins(10);
    } else {
      addMistake({
        type: 'phrase',
        word: currentPhrase.en,
        answer: currentPhrase.en,
        userAnswer: userInput,
        unitId: currentUnit,
      });
    }
    
    addSRSItem({
      id: `phrase-${currentUnit}-${currentPhrase.en}-${Date.now()}`,
      type: 'phrase',
      content: currentPhrase.en,
      unitId: currentUnit,
      box: 0,
    });
    
    setShowResult(true);
  };

  const handleNextPhrase = () => {
    if (currentPhraseIndex < phrases.length - 1) {
      setCurrentPhraseIndex(currentPhraseIndex + 1);
      setUserInput('');
      setShowResult(false);
    } else {
      setSessionCompleted(true);
    }
  };

  const handleRestartSession = () => {
    setCurrentPhraseIndex(0);
    setUserInput('');
    setShowResult(false);
    setScore(0);
    setSessionCompleted(false);
  };

  if (phrases.length === 0) {
    return (
      <div className="p-6 text-center">
        <div className="card p-8 max-w-md mx-auto">
          <div className="text-6xl mb-4">💬</div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white chinese-text mb-4">
            当前单元无短语练习
          </h3>
          <p className="text-gray-600 dark:text-gray-400 chinese-text mb-6">
            请选择其他单元进行短语学习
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
    const percentage = Math.round((score / phrases.length) * 100);
    
    return (
      <div className="p-6">
        <div className="card p-8 max-w-md mx-auto text-center">
          <div className="text-6xl mb-4">🎉</div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white chinese-text mb-4">
            练习完成！
          </h3>
          <div className="text-4xl font-bold text-primary-600 mb-2">
            {score} / {phrases.length}
          </div>
          <div className="text-lg text-gray-600 dark:text-gray-400 chinese-text mb-6">
            正确率: {percentage}%
          </div>
          <div className="space-y-3">
            <button
              onClick={handleRestartSession}
              className="btn-primary w-full"
            >
              重新练习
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

  if (!currentPhrase) {
    return (
      <div className="p-6 text-center">
        <div className="text-lg text-gray-600 dark:text-gray-400 chinese-text">
          加载中...
        </div>
      </div>
    );
  }

  const isCorrect = showResult ? isAnswerCorrect(currentPhrase.en, userInput) : null;
  const sim = showResult ? similarity(currentPhrase.en, userInput) : 0;
  const level = showResult ? getSimilarityLevel(sim) : null;

  return (
    <div className="p-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white chinese-text mb-4">
            {t('phrases.title')}
          </h2>
          <div className="flex items-center justify-center space-x-4 text-sm text-gray-600 dark:text-gray-400 chinese-text">
            <span>第 {currentPhraseIndex + 1} 题 / 共 {phrases.length} 题</span>
            <span>•</span>
            <span>当前得分: {score}</span>
          </div>
        </div>

        {/* Practice Mode Selector */}
        <div className="card p-4 mb-6">
          <h3 className="font-semibold text-gray-900 dark:text-white chinese-text mb-3">
            练习模式
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              { key: 'follow', label: '跟读', icon: '🎤' },
              { key: 'dictation', label: '听写', icon: '✍️' },
              { key: 'fill_blank', label: '填空', icon: '📝' },
              { key: 'substitution', label: '换词练句', icon: '🔄' },
            ].map((mode) => (
              <button
                key={mode.key}
                onClick={() => setPracticeMode(mode.key as any)}
                className={`p-3 rounded-lg border-2 transition-all duration-200 ${
                  practiceMode === mode.key
                    ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                    : 'border-gray-200 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-600'
                }`}
              >
                <div className="text-2xl mb-1">{mode.icon}</div>
                <div className="text-sm font-medium chinese-text">{mode.label}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Practice Card */}
        <div className="card p-8">
          {/* Phrase Display */}
          <div className="text-center mb-8">
            <div className="text-2xl font-bold text-primary-600 mb-4">
              {currentPhrase.en}
            </div>
            <div className="text-lg text-gray-600 dark:text-gray-400 chinese-text mb-2">
              {currentPhrase.zh}
            </div>
            {currentPhrase.context && (
              <div className="text-sm text-gray-500 dark:text-gray-500 chinese-text">
                {currentPhrase.context}
              </div>
            )}
            <button
              onClick={handlePlayPhrase}
              disabled={isPlaying}
              className="btn-primary mt-4"
            >
              {isPlaying ? t('common.loading') : t('common.play_audio')}
            </button>
          </div>

          {/* Practice Input */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 chinese-text mb-2">
                {practiceMode === 'follow' ? '跟读练习' : 
                 practiceMode === 'dictation' ? '听写练习' :
                 practiceMode === 'fill_blank' ? '填空练习' : '换词练句'}
              </label>
              <input
                type="text"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && !showResult && handleSubmitAnswer()}
                disabled={showResult}
                className="input text-center text-lg"
                placeholder={
                  practiceMode === 'follow' ? '跟读并输入短语' :
                  practiceMode === 'dictation' ? '听音输入短语' :
                  practiceMode === 'fill_blank' ? '填空输入' : '替换词汇练习'
                }
                autoFocus
              />
            </div>

            {/* Submit Button */}
            {!showResult && (
              <button
                onClick={handleSubmitAnswer}
                disabled={!userInput.trim()}
                className="btn-primary w-full"
              >
                {t('words.check_answer')}
              </button>
            )}

            {/* Result Display */}
            {showResult && (
              <div className="space-y-4">
                <div className={`text-center p-4 rounded-xl ${
                  isCorrect ? 'bg-green-50 dark:bg-green-900/20' : 'bg-red-50 dark:bg-red-900/20'
                }`}>
                  <div className={`text-2xl font-bold mb-2 ${level?.color || ''}`}>
                    {isCorrect ? '✅ 正确！' : '❌ 错误'}
                  </div>
                  <div className="text-lg text-gray-600 dark:text-gray-400 chinese-text mb-2">
                    {level?.description}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-500">
                    相似度: {Math.round(sim * 100)}%
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
                    <div className="font-medium text-gray-700 dark:text-gray-300 chinese-text mb-1">
                      {t('words.correct_answer')}
                    </div>
                    <div className="text-lg font-mono text-gray-900 dark:text-white">
                      {currentPhrase.en}
                    </div>
                  </div>
                  <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
                    <div className="font-medium text-gray-700 dark:text-gray-300 chinese-text mb-1">
                      {t('words.your_answer')}
                    </div>
                    <div className="text-lg font-mono text-gray-900 dark:text-white">
                      {userInput || '(空)'}
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleNextPhrase}
                  className="btn-primary w-full"
                >
                  {currentPhraseIndex < phrases.length - 1 ? t('common.next') : '完成练习'}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Practice Tips */}
        <div className="mt-6 card p-4">
          <h4 className="font-semibold text-gray-900 dark:text-white chinese-text mb-2">
            练习提示
          </h4>
          <ul className="text-sm text-gray-600 dark:text-gray-400 chinese-text space-y-1">
            <li>• 仔细听短语发音，注意语调和重音</li>
            <li>• 理解短语的使用场景和含义</li>
            <li>• 尝试在实际对话中运用这些短语</li>
            <li>• 相似度达到85%以上算正确</li>
          </ul>
        </div>
      </div>
    </div>
  );
}