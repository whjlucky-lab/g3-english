'use client';

import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { speakWord, getTTSService } from '../../utils/tts';
import { addMistake, addSRSItem, addCoins, addStudyTime } from '../../utils/storage';
import { getSelectedUnit } from '../../utils/storage';
import { similarity, isAnswerCorrect, getSimilarityLevel, calculateScore } from '../../utils/levenshtein';
import { units } from '../../data/units';

interface WordsPanelProps {
  onNavigate: (tab: string) => void;
}

interface PracticeSession {
  words: string[];
  currentIndex: number;
  score: number;
  totalQuestions: number;
  startTime: number;
}

export default function WordsPanel({ onNavigate }: WordsPanelProps) {
  const { t } = useLanguage();
  const [currentUnit, setCurrentUnit] = useState(getSelectedUnit());
  const [isPlaying, setIsPlaying] = useState(false);
  const [userInput, setUserInput] = useState('');
  const [showResult, setShowResult] = useState(false);
  const [currentWord, setCurrentWord] = useState('');
  const [practiceSession, setPracticeSession] = useState<PracticeSession | null>(null);
  const [sessionCompleted, setSessionCompleted] = useState(false);
  const [isMistakesOnly, setIsMistakesOnly] = useState(false);

  const unit = units.find(u => u.id === currentUnit);
  const words = unit?.words || [];

  useEffect(() => {
    if (words.length === 0) {
      // No words in current unit, show message
      return;
    }
    
    // Start a new practice session
    startNewSession();
  }, [currentUnit, isMistakesOnly]);

  const startNewSession = () => {
    if (words.length === 0) return;
    
    // For now, use all words. Later we can implement mistakes-only mode
    const sessionWords = [...words.map(w => w.en)];
    
    setPracticeSession({
      words: sessionWords,
      currentIndex: 0,
      score: 0,
      totalQuestions: sessionWords.length,
      startTime: Date.now(),
    });
    
    setCurrentWord(sessionWords[0]);
    setUserInput('');
    setShowResult(false);
    setSessionCompleted(false);
  };

  const handlePlayWord = async () => {
    if (isPlaying || !currentWord) return;
    
    setIsPlaying(true);
    try {
      await speakWord(currentWord);
    } catch (error) {
      console.error('TTS Error:', error);
    } finally {
      setIsPlaying(false);
    }
  };

  const handleSubmitAnswer = () => {
    if (!practiceSession || !currentWord || showResult) return;
    
    const isCorrect = isAnswerCorrect(currentWord, userInput);
    const sim = similarity(currentWord, userInput);
    const level = getSimilarityLevel(sim);
    const points = calculateScore(sim);
    
    // Update score
    const newScore = practiceSession.score + points;
    
    // Add to mistakes if incorrect
    if (!isCorrect) {
      addMistake({
        type: 'word',
        word: currentWord,
        answer: currentWord,
        userAnswer: userInput,
        unitId: currentUnit,
      });
    }
    
    // Add to SRS
    addSRSItem({
      id: `word-${currentUnit}-${currentWord}-${Date.now()}`,
      type: 'word',
      content: currentWord,
      unitId: currentUnit,
      box: 0,
    });
    
    // Add coins based on performance
    const coinsEarned = Math.round(points / 10);
    addCoins(coinsEarned);
    
    setPracticeSession(prev => prev ? {
      ...prev,
      score: newScore,
    } : null);
    
    setShowResult(true);
  };

  const handleNextWord = () => {
    if (!practiceSession) return;
    
    const nextIndex = practiceSession.currentIndex + 1;
    
    if (nextIndex >= practiceSession.words.length) {
      // Session completed
      const endTime = Date.now();
      const duration = Math.round((endTime - practiceSession.startTime) / 1000 / 60); // minutes
      addStudyTime(duration);
      
      setSessionCompleted(true);
    } else {
      // Next word
      setPracticeSession(prev => prev ? {
        ...prev,
        currentIndex: nextIndex,
      } : null);
      
      setCurrentWord(practiceSession.words[nextIndex]);
      setUserInput('');
      setShowResult(false);
    }
  };

  const handleRestartSession = () => {
    startNewSession();
  };

  const getCurrentWordInfo = () => {
    const wordObj = words.find(w => w.en === currentWord);
    return wordObj;
  };

  if (words.length === 0) {
    return (
      <div className="p-6 text-center">
        <div className="card p-8 max-w-md mx-auto">
          <div className="text-6xl mb-4">📝</div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white chinese-text mb-4">
            当前单元无单词练习
          </h3>
          <p className="text-gray-600 dark:text-gray-400 chinese-text mb-6">
            请选择其他单元进行单词学习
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

  if (sessionCompleted && practiceSession) {
    const percentage = Math.round((practiceSession.score / (practiceSession.totalQuestions * 100)) * 100);
    const isExcellent = percentage >= 90;
    const isGood = percentage >= 80;
    
    return (
      <div className="p-6">
        <div className="card p-8 max-w-md mx-auto text-center">
          <div className="text-6xl mb-4">{isExcellent ? '🎉' : isGood ? '👏' : '📚'}</div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white chinese-text mb-4">
            {isExcellent ? '优秀！' : isGood ? '很好！' : '继续努力！'}
          </h3>
          
          <div className="space-y-4 mb-6">
            <div className="text-4xl font-bold text-primary-600">
              {practiceSession.score}
            </div>
            <div className="text-lg text-gray-600 dark:text-gray-400 chinese-text">
              总分: {practiceSession.totalQuestions * 100}
            </div>
            <div className="text-lg text-gray-600 dark:text-gray-400 chinese-text">
              正确率: {percentage}%
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-500 chinese-text">
              用时: {Math.round((Date.now() - practiceSession.startTime) / 1000 / 60)} 分钟
            </div>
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

  if (!practiceSession || !currentWord) {
    return (
      <div className="p-6 text-center">
        <div className="text-lg text-gray-600 dark:text-gray-400 chinese-text">
          加载中...
        </div>
      </div>
    );
  }

  const wordInfo = getCurrentWordInfo();
  const isCorrect = showResult ? isAnswerCorrect(currentWord, userInput) : null;
  const sim = showResult ? similarity(currentWord, userInput) : 0;
  const level = showResult ? getSimilarityLevel(sim) : null;

  return (
    <div className="p-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white chinese-text mb-4">
            {t('words.title')}
          </h2>
          <div className="flex items-center justify-center space-x-4 text-sm text-gray-600 dark:text-gray-400 chinese-text">
            <span>第 {practiceSession.currentIndex + 1} 题 / 共 {practiceSession.totalQuestions} 题</span>
            <span>•</span>
            <span>当前得分: {practiceSession.score}</span>
          </div>
        </div>

        {/* Practice Card */}
        <div className="card p-8">
          {/* Word Display */}
          <div className="text-center mb-8">
            <div className="text-6xl font-bold text-primary-600 mb-4">
              {currentWord}
            </div>
            {wordInfo && (
              <div className="text-lg text-gray-600 dark:text-gray-400 chinese-text mb-4">
                {wordInfo.zh}
              </div>
            )}
            <button
              onClick={handlePlayWord}
              disabled={isPlaying}
              className="btn-primary"
            >
              {isPlaying ? t('common.loading') : t('common.play_audio')}
            </button>
          </div>

          {/* Input Section */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 chinese-text mb-2">
                {t('words.enter_word')}
              </label>
              <input
                type="text"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && !showResult && handleSubmitAnswer()}
                disabled={showResult}
                className="input text-center text-lg"
                placeholder="请输入你听到的单词"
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
                      {currentWord}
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
                  onClick={handleNextWord}
                  className="btn-primary w-full"
                >
                  {practiceSession.currentIndex < practiceSession.words.length - 1 ? t('common.next') : '完成练习'}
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
            <li>• 仔细听单词发音，注意重音和语调</li>
            <li>• 输入时忽略大小写和空格</li>
            <li>• 相似度达到85%以上算正确</li>
            <li>• 按回车键快速提交答案</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
