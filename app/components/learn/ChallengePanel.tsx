'use client';

import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { getSelectedUnit, addCoins, addStudyTime } from '../../utils/storage';
import { units } from '../../data/units';

interface ChallengePanelProps {
  onNavigate: (tab: string) => void;
}

interface ChallengeQuestion {
  id: string;
  type: 'word' | 'phrase' | 'dialogue';
  question: string;
  options: string[];
  correctAnswer: string;
  unitId: number;
}

export default function ChallengePanel({ onNavigate }: ChallengePanelProps) {
  const { t } = useLanguage();
  const [currentUnit, setCurrentUnit] = useState(getSelectedUnit());
  const [challengeStarted, setChallengeStarted] = useState(false);
  const [questions, setQuestions] = useState<ChallengeQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [challengeCompleted, setChallengeCompleted] = useState(false);
  const [startTime, setStartTime] = useState<number | null>(null);

  const unit = units.find(u => u.id === currentUnit);
  const hasContent = unit && (unit.words?.length > 0 || unit.phrases?.length > 0 || unit.dialogues?.length > 0);

  const generateChallengeQuestions = () => {
    const questions: ChallengeQuestion[] = [];
    
    if (!unit) return questions;

    // Generate word questions
    if (unit.words && unit.words.length > 0) {
      const wordQuestions = unit.words.slice(0, 5).map((word, index) => ({
        id: `word-${index}`,
        type: 'word' as const,
        question: `"${word.zh}" 的英文是什么？`,
        options: [
          word.en,
          ...unit.words
            .filter(w => w.en !== word.en)
            .sort(() => Math.random() - 0.5)
            .slice(0, 3)
            .map(w => w.en)
        ].sort(() => Math.random() - 0.5),
        correctAnswer: word.en,
        unitId: unit.id,
      }));
      questions.push(...wordQuestions);
    }

    // Generate phrase questions
    if (unit.phrases && unit.phrases.length > 0) {
      const phraseQuestions = unit.phrases.slice(0, 3).map((phrase, index) => ({
        id: `phrase-${index}`,
        type: 'phrase' as const,
        question: `"${phrase.zh}" 的英文是什么？`,
        options: [
          phrase.en,
          ...unit.phrases
            .filter(p => p.en !== phrase.en)
            .sort(() => Math.random() - 0.5)
            .slice(0, 3)
            .map(p => p.en)
        ].sort(() => Math.random() - 0.5),
        correctAnswer: phrase.en,
        unitId: unit.id,
      }));
      questions.push(...phraseQuestions);
    }

    // Generate dialogue questions
    if (unit.dialogues && unit.dialogues.length > 0) {
      const dialogueQuestions = unit.dialogues.slice(0, 2).map((dialogue, index) => ({
        id: `dialogue-${index}`,
        type: 'dialogue' as const,
        question: `在"${dialogue.title}"中，${dialogue.lines[0]?.zh} 的英文是什么？`,
        options: [
          dialogue.lines[0]?.text || '',
          ...dialogue.lines
            .slice(1)
            .sort(() => Math.random() - 0.5)
            .slice(0, 3)
            .map(line => line.text)
        ].sort(() => Math.random() - 0.5),
        correctAnswer: dialogue.lines[0]?.text || '',
        unitId: unit.id,
      }));
      questions.push(...dialogueQuestions);
    }

    return questions.slice(0, 10); // Limit to 10 questions
  };

  const handleStartChallenge = () => {
    const generatedQuestions = generateChallengeQuestions();
    setQuestions(generatedQuestions);
    setChallengeStarted(true);
    setCurrentQuestionIndex(0);
    setScore(0);
    setChallengeCompleted(false);
    setStartTime(Date.now());
  };

  const handleAnswerSelect = (answer: string) => {
    if (showResult) return;
    setSelectedAnswer(answer);
  };

  const handleSubmitAnswer = () => {
    if (!selectedAnswer) return;
    
    const question = questions[currentQuestionIndex];
    const isCorrect = selectedAnswer === question.correctAnswer;
    
    if (isCorrect) {
      setScore(score + 1);
    }
    
    setShowResult(true);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      // Challenge completed
      if (startTime) {
        const duration = Math.round((Date.now() - startTime) / 1000 / 60); // minutes
        addStudyTime(duration);
      }
      
      const percentage = Math.round((score / questions.length) * 100);
      const coinsEarned = Math.round(percentage / 10);
      addCoins(coinsEarned);
      
      setChallengeCompleted(true);
    }
  };

  const handleRestartChallenge = () => {
    setChallengeStarted(false);
    setQuestions([]);
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setChallengeCompleted(false);
  };

  if (!hasContent) {
    return (
      <div className="p-6 text-center">
        <div className="card p-8 max-w-md mx-auto">
          <div className="text-6xl mb-4">🏆</div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white chinese-text mb-4">
            当前单元无挑战内容
          </h3>
          <p className="text-gray-600 dark:text-gray-400 chinese-text mb-6">
            请选择其他单元进行挑战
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

  if (challengeCompleted) {
    const percentage = Math.round((score / questions.length) * 100);
    const isPassed = percentage >= 80;
    const coinsEarned = Math.round(percentage / 10);
    
    return (
      <div className="p-6">
        <div className="card p-8 max-w-md mx-auto text-center">
          <div className="text-6xl mb-4">{isPassed ? '🎉' : '📚'}</div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white chinese-text mb-4">
            {isPassed ? '恭喜过关！' : '继续努力！'}
          </h3>
          
          <div className="space-y-4 mb-6">
            <div className="text-4xl font-bold text-primary-600">
              {score} / {questions.length}
            </div>
            <div className="text-lg text-gray-600 dark:text-gray-400 chinese-text">
              正确率: {percentage}%
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-500 chinese-text">
              获得金币: {coinsEarned} 🪙
            </div>
            {isPassed && (
              <div className="text-sm text-green-600 chinese-text">
                ✅ 达到80%过关标准
              </div>
            )}
          </div>
          
          <div className="space-y-3">
            <button
              onClick={handleRestartChallenge}
              className="btn-primary w-full"
            >
              重新挑战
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

  if (!challengeStarted) {
    return (
      <div className="p-6">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white chinese-text mb-4">
              {t('challenge.title')}
            </h2>
            <p className="text-gray-600 dark:text-gray-400 chinese-text">
              Unit {currentUnit} 综合测试
            </p>
          </div>

          {/* Challenge Info */}
          <div className="card p-8 text-center">
            <div className="text-6xl mb-4">🏆</div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white chinese-text mb-4">
              {unit?.title} 挑战
            </h3>
            
            <div className="space-y-4 mb-8">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                  <div className="font-semibold text-blue-800 dark:text-blue-300 chinese-text mb-1">
                    题目数量
                  </div>
                  <div className="text-2xl font-bold text-blue-600">
                    {generateChallengeQuestions().length}
                  </div>
                </div>
                <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                  <div className="font-semibold text-green-800 dark:text-green-300 chinese-text mb-1">
                    过关标准
                  </div>
                  <div className="text-2xl font-bold text-green-600">
                    80%
                  </div>
                </div>
                <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg">
                  <div className="font-semibold text-yellow-800 dark:text-yellow-300 chinese-text mb-1">
                    奖励金币
                  </div>
                  <div className="text-2xl font-bold text-yellow-600">
                    按分给
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={handleStartChallenge}
              className="btn-primary text-lg px-8 py-4"
            >
              🚀 开始挑战
            </button>
          </div>

          {/* Challenge Rules */}
          <div className="mt-6 card p-4">
            <h4 className="font-semibold text-gray-900 dark:text-white chinese-text mb-2">
              挑战规则
            </h4>
            <ul className="text-sm text-gray-600 dark:text-gray-400 chinese-text space-y-1">
              <li>• 包含单词、短语、对话等多种题型</li>
              <li>• 每题4个选项，选择正确答案</li>
              <li>• 达到80%正确率即可过关</li>
              <li>• 根据最终得分获得相应金币奖励</li>
              <li>• 挑战过程中可以随时重新开始</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];
  const isCorrect = showResult ? selectedAnswer === currentQuestion.correctAnswer : null;

  return (
    <div className="p-6">
      <div className="max-w-2xl mx-auto">
        {/* Progress Header */}
        <div className="text-center mb-8">
          <div className="text-sm text-gray-600 dark:text-gray-400 chinese-text mb-2">
            第 {currentQuestionIndex + 1} 题 / 共 {questions.length} 题
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-4">
            <div 
              className="bg-primary-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
            ></div>
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-500 chinese-text">
            当前得分: {score} / {questions.length}
          </div>
        </div>

        {/* Question Card */}
        <div className="card p-8">
          <div className="text-center mb-8">
            <div className="text-sm text-gray-600 dark:text-gray-400 chinese-text mb-2">
              {currentQuestion.type === 'word' ? '单词题' :
               currentQuestion.type === 'phrase' ? '短语题' : '对话题'}
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white chinese-text">
              {currentQuestion.question}
            </h3>
          </div>

          {/* Options */}
          <div className="space-y-3 mb-6">
            {currentQuestion.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSelect(option)}
                disabled={showResult}
                className={`w-full p-4 rounded-lg border-2 transition-all duration-200 text-left ${
                  selectedAnswer === option
                    ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                    : showResult && option === currentQuestion.correctAnswer
                    ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                    : showResult && selectedAnswer === option && option !== currentQuestion.correctAnswer
                    ? 'border-red-500 bg-red-50 dark:bg-red-900/20'
                    : 'border-gray-200 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-600'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-lg font-mono text-gray-900 dark:text-white">
                    {option}
                  </span>
                  {showResult && option === currentQuestion.correctAnswer && (
                    <span className="text-green-600 text-xl">✓</span>
                  )}
                  {showResult && selectedAnswer === option && option !== currentQuestion.correctAnswer && (
                    <span className="text-red-600 text-xl">✗</span>
                  )}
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
              提交答案
            </button>
          )}

          {/* Result */}
          {showResult && (
            <div className="text-center">
              <div className={`text-2xl font-bold mb-4 ${
                isCorrect ? 'text-green-600' : 'text-red-600'
              }`}>
                {isCorrect ? '✅ 正确！' : '❌ 错误'}
              </div>
              <div className="text-gray-600 dark:text-gray-400 chinese-text mb-4">
                {isCorrect ? '很好！继续加油！' : '没关系，继续努力！'}
              </div>
              <button
                onClick={handleNextQuestion}
                className="btn-primary w-full"
              >
                {currentQuestionIndex < questions.length - 1 ? '下一题' : '完成挑战'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}