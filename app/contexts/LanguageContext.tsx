'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'zh' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Translation keys
const translations = {
  zh: {
    // Navigation
    'nav.overview': '总览',
    'nav.letters': '字母',
    'nav.words': '单词',
    'nav.phrases': '短语',
    'nav.dialogues': '对话',
    'nav.mistakes': '错题集',
    'nav.daily_review': '每日复习',
    'nav.challenge': '闯关',
    'nav.parent_dashboard': '家长看板',
    
    // Common
    'common.start_learning': '开始学习',
    'common.continue_learning': '继续学习',
    'common.practice': '练习',
    'common.test': '测试',
    'common.score': '分数',
    'common.correct': '正确',
    'common.wrong': '错误',
    'common.next': '下一题',
    'common.previous': '上一题',
    'common.finish': '完成',
    'common.retry': '重试',
    'common.play_audio': '播放音频',
    'common.stop_audio': '停止音频',
    'common.submit': '提交',
    'common.clear': '清空',
    'common.close': '关闭',
    'common.confirm': '确认',
    'common.cancel': '取消',
    'common.save': '保存',
    'common.edit': '编辑',
    'common.delete': '删除',
    'common.add': '添加',
    'common.search': '搜索',
    'common.filter': '筛选',
    'common.sort': '排序',
    'common.refresh': '刷新',
    'common.loading': '加载中...',
    'common.error': '出错了',
    'common.success': '成功',
    'common.warning': '警告',
    'common.info': '提示',
    
    // Units
    'unit.current': '当前单元',
    'unit.select': '选择单元',
    'unit.letters_only': '本单元无字母练习',
    'unit.switch_to_letters': '切换到字母单元',
    
    // Overview
    'overview.title': '学习总览',
    'overview.due_today': '今日到期',
    'overview.weekly_time': '本周学习时长',
    'overview.weekly_accuracy': '本周正确率',
    'overview.streak': '连胜',
    'overview.coins': '金币',
    'overview.continue_learning': '继续学习',
    
    // Letters
    'letters.title': '字母学习',
    'letters.point_reading': '点读',
    'letters.listening_quiz': '听辨小测',
    'letters.quiz_questions': '10题',
    'letters.multiple_choice': '4选1',
    'letters.pronunciation': '发音',
    'letters.letter': '字母',
    'letters.sound': '音标',
    'letters.example': '例词',
    
    // Words
    'words.title': '单词学习',
    'words.dictation': '听写练习',
    'words.listen_and_spell': '听音拼写',
    'words.enter_word': '请输入单词',
    'words.check_answer': '检查答案',
    'words.correct_answer': '正确答案',
    'words.your_answer': '你的答案',
    'words.similarity': '相似度',
    'words.pronunciation_guide': '发音指导',
    
    // Phrases
    'phrases.title': '短语学习',
    'phrases.follow_along': '跟读',
    'phrases.dictation': '听写',
    'phrases.fill_blank': '填空',
    'phrases.sentence_substitution': '换词练句',
    'phrases.context': '使用场景',
    
    // Dialogues
    'dialogues.title': '对话练习',
    'dialogues.role_play': '角色扮演',
    'dialogues.recording': '录音评分',
    'dialogues.scene': '场景',
    'dialogues.speaker': '说话人',
    'dialogues.line': '台词',
    'dialogues.translation': '翻译',
    
    // Mistakes
    'mistakes.title': '错题集',
    'mistakes.practice_mistakes_only': '只练错题',
    'mistakes.double_points': '双倍积分',
    'mistakes.time': '时间',
    'mistakes.type': '类型',
    'mistakes.unit': '单元',
    'mistakes.clear_all': '清空错题',
    'mistakes.no_mistakes': '暂无错题',
    
    // Daily Review
    'daily_review.title': '每日复习',
    'daily_review.srs_algorithm': 'SRS算法',
    'daily_review.box_0': '今天',
    'daily_review.box_1': '明天',
    'daily_review.box_2': '3天后',
    'daily_review.box_3': '7天后',
    'daily_review.box_4': '14天后',
    'daily_review.due_today': '今日到期',
    'daily_review.completed': '已完成',
    'daily_review.update_box': '更新盒子',
    
    // Challenge
    'challenge.title': '闯关挑战',
    'challenge.unit_test': '单元综合测试',
    'challenge.pass_threshold': '80%过关',
    'challenge.next_level': '下一关',
    'challenge.check_in': '签到',
    'challenge.badges': '徽章',
    'challenge.score_required': '需要达到80分',
    
    // Parent Dashboard
    'parent.title': '家长看板',
    'parent.weekly_report': '周报',
    'parent.time_trend': '时长走势',
    'parent.accuracy_trend': '正确率走势',
    'parent.weak_points': '薄弱项Top3',
    'parent.next_week_goal': '下周目标',
    'parent.printable_list': '可打印清单',
    'parent.family_words': '家庭词包',
    'parent.custom_words': '自定义词汇',
    'parent.custom_phrases': '自定义短语',
    
    // Scoring
    'scoring.excellent': '优秀',
    'scoring.good': '良好',
    'scoring.fair': '一般',
    'scoring.poor': '需要改进',
    'scoring.perfect': '完美',
    'scoring.almost_there': '差一点',
    'scoring.keep_trying': '继续努力',
    
    // Time
    'time.today': '今天',
    'time.yesterday': '昨天',
    'time.tomorrow': '明天',
    'time.this_week': '本周',
    'time.last_week': '上周',
    'time.this_month': '本月',
    'time.last_month': '上月',
    'time.minutes': '分钟',
    'time.hours': '小时',
    'time.days': '天',
  },
  en: {
    // Navigation
    'nav.overview': 'Overview',
    'nav.letters': 'Letters',
    'nav.words': 'Words',
    'nav.phrases': 'Phrases',
    'nav.dialogues': 'Dialogues',
    'nav.mistakes': 'Mistakes',
    'nav.daily_review': 'Daily Review',
    'nav.challenge': 'Challenge',
    'nav.parent_dashboard': 'Parent Dashboard',
    
    // Common
    'common.start_learning': 'Start Learning',
    'common.continue_learning': 'Continue Learning',
    'common.practice': 'Practice',
    'common.test': 'Test',
    'common.score': 'Score',
    'common.correct': 'Correct',
    'common.wrong': 'Wrong',
    'common.next': 'Next',
    'common.previous': 'Previous',
    'common.finish': 'Finish',
    'common.retry': 'Retry',
    'common.play_audio': 'Play Audio',
    'common.stop_audio': 'Stop Audio',
    'common.submit': 'Submit',
    'common.clear': 'Clear',
    'common.close': 'Close',
    'common.confirm': 'Confirm',
    'common.cancel': 'Cancel',
    'common.save': 'Save',
    'common.edit': 'Edit',
    'common.delete': 'Delete',
    'common.add': 'Add',
    'common.search': 'Search',
    'common.filter': 'Filter',
    'common.sort': 'Sort',
    'common.refresh': 'Refresh',
    'common.loading': 'Loading...',
    'common.error': 'Error',
    'common.success': 'Success',
    'common.warning': 'Warning',
    'common.info': 'Info',
    
    // Units
    'unit.current': 'Current Unit',
    'unit.select': 'Select Unit',
    'unit.letters_only': 'No letter practice in this unit',
    'unit.switch_to_letters': 'Switch to Letters Unit',
    
    // Overview
    'overview.title': 'Learning Overview',
    'overview.due_today': 'Due Today',
    'overview.weekly_time': 'Weekly Time',
    'overview.weekly_accuracy': 'Weekly Accuracy',
    'overview.streak': 'Streak',
    'overview.coins': 'Coins',
    'overview.continue_learning': 'Continue Learning',
    
    // Letters
    'letters.title': 'Letter Learning',
    'letters.point_reading': 'Point Reading',
    'letters.listening_quiz': 'Listening Quiz',
    'letters.quiz_questions': '10 Questions',
    'letters.multiple_choice': '4 Choices',
    'letters.pronunciation': 'Pronunciation',
    'letters.letter': 'Letter',
    'letters.sound': 'Sound',
    'letters.example': 'Example',
    
    // Words
    'words.title': 'Word Learning',
    'words.dictation': 'Dictation Practice',
    'words.listen_and_spell': 'Listen and Spell',
    'words.enter_word': 'Enter the word',
    'words.check_answer': 'Check Answer',
    'words.correct_answer': 'Correct Answer',
    'words.your_answer': 'Your Answer',
    'words.similarity': 'Similarity',
    'words.pronunciation_guide': 'Pronunciation Guide',
    
    // Phrases
    'phrases.title': 'Phrase Learning',
    'phrases.follow_along': 'Follow Along',
    'phrases.dictation': 'Dictation',
    'phrases.fill_blank': 'Fill in the Blank',
    'phrases.sentence_substitution': 'Sentence Substitution',
    'phrases.context': 'Context',
    
    // Dialogues
    'dialogues.title': 'Dialogue Practice',
    'dialogues.role_play': 'Role Play',
    'dialogues.recording': 'Recording Score',
    'dialogues.scene': 'Scene',
    'dialogues.speaker': 'Speaker',
    'dialogues.line': 'Line',
    'dialogues.translation': 'Translation',
    
    // Mistakes
    'mistakes.title': 'Mistakes',
    'mistakes.practice_mistakes_only': 'Practice Mistakes Only',
    'mistakes.double_points': 'Double Points',
    'mistakes.time': 'Time',
    'mistakes.type': 'Type',
    'mistakes.unit': 'Unit',
    'mistakes.clear_all': 'Clear All Mistakes',
    'mistakes.no_mistakes': 'No Mistakes Yet',
    
    // Daily Review
    'daily_review.title': 'Daily Review',
    'daily_review.srs_algorithm': 'SRS Algorithm',
    'daily_review.box_0': 'Today',
    'daily_review.box_1': 'Tomorrow',
    'daily_review.box_2': '3 Days',
    'daily_review.box_3': '7 Days',
    'daily_review.box_4': '14 Days',
    'daily_review.due_today': 'Due Today',
    'daily_review.completed': 'Completed',
    'daily_review.update_box': 'Update Box',
    
    // Challenge
    'challenge.title': 'Challenge',
    'challenge.unit_test': 'Unit Test',
    'challenge.pass_threshold': '80% to Pass',
    'challenge.next_level': 'Next Level',
    'challenge.check_in': 'Check In',
    'challenge.badges': 'Badges',
    'challenge.score_required': 'Need 80 points',
    
    // Parent Dashboard
    'parent.title': 'Parent Dashboard',
    'parent.weekly_report': 'Weekly Report',
    'parent.time_trend': 'Time Trend',
    'parent.accuracy_trend': 'Accuracy Trend',
    'parent.weak_points': 'Top 3 Weak Points',
    'parent.next_week_goal': 'Next Week Goal',
    'parent.printable_list': 'Printable List',
    'parent.family_words': 'Family Words',
    'parent.custom_words': 'Custom Words',
    'parent.custom_phrases': 'Custom Phrases',
    
    // Scoring
    'scoring.excellent': 'Excellent',
    'scoring.good': 'Good',
    'scoring.fair': 'Fair',
    'scoring.poor': 'Needs Improvement',
    'scoring.perfect': 'Perfect',
    'scoring.almost_there': 'Almost There',
    'scoring.keep_trying': 'Keep Trying',
    
    // Time
    'time.today': 'Today',
    'time.yesterday': 'Yesterday',
    'time.tomorrow': 'Tomorrow',
    'time.this_week': 'This Week',
    'time.last_week': 'Last Week',
    'time.this_month': 'This Month',
    'time.last_month': 'Last Month',
    'time.minutes': 'minutes',
    'time.hours': 'hours',
    'time.days': 'days',
  }
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('zh'); // Default to Chinese

  // Load language from localStorage on mount
  useEffect(() => {
    const savedLanguage = localStorage.getItem('g3-language') as Language;
    if (savedLanguage && (savedLanguage === 'zh' || savedLanguage === 'en')) {
      setLanguage(savedLanguage);
    }
  }, []);

  // Save language to localStorage when changed
  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('g3-language', lang);
  };

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations[typeof language]] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
