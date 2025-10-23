/**
 * G3 English 核心类型定义
 */

export type Word = { 
  en: string; 
  zh: string;
};

/**
 * 短语类型
 */
export type Phrase = {
  en: string;
  zh: string;
  context?: string; // 使用场景说明
};

/**
 * 对话类型
 */
export type Dialogue = {
  id: string;
  title: string;
  scene: string; // 场景描述
  lines: {
    speaker: string; // 说话人 (A/B)
    text: string;    // 英文对话
    zh: string;      // 中文翻译
  }[];
};

/**
 * 自然拼读规则
 */
export type PhonicsRule = {
  id: string;
  pattern: string;    // 拼读模式，如 "ai"
  sound: string;      // 发音，如 "/eɪ/"
  examples: string[]; // 示例单词
};

export type Unit = {
  id: number;
  title: string;
  letters?: string[];      // 仅 unit 0 有
  words?: Word[];          // 单词
  phrases?: Phrase[];      // 短语
  dialogues?: Dialogue[];  // 对话
  phonics?: PhonicsRule[]; // 自然拼读规则
};

/**
 * 错题记录
 */
export interface Mistake {
  type?: string;    // 'word' | 'letter' | 'phrase' | 'dialogue'
  word?: string;
  userAnswer?: string;
  timestamp?: string;
  letter?: string;
  answer?: string;
  ts?: number;
  unitId?: number;
}

