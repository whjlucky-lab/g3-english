/**
 * 计算 Levenshtein 距离（编辑距离）
 */
export function levenshteinDistance(str1: string, str2: string): number {
  const m = str1.length;
  const n = str2.length;
  const dp: number[][] = Array(m + 1)
    .fill(null)
    .map(() => Array(n + 1).fill(0));

  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (str1[i - 1] === str2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
      } else {
        dp[i][j] = Math.min(
          dp[i - 1][j] + 1,     // 删除
          dp[i][j - 1] + 1,     // 插入
          dp[i - 1][j - 1] + 1  // 替换
        );
      }
    }
  }

  return dp[m][n];
}

/**
 * 标准化字符串（忽略大小写、空格、标点符号）
 */
export function normalizeString(str: string): string {
  return str
    .trim()
    .toLowerCase()
    .replace(/[^\w\s]/g, '') // 移除标点符号
    .replace(/\s+/g, '') // 移除所有空格
    .replace(/['"]/g, ''); // 移除引号
}

/**
 * 计算两个字符串的相似度（0-1之间）
 * 使用标准化后的字符串进行比较
 */
export function similarity(str1: string, str2: string): number {
  const normalized1 = normalizeString(str1);
  const normalized2 = normalizeString(str2);
  
  if (normalized1 === normalized2) return 1.0;
  
  const maxLen = Math.max(normalized1.length, normalized2.length);
  if (maxLen === 0) return 1.0;
  
  const distance = levenshteinDistance(normalized1, normalized2);
  return 1 - distance / maxLen;
}

/**
 * 判断用户输入是否正确
 * @param answer 正确答案
 * @param userInput 用户输入
 * @param threshold 相似度阈值，默认 0.85
 */
export function isAnswerCorrect(
  answer: string,
  userInput: string,
  threshold: number = 0.85
): boolean {
  return similarity(answer, userInput) >= threshold;
}

/**
 * 获取相似度等级描述
 */
export function getSimilarityLevel(similarity: number): {
  level: 'perfect' | 'excellent' | 'good' | 'fair' | 'poor';
  description: string;
  color: string;
} {
  if (similarity >= 1.0) {
    return {
      level: 'perfect',
      description: '完美！',
      color: 'text-green-600'
    };
  } else if (similarity >= 0.9) {
    return {
      level: 'excellent',
      description: '优秀！',
      color: 'text-green-500'
    };
  } else if (similarity >= 0.8) {
    return {
      level: 'good',
      description: '良好！',
      color: 'text-blue-500'
    };
  } else if (similarity >= 0.6) {
    return {
      level: 'fair',
      description: '一般，继续努力！',
      color: 'text-yellow-500'
    };
  } else {
    return {
      level: 'poor',
      description: '需要改进',
      color: 'text-red-500'
    };
  }
}

/**
 * 计算得分（基于相似度）
 */
export function calculateScore(similarity: number, maxScore: number = 100): number {
  return Math.round(similarity * maxScore);
}

/**
 * 检查拼写建议（简单的拼写检查）
 */
export function getSpellingSuggestions(
  word: string,
  correctWord: string,
  maxSuggestions: number = 3
): string[] {
  const suggestions: string[] = [];
  const normalizedWord = normalizeString(word);
  const normalizedCorrect = normalizeString(correctWord);
  
  // 如果完全匹配，返回空数组
  if (normalizedWord === normalizedCorrect) {
    return suggestions;
  }
  
  // 简单的拼写建议算法
  const wordLength = normalizedWord.length;
  const correctLength = normalizedCorrect.length;
  
  // 如果长度差异太大，不提供建议
  if (Math.abs(wordLength - correctLength) > 3) {
    return suggestions;
  }
  
  // 检查是否是部分匹配
  if (normalizedCorrect.includes(normalizedWord) || normalizedWord.includes(normalizedCorrect)) {
    suggestions.push(correctWord);
  }
  
  // 检查首字母是否正确
  if (normalizedWord[0] === normalizedCorrect[0]) {
    suggestions.push(`首字母正确: ${correctWord[0].toUpperCase()}`);
  }
  
  // 检查长度
  if (wordLength !== correctLength) {
    suggestions.push(`长度: ${correctLength} 个字母`);
  }
  
  return suggestions.slice(0, maxSuggestions);
}


