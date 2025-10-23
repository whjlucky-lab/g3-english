"use client";

import { useState, useEffect } from "react";
import { Word } from "../../types";

interface FamilyWord extends Word {
  id: string;
  category: string;
  addedBy: string;
  addedAt: number;
  difficulty: "easy" | "medium" | "hard";
}

export default function FamilyWordsPanel() {
  const [familyWords, setFamilyWords] = useState<FamilyWord[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newWord, setNewWord] = useState({ en: "", zh: "", category: "", addedBy: "" });
  const [filter, setFilter] = useState<"all" | "easy" | "medium" | "hard">("all");
  const [isPracticing, setIsPracticing] = useState(false);
  const [practiceWords, setPracticeWords] = useState<FamilyWord[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);

  // 加载家庭词包数据
  useEffect(() => {
    const loadFamilyWords = () => {
      try {
        const saved = localStorage.getItem("g3-family-words");
        if (saved) {
          setFamilyWords(JSON.parse(saved));
        }
      } catch (error) {
        console.error("Failed to load family words:", error);
      }
    };
    loadFamilyWords();
  }, []);

  // 保存家庭词包数据
  const saveFamilyWords = (words: FamilyWord[]) => {
    setFamilyWords(words);
    localStorage.setItem("g3-family-words", JSON.stringify(words));
  };

  // 添加新单词
  const addWord = () => {
    if (!newWord.en || !newWord.zh) {
      alert("请填写完整的英文和中文");
      return;
    }

    const word: FamilyWord = {
      id: `family_${Date.now()}`,
      en: newWord.en.trim(),
      zh: newWord.zh.trim(),
      category: newWord.category || "日常",
      addedBy: newWord.addedBy || "家长",
      addedAt: Date.now(),
      difficulty: "easy", // 默认简单
    };

    const updatedWords = [...familyWords, word];
    saveFamilyWords(updatedWords);
    setNewWord({ en: "", zh: "", category: "", addedBy: "" });
    setShowAddForm(false);
  };

  // 删除单词
  const removeWord = (id: string) => {
    if (confirm("确定要删除这个单词吗？")) {
      const updatedWords = familyWords.filter(w => w.id !== id);
      saveFamilyWords(updatedWords);
    }
  };

  // 更新难度
  const updateDifficulty = (id: string, difficulty: "easy" | "medium" | "hard") => {
    const updatedWords = familyWords.map(w => 
      w.id === id ? { ...w, difficulty } : w
    );
    saveFamilyWords(updatedWords);
  };

  // 过滤单词
  const filteredWords = familyWords.filter(word => {
    if (filter === "all") return true;
    return word.difficulty === filter;
  });

  // 开始练习
  const startPractice = () => {
    if (filteredWords.length === 0) return;
    setPracticeWords(filteredWords);
    setCurrentIndex(0);
    setScore(0);
    setIsPracticing(true);
  };

  // TTS 播放
  const speakWord = (text: string) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "en-US";
      utterance.rate = 0.8;
      window.speechSynthesis.speak(utterance);
    }
  };

  // 获取难度颜色
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "easy": return "bg-green-100 text-green-800";
      case "medium": return "bg-yellow-100 text-yellow-800";
      case "hard": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  // 获取难度名称
  const getDifficultyName = (difficulty: string) => {
    switch (difficulty) {
      case "easy": return "简单";
      case "medium": return "中等";
      case "hard": return "困难";
      default: return "未知";
    }
  };

  if (isPracticing && practiceWords.length > 0) {
    const currentWord = practiceWords[currentIndex];
    const progress = ((currentIndex + 1) / practiceWords.length) * 100;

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
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* 练习内容 */}
          <div className="text-center mb-8">
            <div className="mb-4">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(currentWord.difficulty)}`}>
                {getDifficultyName(currentWord.difficulty)}
              </span>
            </div>

            <div className="text-3xl font-bold text-gray-800 mb-6">
              {currentWord.en}
            </div>

            <button
              onClick={() => speakWord(currentWord.en)}
              className="inline-flex items-center justify-center w-16 h-16 bg-indigo-100 hover:bg-indigo-200 rounded-full transition mb-4"
            >
              <span className="text-3xl">🔊</span>
            </button>

            <div className="text-xl text-gray-700">
              {currentWord.zh}
            </div>
            <div className="text-sm text-gray-500 mt-2">
              分类: {currentWord.category} | 添加者: {currentWord.addedBy}
            </div>
          </div>

          {/* 操作按钮 */}
          <div className="flex gap-3">
            <button
              onClick={() => {
                if (currentIndex < practiceWords.length - 1) {
                  setCurrentIndex(currentIndex + 1);
                } else {
                  setIsPracticing(false);
                }
              }}
              className="flex-1 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition"
            >
              {currentIndex < practiceWords.length - 1 ? "下一题" : "完成练习"}
            </button>
            <button
              onClick={() => setIsPracticing(false)}
              className="px-6 py-3 bg-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-300 transition"
            >
              退出
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* 标题和添加按钮 */}
      <div className="bg-gradient-to-r from-pink-500 to-purple-600 rounded-2xl shadow-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-2">👨‍👩‍👧‍👦 家庭词包</h1>
            <p className="text-pink-100">
              家长可以添加日常生活中使用的英文单词，让孩子学习
            </p>
          </div>
          <button
            onClick={() => setShowAddForm(true)}
            className="px-6 py-3 bg-white text-pink-600 font-semibold rounded-lg hover:bg-pink-50 transition"
          >
            ➕ 添加单词
          </button>
        </div>
      </div>

      {/* 添加单词表单 */}
      {showAddForm && (
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">添加新单词</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                英文单词 *
              </label>
              <input
                type="text"
                value={newWord.en}
                onChange={(e) => setNewWord({ ...newWord, en: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="例如: apple"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                中文释义 *
              </label>
              <input
                type="text"
                value={newWord.zh}
                onChange={(e) => setNewWord({ ...newWord, zh: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="例如: 苹果"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                分类
              </label>
              <input
                type="text"
                value={newWord.category}
                onChange={(e) => setNewWord({ ...newWord, category: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="例如: 水果"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                添加者
              </label>
              <input
                type="text"
                value={newWord.addedBy}
                onChange={(e) => setNewWord({ ...newWord, addedBy: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="例如: 妈妈"
              />
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <button
              onClick={addWord}
              className="px-6 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition"
            >
              添加单词
            </button>
            <button
              onClick={() => setShowAddForm(false)}
              className="px-6 py-2 bg-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-300 transition"
            >
              取消
            </button>
          </div>
        </div>
      )}

      {/* 统计和筛选 */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="flex flex-wrap gap-2">
            {[
              { key: "all", label: "全部", count: familyWords.length },
              { key: "easy", label: "简单", count: familyWords.filter(w => w.difficulty === "easy").length },
              { key: "medium", label: "中等", count: familyWords.filter(w => w.difficulty === "medium").length },
              { key: "hard", label: "困难", count: familyWords.filter(w => w.difficulty === "hard").length },
            ].map(({ key, label, count }) => (
              <button
                key={key}
                onClick={() => setFilter(key as any)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                  filter === key
                    ? "bg-indigo-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {label} ({count})
              </button>
            ))}
          </div>

          {filteredWords.length > 0 && (
            <button
              onClick={startPractice}
              className="px-6 py-2 bg-pink-600 text-white font-semibold rounded-lg hover:bg-pink-700 transition"
            >
              🎯 开始练习
            </button>
          )}
        </div>
      </div>

      {/* 单词列表 */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-lg font-bold text-gray-800 mb-4">
          家庭词包 ({filteredWords.length})
        </h2>
        
        {filteredWords.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📚</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              {filter === "all" ? "暂无家庭单词" : `暂无${getDifficultyName(filter)}单词`}
            </h3>
            <p className="text-gray-600 mb-4">
              {filter === "all" 
                ? "点击上方「添加单词」按钮开始创建家庭词包" 
                : "尝试切换到其他难度查看"}
            </p>
            {filter === "all" && (
              <button
                onClick={() => setShowAddForm(true)}
                className="px-6 py-3 bg-pink-600 text-white font-semibold rounded-lg hover:bg-pink-700 transition"
              >
                ➕ 添加第一个单词
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredWords.map((word) => (
              <div
                key={word.id}
                className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="text-lg font-semibold text-gray-800 mb-1">
                      {word.en}
                    </div>
                    <div className="text-gray-600 mb-2">
                      {word.zh}
                    </div>
                    <div className="text-sm text-gray-500 mb-2">
                      {word.category} | {word.addedBy}
                    </div>
                  </div>
                  <button
                    onClick={() => speakWord(word.en)}
                    className="ml-2 p-2 text-gray-400 hover:text-indigo-500 transition"
                    title="播放发音"
                  >
                    🔊
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex gap-1">
                    {["easy", "medium", "hard"].map((diff) => (
                      <button
                        key={diff}
                        onClick={() => updateDifficulty(word.id, diff as any)}
                        className={`px-2 py-1 text-xs rounded transition ${
                          word.difficulty === diff
                            ? getDifficultyColor(diff)
                            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                        }`}
                      >
                        {getDifficultyName(diff)}
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={() => removeWord(word.id)}
                    className="p-1 text-gray-400 hover:text-red-500 transition"
                    title="删除单词"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 使用说明 */}
      <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-4 border-2 border-yellow-200">
        <h3 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
          <span>💡</span> 使用说明
        </h3>
        <ul className="text-sm text-gray-700 space-y-1">
          <li>• 家长可以根据日常生活场景添加相关英文单词</li>
          <li>• 可以设置单词难度，方便孩子循序渐进学习</li>
          <li>• 支持分类管理，如「水果」、「动物」、「颜色」等</li>
          <li>• 添加的单词会自动同步到错题集和复习系统</li>
          <li>• 建议添加孩子感兴趣的、生活中常见的单词</li>
        </ul>
      </div>
    </div>
  );
}

