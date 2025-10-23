'use client';

import React, { useState } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { getSelectedUnit } from '../../utils/storage';
import { units } from '../../data/units';

interface DialoguesPanelProps {
  onNavigate: (tab: string) => void;
}

export default function DialoguesPanel({ onNavigate }: DialoguesPanelProps) {
  const { t } = useLanguage();
  const [currentUnit, setCurrentUnit] = useState(getSelectedUnit());
  const [selectedDialogue, setSelectedDialogue] = useState(0);
  const [currentLine, setCurrentLine] = useState(0);
  const [isRecording, setIsRecording] = useState(false);

  const unit = units.find(u => u.id === currentUnit);
  const dialogues = unit?.dialogues || [];

  const currentDialogue = dialogues[selectedDialogue];

  const handleStartRecording = () => {
    setIsRecording(true);
    // Placeholder for ASR integration
    setTimeout(() => {
      setIsRecording(false);
    }, 3000);
  };

  if (dialogues.length === 0) {
    return (
      <div className="p-6 text-center">
        <div className="card p-8 max-w-md mx-auto">
          <div className="text-6xl mb-4">🎭</div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white chinese-text mb-4">
            当前单元无对话练习
          </h3>
          <p className="text-gray-600 dark:text-gray-400 chinese-text mb-6">
            请选择其他单元进行对话学习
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
            {t('dialogues.title')}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 chinese-text">
            角色扮演对话练习
          </p>
        </div>

        {/* Dialogue Selection */}
        <div className="card p-6 mb-6">
          <h3 className="font-semibold text-gray-900 dark:text-white chinese-text mb-4">
            选择对话
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {dialogues.map((dialogue, index) => (
              <button
                key={dialogue.id}
                onClick={() => setSelectedDialogue(index)}
                className={`p-4 rounded-lg border-2 transition-all duration-200 text-left ${
                  selectedDialogue === index
                    ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                    : 'border-gray-200 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-600'
                }`}
              >
                <h4 className="font-semibold text-gray-900 dark:text-white chinese-text mb-2">
                  {dialogue.title}
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 chinese-text">
                  {dialogue.scene}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Dialogue Practice */}
        {currentDialogue && (
          <div className="card p-6">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white chinese-text mb-6">
              {currentDialogue.title}
            </h3>
            
            {/* Scene Description */}
            <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg mb-6">
              <p className="text-gray-700 dark:text-gray-300 chinese-text">
                {currentDialogue.scene}
              </p>
            </div>

            {/* Dialogue Lines */}
            <div className="space-y-4 mb-6">
              {currentDialogue.lines.map((line, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                    currentLine === index
                      ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                      : 'border-gray-200 dark:border-gray-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-primary-600 chinese-text">
                      {line.speaker}
                    </span>
                    <button
                      onClick={() => setCurrentLine(index)}
                      className="text-sm text-gray-500 hover:text-primary-600 transition-colors"
                    >
                      练习这句
                    </button>
                  </div>
                  <div className="text-lg text-gray-900 dark:text-white mb-2">
                    {line.text}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 chinese-text">
                    {line.zh}
                  </div>
                </div>
              ))}
            </div>

            {/* Recording Section */}
            <div className="text-center">
              <h4 className="font-semibold text-gray-900 dark:text-white chinese-text mb-4">
                录音练习
              </h4>
              <div className="space-y-4">
                <div className="text-lg text-gray-700 dark:text-gray-300">
                  {currentDialogue.lines[currentLine]?.text}
                </div>
                <button
                  onClick={handleStartRecording}
                  disabled={isRecording}
                  className={`btn-primary ${isRecording ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  {isRecording ? '录音中...' : '开始录音'}
                </button>
                <p className="text-sm text-gray-500 chinese-text">
                  {isRecording ? '请大声朗读上面的句子' : '点击按钮开始录音练习'}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Practice Tips */}
        <div className="mt-6 card p-4">
          <h4 className="font-semibold text-gray-900 dark:text-white chinese-text mb-2">
            练习提示
          </h4>
          <ul className="text-sm text-gray-600 dark:text-gray-400 chinese-text space-y-1">
            <li>• 注意角色的语气和情感表达</li>
            <li>• 模仿真实的对话场景</li>
            <li>• 录音功能需要浏览器麦克风权限</li>
            <li>• 建议在安静的环境中进行练习</li>
          </ul>
        </div>
      </div>
    </div>
  );
}