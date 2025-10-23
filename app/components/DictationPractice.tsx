"use client";

import { useState, useEffect } from "react";
import { isAnswerCorrect } from "../utils/levenshtein";
import { Word, Mistake } from "../types";

interface DictationPracticeProps {
  words: Word[];
  onComplete?: (score: number) => void;
}

export default function DictationPractice({ words, onComplete }: DictationPracticeProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userInput, setUserInput] = useState("");
  const [score, setScore] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [feedback, setFeedback] = useState<"correct" | "incorrect" | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);

  const practiceWords = words.slice(0, 10);
  const currentWord = practiceWords[currentIndex];

  // TTS 播放单词
  const speakWord = (word: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel(); // 停止之前的播放
      const utterance = new SpeechSynthesisUtterance(word);
      utterance.lang = 'en-US';
      utterance.rate = 0.8; // 稍慢一点
      window.speechSynthesis.speak(utterance);
    }
  };

  // 自动播放当前单词
  useEffect(() => {
    if (currentWord && !isComplete) {
      speakWord(currentWord.en);
    }
  }, [currentIndex, isComplete]);

  // 保存错词到 localStorage
  const saveMistake = (word: string, userAnswer: string) => {
    try {
      const mistakes = JSON.parse(localStorage.getItem('g3-mistakes') || '[]') as Mistake[];
      mistakes.push({
        word,
        userAnswer,
        timestamp: new Date().toISOString(),
      });
      localStorage.setItem('g3-mistakes', JSON.stringify(mistakes));
    } catch (error) {
      console.error('Failed to save mistake:', error);
    }
  };

  // 提交答案
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const correct = isAnswerCorrect(currentWord.en, userInput);
    
    if (correct) {
      setScore(score + 1);
      setFeedback("correct");
    } else {
      setFeedback("incorrect");
      setShowAnswer(true);
      saveMistake(currentWord.en, userInput);
    }

    // 1秒后进入下一题或结束
    setTimeout(() => {
      if (currentIndex < practiceWords.length - 1) {
        setCurrentIndex(currentIndex + 1);
        setUserInput("");
        setFeedback(null);
        setShowAnswer(false);
      } else {
        setIsComplete(true);
        if (onComplete) {
          onComplete(score + (correct ? 1 : 0));
        }
      }
    }, 1500);
  };

  // 重新开始
  const handleRestart = () => {
    setCurrentIndex(0);
    setUserInput("");
    setScore(0);
    setIsComplete(false);
    setFeedback(null);
    setShowAnswer(false);
  };

  if (isComplete) {
    const finalScore = score;
    const percentage = Math.round((finalScore / practiceWords.length) * 100);
    
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
          <div className="mb-6">
            <div className="text-6xl mb-4">
              {percentage >= 80 ? "🎉" : percentage >= 60 ? "👍" : "💪"}
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">练习完成！</h2>
            <p className="text-gray-600">本次得分</p>
          </div>
          
          <div className="mb-8">
            <div className="text-5xl font-bold text-indigo-600 mb-2">
              {finalScore} / {practiceWords.length}
            </div>
            <div className="text-2xl text-gray-500">{percentage}%</div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={handleRestart}
              className="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition"
            >
              再练一次
            </button>
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-3 bg-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-300 transition"
            >
              返回列表
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8">
        {/* 进度条 */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-600">
              第 {currentIndex + 1} / {practiceWords.length} 题
            </span>
            <span className="text-sm font-medium text-indigo-600">
              得分: {score}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentIndex + 1) / practiceWords.length) * 100}%` }}
            />
          </div>
        </div>

        {/* 听写区域 */}
        <div className="mb-8">
          <div className="text-center mb-6">
            <button
              onClick={() => speakWord(currentWord.en)}
              className="inline-flex items-center justify-center w-20 h-20 bg-indigo-100 hover:bg-indigo-200 rounded-full transition mb-4"
              type="button"
            >
              <span className="text-4xl">🔊</span>
            </button>
            <p className="text-gray-600 text-sm">点击播放单词</p>
            {/* 显示中文释义提示 */}
            {currentWord.zh && (
              <p className="text-gray-500 text-sm mt-2">
                💡 提示: {currentWord.zh}
              </p>
            )}
          </div>

          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <input
                type="text"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                placeholder="请输入你听到的单词"
                className={`w-full px-4 py-3 text-lg border-2 rounded-lg focus:outline-none focus:ring-2 transition ${
                  feedback === "correct"
                    ? "border-green-500 bg-green-50"
                    : feedback === "incorrect"
                    ? "border-red-500 bg-red-50"
                    : "border-gray-300 focus:border-indigo-500 focus:ring-indigo-200"
                }`}
                autoFocus
                disabled={feedback !== null}
              />
            </div>

            {/* 反馈信息 */}
            {feedback && (
              <div
                className={`mb-4 p-4 rounded-lg ${
                  feedback === "correct"
                    ? "bg-green-100 text-green-800"
                    : "bg-red-100 text-red-800"
                }`}
              >
                {feedback === "correct" ? (
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">✅</span>
                    <span className="font-semibold">正确！</span>
                  </div>
                ) : (
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-2xl">❌</span>
                      <span className="font-semibold">不太对哦</span>
                    </div>
                    {showAnswer && (
                      <div className="text-sm">
                        <span className="text-gray-700">正确答案: </span>
                        <span className="font-bold">{currentWord.en}</span>
                        {currentWord.zh && (
                          <span className="text-gray-600"> ({currentWord.zh})</span>
                        )}
                        <br />
                        <span className="text-gray-700">你的答案: </span>
                        <span className="font-bold">{userInput}</span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            <button
              type="submit"
              disabled={!userInput.trim() || feedback !== null}
              className="w-full py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition"
            >
              提交答案
            </button>
          </form>
        </div>

        {/* 提示 */}
        <div className="text-center text-sm text-gray-500">
          <p>💡 提示: 不区分大小写，允许小幅拼写误差</p>
        </div>
      </div>
    </div>
  );
}

