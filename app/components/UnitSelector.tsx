'use client';

import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { getSelectedUnit, setSelectedUnit } from '../utils/storage';
import { units, unitsMeta } from '../data/units';

interface UnitSelectorProps {
  onUnitChange?: (unitId: number) => void;
}

export default function UnitSelector({ onUnitChange }: UnitSelectorProps) {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [selectedUnitId, setSelectedUnitId] = useState(getSelectedUnit);

  const handleUnitSelect = (unitId: number) => {
    setSelectedUnitId(unitId);
    setSelectedUnit(unitId);
    setIsOpen(false);
    onUnitChange?.(unitId);
  };

  const currentUnit = units.find(u => u.id === selectedUnitId);
  const currentUnitMeta = unitsMeta.find(u => u.id === selectedUnitId);

  return (
    <>
      {/* Header with current unit */}
      <div className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <h1 className="text-xl font-bold text-gray-900 dark:text-white chinese-text">
                G3 English
              </h1>
              <div className="h-6 w-px bg-gray-300 dark:bg-gray-600"></div>
              <button
                onClick={() => setIsOpen(true)}
                className="flex items-center space-x-2 text-primary-600 hover:text-primary-700 transition-colors"
              >
                <span className="text-sm font-medium chinese-text">
                  {t('unit.current')}:
                </span>
                <span className="font-semibold chinese-text">
                  {currentUnit?.title || 'Unit 1'}
                </span>
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
            </div>
            
            {/* Language switcher */}
            <div className="flex items-center space-x-2">
              <button
                onClick={() => {
                  // This will be handled by the language context
                  const event = new CustomEvent('toggle-language');
                  window.dispatchEvent(event);
                }}
                className="px-3 py-1 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                中/EN
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Unit selection modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex min-h-screen items-center justify-center p-4">
            {/* Backdrop */}
            <div
              className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
              onClick={() => setIsOpen(false)}
            ></div>

            {/* Modal */}
            <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-xl max-w-2xl w-full max-h-[80vh] overflow-hidden">
              {/* Header */}
              <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white chinese-text">
                    {t('unit.select')}
                  </h2>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Unit grid */}
              <div className="p-6 overflow-y-auto max-h-[60vh]">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {unitsMeta.map((unit) => (
                    <button
                      key={unit.id}
                      onClick={() => handleUnitSelect(unit.id)}
                      className={`p-4 rounded-xl border-2 transition-all duration-200 text-left ${
                        unit.id === selectedUnitId
                          ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                          : 'border-gray-200 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-600 hover:bg-gray-50 dark:hover:bg-gray-700'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-gray-900 dark:text-white chinese-text">
                          {unit.title}
                        </h3>
                        {unit.id === selectedUnitId && (
                          <div className="w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center">
                            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          </div>
                        )}
                      </div>
                      
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                          <span className="chinese-text">
                            {unit.type === 'letters' ? '字母' : '单词'}:
                          </span>
                          <span className="font-medium">{unit.count}</span>
                        </div>
                        
                        <div className="flex flex-wrap gap-1">
                          {unit.hasWords && (
                            <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 text-xs rounded-full">
                              单词
                            </span>
                          )}
                          {unit.hasPhrases && (
                            <span className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 text-xs rounded-full">
                              短语
                            </span>
                          )}
                          {unit.hasDialogues && (
                            <span className="px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300 text-xs rounded-full">
                              对话
                            </span>
                          )}
                          {unit.hasPhonics && (
                            <span className="px-2 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-300 text-xs rounded-full">
                              拼读
                            </span>
                          )}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Footer */}
              <div className="px-6 py-4 bg-gray-50 dark:bg-gray-700/50 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    <span className="chinese-text">当前选择: </span>
                    <span className="font-medium">{currentUnit?.title}</span>
                  </div>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="btn-primary"
                  >
                    {t('common.confirm')}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
