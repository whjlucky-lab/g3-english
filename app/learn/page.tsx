"use client";

import { useState, useEffect } from "react";
import { LanguageProvider } from "../contexts/LanguageContext";
import DictationPractice from "../components/DictationPractice";
import LettersPanel from "../components/learn/LettersPanel";
import OverviewPanel from "../components/learn/OverviewPanel";
import PhrasesPanel from "../components/learn/PhrasesPanel";
import DialoguesPanel from "../components/learn/DialoguesPanel";
import MistakesPanel from "../components/learn/MistakesPanel";
import DailyReviewPanel from "../components/learn/DailyReviewPanel";
import ChallengePanel from "../components/learn/ChallengePanel";
import ParentDashboard from "../components/learn/ParentDashboard";
import FamilyWordsPanel from "../components/learn/FamilyWordsPanel";
import { units, getUnitById } from "../data/units";

const tabs = [
  "总览",
  "字母",
  "单词",
  "短语",
  "对话",
  "错题集",
  "每日复习",
  "闯关",
  "家长看板",
  "家庭词包"
];

export default function LearnPage() {
  const [activeTab, setActiveTab] = useState(0);
  const [language, setLanguage] = useState<"zh" | "en">("zh");
  const [isPracticing, setIsPracticing] = useState(false);
  const [currentUnitId, setCurrentUnitId] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("g3-selected-unit");
      return saved ? parseInt(saved, 10) : 1;
    }
    return 1;
  });

  const currentUnit = getUnitById(currentUnitId);

  useEffect(() => {
    localStorage.setItem("g3-selected-unit", currentUnitId.toString());
  }, [currentUnitId]);

  const toggleLanguage = () => {
    setLanguage(language === "zh" ? "en" : "zh");
  };

  const handleStartPractice = () => {
    setIsPracticing(true);
  };

  const handlePracticeComplete = (score: number) => {
    console.log(`Practice completed with score: ${score}`);
    setIsPracticing(false);
  };

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-gray-100">
        {/* 微信风格顶部导航栏 */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
          <div className="px-4 py-3">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-bold">G3</span>
                </div>
                <div>
                  <h1 className="text-lg font-semibold text-green-600">G3 English</h1>
                  <p className="text-xs text-gray-500">当前单元: {currentUnit?.title || `Unit ${currentUnitId}`}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={toggleLanguage}
                  className="px-3 py-1 bg-gray-100 rounded-full text-xs font-medium hover:bg-gray-200 transition"
                >
                  {language === "zh" ? "EN" : "中"}
                </button>
                <button className="px-3 py-1 bg-gray-100 rounded-full text-xs font-medium hover:bg-gray-200 transition">
                  Student
                </button>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                <span className="text-yellow-500">🪙</span>
                <span className="text-sm font-medium text-gray-700">金币</span>
                <span className="text-sm font-bold text-gray-800">0</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-orange-500">🔥</span>
                <span className="text-sm font-medium text-gray-700">连胜</span>
                <span className="text-sm font-bold text-gray-800">0</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-yellow-500">⭐</span>
                <span className="text-sm font-medium text-gray-700">星星</span>
                <span className="text-sm font-bold text-gray-800">0</span>
              </div>
            </div>
          </div>
        </header>

        {/* 微信风格Tab导航 */}
        <div className="bg-white border-b border-gray-200">
          <div className="flex overflow-x-auto scrollbar-hide px-3 py-2 gap-1">
            {tabs.map((tab, index) => (
              <button
                key={index}
                onClick={() => setActiveTab(index)}
                className={`flex-shrink-0 px-3 py-2 text-sm font-medium rounded-full transition-colors ${
                  activeTab === index
                    ? "bg-gray-800 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* 微信风格内容区域 */}
        <main className="p-3 space-y-3">
          {activeTab === 0 ? (
            // 总览 Tab - 参考图片设计
            <div className="space-y-3">
              {/* 欢迎卡片 */}
              <div className="bg-green-50 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800">欢迎回来!</h3>
                    <p className="text-sm text-gray-600">你有0天的连胜。继续加油!</p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-green-600">0</div>
                    <div className="text-xs text-gray-500">连胜天数</div>
                  </div>
                </div>
              </div>

              {/* 单元进度卡片 */}
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">单元进度</h3>
                <div className="space-y-3">
                  {units.slice(0, 4).map((unit, index) => {
                    const progress = Math.min((index + 1) * 25, 100); // 模拟进度
                    return (
                      <div key={unit.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex-1">
                          <div className="font-medium text-gray-800 text-sm">{unit.title}</div>
                          <div className="text-xs text-gray-500">
                            {unit.words?.length || unit.letters?.length || 0}个单词
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-green-500 transition-all duration-300"
                              style={{ width: `${progress}%` }}
                            />
                          </div>
                          <span className="text-xs text-gray-500 w-8 text-right">{progress}%</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 快速入口卡片 */}
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">快速开始</h3>
                <div className="grid grid-cols-2 gap-3">
                  <button 
                    onClick={() => setActiveTab(2)}
                    className="flex items-center gap-3 p-3 bg-green-50 rounded-lg hover:bg-green-100 transition"
                  >
                    <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-lg">📝</span>
                    </div>
                    <div className="text-left">
                      <div className="font-medium text-gray-800">单词听写</div>
                      <div className="text-xs text-gray-500">练习拼写</div>
                    </div>
                  </button>
                  <button 
                    onClick={() => setActiveTab(6)}
                    className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition"
                  >
                    <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-lg">📚</span>
                    </div>
                    <div className="text-left">
                      <div className="font-medium text-gray-800">每日复习</div>
                      <div className="text-xs text-gray-500">巩固知识</div>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          ) : activeTab === 1 ? (
            // 字母 Tab
            currentUnit?.letters && currentUnit.letters.length > 0 ? (
              <LettersPanel unitId={currentUnit.id} letters={currentUnit.letters} />
            ) : (
              <div className="bg-white rounded-lg p-6 text-center shadow-sm">
                <div className="text-6xl mb-4">📚</div>
                <h2 className="text-xl font-semibold text-gray-800 mb-2">本单元无字母练习</h2>
                <p className="text-gray-600 mb-4 text-sm">字母练习仅在 Unit 0 提供</p>
                <button
                  onClick={() => setCurrentUnitId(0)}
                  className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition text-sm font-medium"
                >
                  🔤 切换到 Unit 0
                </button>
              </div>
            )
          ) : activeTab === 2 && isPracticing && currentUnit?.words ? (
            // 单词听写练习模式
            <DictationPractice
              words={currentUnit.words}
              onComplete={handlePracticeComplete}
            />
          ) : activeTab === 2 ? (
            // 单词 Tab - 微信风格
            <div className="space-y-3">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">单词听写</h3>
                <p className="text-gray-600 text-sm mb-4">通过听写练习来巩固单词拼写，提升英语听力和书写能力。</p>
                
                {/* 单元选择器 */}
                <div className="mb-4">
                  <div className="text-sm font-medium text-gray-700 mb-2">选择单元</div>
                  <div className="flex flex-wrap gap-2">
                    {units.filter(u => u.words).map((unit) => (
                      <button
                        key={unit.id}
                        onClick={() => setCurrentUnitId(unit.id)}
                        className={`px-3 py-1 rounded-full text-sm transition ${
                          currentUnitId === unit.id
                            ? "bg-green-500 text-white"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        }`}
                      >
                        {unit.title}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-green-50 rounded-lg p-4 mb-4">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-gray-800">📚 {currentUnit?.title || "单词听写"}</h4>
                    <span className="text-sm text-gray-500">共 {currentUnit?.words?.length || 0} 个单词</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-xs text-gray-600 mb-3">
                    <div>✓ 每次练习 10 个</div>
                    <div>✓ 智能容错判分</div>
                    <div>✓ 自动记录错题</div>
                  </div>
                  <button
                    onClick={handleStartPractice}
                    disabled={!currentUnit?.words || currentUnit.words.length === 0}
                    className="w-full py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition disabled:bg-gray-300 disabled:cursor-not-allowed text-sm font-medium"
                  >
                    🎯 开始练习
                  </button>
                </div>

                <div className="text-xs text-gray-500">
                  <p className="mb-1">💡 练习说明：</p>
                  <ul className="space-y-1">
                    <li>• 点击喇叭图标播放单词发音</li>
                    <li>• 输入你听到的单词拼写</li>
                    <li>• 系统会自动判分（允许小幅误差）</li>
                    <li>• 错误的单词会自动保存到错题集</li>
                  </ul>
                </div>
              </div>
            </div>
          ) : activeTab === 3 ? (
            // 短语 Tab
            currentUnit?.phrases && currentUnit.phrases.length > 0 ? (
              <PhrasesPanel unitId={currentUnit.id} phrases={currentUnit.phrases} />
            ) : (
              <div className="bg-white rounded-lg p-6 text-center shadow-sm">
                <div className="text-6xl mb-4">💬</div>
                <h2 className="text-xl font-semibold text-gray-800 mb-2">本单元暂无短语内容</h2>
                <p className="text-gray-600 text-sm">请切换到 Unit 1-7 学习短语</p>
              </div>
            )
          ) : activeTab === 4 ? (
            // 对话 Tab
            currentUnit?.dialogues && currentUnit.dialogues.length > 0 ? (
              <DialoguesPanel unitId={currentUnit.id} dialogues={currentUnit.dialogues} />
            ) : (
              <div className="bg-white rounded-lg p-6 text-center shadow-sm">
                <div className="text-6xl mb-4">🗣️</div>
                <h2 className="text-xl font-semibold text-gray-800 mb-2">本单元暂无对话内容</h2>
                <p className="text-gray-600 text-sm">请切换到 Unit 1-7 学习对话</p>
              </div>
            )
          ) : activeTab === 5 ? (
            // 错题集 Tab
            <MistakesPanel />
          ) : activeTab === 6 ? (
            // 每日复习 Tab
            <DailyReviewPanel />
          ) : activeTab === 7 ? (
            // 闯关 Tab
            <ChallengePanel />
          ) : activeTab === 8 ? (
            // 家长看板 Tab
            <ParentDashboard />
          ) : activeTab === 9 ? (
            // 家庭词包 Tab
            <FamilyWordsPanel />
          ) : (
            // 默认内容展示
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">{tabs[activeTab]}</h2>
              <div className="text-gray-600">
                <p className="mb-2">这是「{tabs[activeTab]}」的内容区域。</p>
                <p className="text-sm text-gray-500">在这里添加具体的学习内容、练习和互动元素。</p>
              </div>
            </div>
          )}
        </main>
      </div>
    </LanguageProvider>
  );
}
