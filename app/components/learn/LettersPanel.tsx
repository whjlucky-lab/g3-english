'use client';

import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { speakLetter, getTTSService } from '../../utils/tts';
import { addMistake } from '../../utils/storage';
import { getSelectedUnit } from '../../utils/storage';
import { units, letterCompanions } from '../../data/units';

interface LettersPanelProps {
  onNavigate: (tab: string) => void;
}

interface QuizQuestion {
  letter: string;
  options: string[];
  correctAnswer: string;
}

export default function LettersPanel({ onNavigate }: LettersPanelProps) {
  const { t } = useLanguage();
  const [currentUnit, setCurrentUnit] = useState(getSelectedUnit());
  const [isPlaying, setIsPlaying] = useState(false);
  const [quizMode, setQuizMode] = useState(false);
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const unit = units.find(u => u.id === currentUnit);
  const letters = unit?.letters || [];

  // Check if current unit has letters
  const hasLetters = currentUnit === 0;

  useEffect(() => {
    if (hasLetters && quizMode) {
      generateQuizQuestions();
    }
  }, [hasLetters, quizMode]);

  const generateQuizQuestions = () => {
    const questions: QuizQuestion[] = [];
    const allLetters = letters.slice();
    
    // Generate 10 random questions
    for (let i = 0; i < 10; i++) {
      const correctLetter = allLetters[Math.floor(Math.random() * allLetters.length)];
      const options = [correctLetter];
      
      // Add 3 wrong options
      while (options.length < 4) {
        const randomLetter = allLetters[Math.floor(Math.random() * allLetters.length)];
        if (!options.includes(randomLetter)) {
          options.push(randomLetter);
        }
      }
      
      // Shuffle options
      options.sort(() => Math.random() - 0.5);
      
      questions.push({
        letter: correctLetter,
        options,
        correctAnswer: correctLetter,
      });
    }
    
    setQuizQuestions(questions);
    setCurrentQuestion(0);
    setScore(0);
    setQuizCompleted(false);
  };

  const handlePlayLetter = async (letter: string) => {
    if (isPlaying) return;
    
    setIsPlaying(true);
    try {
      await speakLetter(letter);
    } catch (error) {
      console.error('TTS Error:', error);
    } finally {
      setIsPlaying(false);
    }
  };

  const handlePlayAllLetters = async () => {
    if (isPlaying) return;
    
    setIsPlaying(true);
    try {
      for (let i = 0; i < letters.length; i++) {
        await speakLetter(letters[i]);
        // Small delay between letters
        await new Promise(resolve => setTimeout(resolve, 800));
      }
    } catch (error) {
      console.error('TTS Error:', error);
    } finally {
      setIsPlaying(false);
    }
  };

  const handleAnswerSelect = (answer: string) => {
    if (showResult) return;
    setSelectedAnswer(answer);
  };

  const handleSubmitAnswer = () => {
    if (!selectedAnswer) return;
    
    const question = quizQuestions[currentQuestion];
    const isCorrect = selectedAnswer === question.correctAnswer;
    
    if (isCorrect) {
      setScore(score + 1);
    } else {
      // Add to mistakes
      addMistake({
        type: 'letter',
        letter: question.letter,
        answer: question.correctAnswer,
        userAnswer: selectedAnswer,
        unitId: currentUnit,
      });
    }
    
    setShowResult(true);
  };

  const handleNextQuestion = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setQuizCompleted(true);
    }
  };

  const handleRestartQuiz = () => {
    generateQuizQuestions();
    setSelectedAnswer(null);
    setShowResult(false);
  };

  const handleBackToLetters = () => {
    setQuizMode(false);
    setQuizCompleted(false);
  };

  if (!hasLetters) {
    return (
      <div className="p-6 text-center">
        <div className="card p-8 max-w-md mx-auto">
          <div className="text-6xl mb-4">🔤</div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white chinese-text mb-4">
            {t('unit.letters_only')}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 chinese-text mb-6">
            当前单元没有字母练习内容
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

  if (quizCompleted) {
    const percentage = Math.round((score / quizQuestions.length) * 100);
    const isPassed = percentage >= 80;
    
    return (
      <div className="p-6">
        <div className="card p-8 max-w-md mx-auto text-center">
          <div className="text-6xl mb-4">{isPassed ? '🎉' : '📚'}</div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white chinese-text mb-4">
            {isPassed ? '恭喜通过！' : '继续努力！'}
          </h3>
          <div className="text-4xl font-bold text-primary-600 mb-2">
            {score} / {quizQuestions.length}
          </div>
          <div className="text-lg text-gray-600 dark:text-gray-400 chinese-text mb-6">
            正确率: {percentage}%
          </div>
          <div className="space-y-3">
            <button
              onClick={handleRestartQuiz}
              className="btn-primary w-full"
            >
              重新测试
            </button>
            <button
              onClick={handleBackToLetters}
              className="btn-secondary w-full"
            >
              返回字母学习
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (quizMode) {
    const question = quizQuestions[currentQuestion];
    
    return (
      <div className="p-6">
        <div className="card p-6 max-w-2xl mx-auto">
          {/* Quiz Header */}
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white chinese-text">
              {t('letters.listening_quiz')}
            </h3>
            <div className="text-sm text-gray-600 dark:text-gray-400 chinese-text">
              第 {currentQuestion + 1} 题 / 共 {quizQuestions.length} 题
            </div>
          </div>

          {/* Question */}
          <div className="text-center mb-8">
            <div className="text-6xl font-bold text-primary-600 mb-4">
              {question.letter}
            </div>
            <button
              onClick={() => handlePlayLetter(question.letter)}
              disabled={isPlaying}
              className="btn-primary"
            >
              {isPlaying ? t('common.loading') : t('common.play_audio')}
            </button>
          </div>

          {/* Options */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSelect(option)}
                disabled={showResult}
                className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                  selectedAnswer === option
                    ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                    : showResult && option === question.correctAnswer
                    ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                    : showResult && selectedAnswer === option && option !== question.correctAnswer
                    ? 'border-red-500 bg-red-50 dark:bg-red-900/20'
                    : 'border-gray-200 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-600'
                }`}
              >
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {option}
                </div>
              </button>
            ))}
          </div>

          {/* Submit Button */}
          {!showResult && (
            <button
              onClick={handleSubmitAnswer}
              disabled={!selectedAnswer}
              className="btn-primary w-full"
            >
              {t('common.submit')}
            </button>
          )}

          {/* Result */}
          {showResult && (
            <div className="text-center">
              <div className={`text-2xl font-bold mb-4 ${
                selectedAnswer === question.correctAnswer ? 'text-green-600' : 'text-red-600'
              }`}>
                {selectedAnswer === question.correctAnswer ? '✅ 正确！' : '❌ 错误'}
              </div>
              <div className="text-gray-600 dark:text-gray-400 chinese-text mb-4">
                正确答案: {question.correctAnswer}
              </div>
              <button
                onClick={handleNextQuestion}
                className="btn-primary w-full"
              >
                {currentQuestion < quizQuestions.length - 1 ? t('common.next') : '完成测试'}
              </button>
            </div>
          )}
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
            {t('letters.title')}
          </h2>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={handlePlayAllLetters}
              disabled={isPlaying}
              className="btn-primary"
            >
              {isPlaying ? t('common.loading') : '顺序播放 A-Z'}
            </button>
            <button
              onClick={() => setQuizMode(true)}
              className="btn-secondary"
            >
              {t('letters.listening_quiz')} (10题)
            </button>
          </div>
        </div>

        {/* Letters Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-8">
          {letters.map((letter) => (
            <div key={letter} className="card p-4 text-center group">
              <button
                onClick={() => handlePlayLetter(letter)}
                disabled={isPlaying}
                className="w-full"
              >
                <div className="text-4xl font-bold text-primary-600 mb-2 group-hover:scale-110 transition-transform">
                  {letter}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400 chinese-text">
                  {letterCompanions[letter]?.zh || ''}
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                  {letterCompanions[letter]?.en || ''}
                </div>
              </button>
            </div>
          ))}
        </div>

        {/* Phonics Rules (if available) */}
        {unit?.phonics && unit.phonics.length > 0 && (
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white chinese-text mb-4">
              自然拼读规则
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {unit.phonics.map((rule) => (
                <div key={rule.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary-600 mb-2">
                      {rule.pattern}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                      发音: {rule.sound}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-500">
                      例词: {rule.examples.join(', ')}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}