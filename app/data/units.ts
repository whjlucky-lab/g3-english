import { Unit, Word, Phrase, Dialogue, PhonicsRule } from "../types";

/**
 * G3 English 课程单元数据
 * Unit 0: 字母学习 + 自然拼读
 * Unit 1-4: 基础单词 + 短语 + 对话
 * Unit 5-7: 日常生活场景
 */

// Unit 0：26 个英文字母 + 自然拼读入门
const unit0: Unit = {
  id: 0,
  title: "Unit 0 A–Z 字母",
  letters: [
    "A","B","C","D","E","F","G","H","I","J","K","L","M",
    "N","O","P","Q","R","S","T","U","V","W","X","Y","Z"
  ],
  phonics: [
    { id: "p1", pattern: "a", sound: "/æ/", examples: ["cat", "hat", "bag"] },
    { id: "p2", pattern: "e", sound: "/e/", examples: ["bed", "red", "pen"] },
    { id: "p3", pattern: "i", sound: "/ɪ/", examples: ["big", "sit", "pin"] },
    { id: "p4", pattern: "o", sound: "/ɒ/", examples: ["hot", "dog", "box"] },
    { id: "p5", pattern: "u", sound: "/ʌ/", examples: ["but", "cup", "run"] },
  ]
};

// 字母配套单词（A-Z各配一个）
export const letterCompanions: Record<string, Word> = {
  "A": { en: "apple", zh: "苹果" },
  "B": { en: "ball", zh: "球" },
  "C": { en: "cat", zh: "猫" },
  "D": { en: "dog", zh: "狗" },
  "E": { en: "egg", zh: "鸡蛋" },
  "F": { en: "fish", zh: "鱼" },
  "G": { en: "girl", zh: "女孩" },
  "H": { en: "hat", zh: "帽子" },
  "I": { en: "ice", zh: "冰" },
  "J": { en: "juice", zh: "果汁" },
  "K": { en: "king", zh: "国王" },
  "L": { en: "lion", zh: "狮子" },
  "M": { en: "milk", zh: "牛奶" },
  "N": { en: "nose", zh: "鼻子" },
  "O": { en: "orange", zh: "橙子" },
  "P": { en: "pen", zh: "笔" },
  "Q": { en: "queen", zh: "女王" },
  "R": { en: "red", zh: "红色" },
  "S": { en: "sun", zh: "太阳" },
  "T": { en: "tea", zh: "茶" },
  "U": { en: "umbrella", zh: "雨伞" },
  "V": { en: "violin", zh: "小提琴" },
  "W": { en: "water", zh: "水" },
  "X": { en: "box", zh: "盒子" },
  "Y": { en: "yellow", zh: "黄色" },
  "Z": { en: "zoo", zh: "动物园" },
};

const unit1: Unit = {
  id: 1,
  title: "Unit 1 问候和课堂",
  words: [
    { en: "hello", zh: "哈啰，你好" },
    { en: "hi", zh: "喂，嗨" },
    { en: "I", zh: "我" },
    { en: "am", zh: "是" },
    { en: "cat", zh: "猫" },
    { en: "Miss", zh: "小姐，女士" },
    { en: "class", zh: "同学们" },
    { en: "goodbye", zh: "再见，再会" },
    { en: "bye", zh: "再见，再会" },
  ],
  phrases: [
    { en: "Good morning.", zh: "早上好。", context: "早晨见面打招呼" },
    { en: "Good afternoon.", zh: "下午好。", context: "下午见面打招呼" },
    { en: "Good evening.", zh: "晚上好。", context: "傍晚见面打招呼" },
    { en: "How are you?", zh: "你好吗？", context: "问候对方" },
    { en: "I'm fine.", zh: "我很好。", context: "回应问候" },
  ],
  dialogues: [
    {
      id: "d1-1",
      title: "课堂问候",
      scene: "老师和同学们在教室里",
      lines: [
        { speaker: "Teacher", text: "Good morning, class!", zh: "早上好，同学们！" },
        { speaker: "Students", text: "Good morning, Miss Wang!", zh: "早上好，王老师！" },
        { speaker: "Teacher", text: "How are you today?", zh: "你们今天好吗？" },
        { speaker: "Students", text: "We're fine, thank you!", zh: "我们很好，谢谢！" },
      ]
    }
  ]
};

const unit2: Unit = {
  id: 2,
  title: "Unit 2 名字",
  words: [
    { en: "what", zh: "什么" },
    { en: "is", zh: "是" },
    { en: "your", zh: "你的，你们的" },
    { en: "name", zh: "名字" },
    { en: "my", zh: "我的" },
    { en: "too", zh: "也" },
    { en: "boy", zh: "男孩" },
    { en: "girl", zh: "女孩" },
  ],
  phrases: [
    { en: "What's your name?", zh: "你叫什么名字？", context: "询问名字" },
    { en: "My name is...", zh: "我的名字是...", context: "介绍自己" },
    { en: "Nice to meet you!", zh: "很高兴认识你！", context: "初次见面" },
    { en: "Nice to meet you too!", zh: "我也很高兴认识你！", context: "回应" },
  ],
  dialogues: [
    {
      id: "d2-1",
      title: "自我介绍",
      scene: "两个小朋友初次见面",
      lines: [
        { speaker: "Tom", text: "Hello! What's your name?", zh: "你好！你叫什么名字？" },
        { speaker: "Lily", text: "My name is Lily. What's your name?", zh: "我叫莉莉。你呢？" },
        { speaker: "Tom", text: "I'm Tom. Nice to meet you!", zh: "我叫汤姆。很高兴认识你！" },
        { speaker: "Lily", text: "Nice to meet you too!", zh: "我也很高兴认识你！" },
      ]
    }
  ]
};

const unit3: Unit = {
  id: 3,
  title: "Unit 3 是/否/对不起等",
  words: [
    { en: "are", zh: "是" },
    { en: "you", zh: "你，你们" },
    { en: "no", zh: "不，不是" },
    { en: "not", zh: "不，没有" },
    { en: "yes", zh: "是，对" },
    { en: "sorry", zh: "对不起" },
    { en: "twin", zh: "双胞胎之一" },
    { en: "we", zh: "我们" },
    { en: "in", zh: "在……内，在……中" },
    { en: "with", zh: "和，同" },
    { en: "right", zh: "正确的" },
  ],
  phrases: [
    { en: "Are you OK?", zh: "你还好吗？", context: "关心对方" },
    { en: "Yes, I am.", zh: "是的，我很好。", context: "肯定回答" },
    { en: "No, I'm not.", zh: "不，我不好。", context: "否定回答" },
    { en: "I'm sorry.", zh: "对不起。", context: "道歉" },
    { en: "That's OK.", zh: "没关系。", context: "接受道歉" },
    { en: "Excuse me.", zh: "打扰一下/对不起。", context: "礼貌用语" },
  ],
  dialogues: [
    {
      id: "d3-1",
      title: "道歉与原谅",
      scene: "在走廊上不小心撞到了",
      lines: [
        { speaker: "A", text: "Oh! I'm sorry!", zh: "哦！对不起！" },
        { speaker: "B", text: "That's OK. Are you OK?", zh: "没关系。你还好吗？" },
        { speaker: "A", text: "Yes, I'm fine. Thank you!", zh: "是的，我没事。谢谢！" },
      ]
    }
  ]
};

const unit4: Unit = {
  id: 4,
  title: "Unit 4 指示/感谢/数量等",
  words: [
    { en: "this", zh: "这，这个" },
    { en: "friend", zh: "朋友" },
    { en: "she", zh: "她" },
    { en: "he", zh: "他" },
    { en: "it", zh: "它" },
    { en: "good", zh: "好的" },
    { en: "have", zh: "有，持有" },
    { en: "many", zh: "许多" },
  ],
  phrases: [
    { en: "Thank you.", zh: "谢谢你。", context: "表达感谢" },
    { en: "You're welcome.", zh: "不客气。", context: "回应感谢" },
    { en: "This is my friend.", zh: "这是我的朋友。", context: "介绍朋友" },
    { en: "How many?", zh: "多少个？", context: "询问数量" },
  ],
  dialogues: [
    {
      id: "d4-1",
      title: "介绍朋友",
      scene: "向同学介绍新朋友",
      lines: [
        { speaker: "Amy", text: "Hi, Tom! This is my friend, Lucy.", zh: "嗨，汤姆！这是我的朋友露西。" },
        { speaker: "Tom", text: "Hello, Lucy! Nice to meet you!", zh: "你好，露西！很高兴认识你！" },
        { speaker: "Lucy", text: "Nice to meet you too, Tom!", zh: "我也很高兴认识你，汤姆！" },
      ]
    }
  ]
};

// 新增：Unit 5 - 日常生活：在家里
const unit5: Unit = {
  id: 5,
  title: "Unit 5 在家里",
  words: [
    { en: "home", zh: "家" },
    { en: "mom", zh: "妈妈" },
    { en: "dad", zh: "爸爸" },
    { en: "sister", zh: "姐姐/妹妹" },
    { en: "brother", zh: "哥哥/弟弟" },
    { en: "hungry", zh: "饿的" },
    { en: "thirsty", zh: "渴的" },
    { en: "tired", zh: "累的" },
  ],
  phrases: [
    { en: "I'm home!", zh: "我回来了！", context: "回家时说" },
    { en: "Welcome home!", zh: "欢迎回家！", context: "欢迎家人回家" },
    { en: "I'm hungry.", zh: "我饿了。", context: "表达饥饿" },
    { en: "I'm thirsty.", zh: "我渴了。", context: "表达口渴" },
    { en: "Let's eat!", zh: "我们吃饭吧！", context: "邀请吃饭" },
    { en: "Good night!", zh: "晚安！", context: "睡前道别" },
  ],
  dialogues: [
    {
      id: "d5-1",
      title: "放学回家",
      scene: "孩子放学回到家",
      lines: [
        { speaker: "Child", text: "I'm home!", zh: "我回来了！" },
        { speaker: "Mom", text: "Welcome home! Are you hungry?", zh: "欢迎回家！你饿了吗？" },
        { speaker: "Child", text: "Yes, I'm very hungry!", zh: "是的，我很饿！" },
        { speaker: "Mom", text: "OK. Let's eat!", zh: "好的。我们吃饭吧！" },
      ]
    }
  ]
};

// 新增：Unit 6 - 日常生活：在学校
const unit6: Unit = {
  id: 6,
  title: "Unit 6 在学校",
  words: [
    { en: "school", zh: "学校" },
    { en: "teacher", zh: "老师" },
    { en: "student", zh: "学生" },
    { en: "book", zh: "书" },
    { en: "pencil", zh: "铅笔" },
    { en: "desk", zh: "课桌" },
    { en: "chair", zh: "椅子" },
    { en: "classroom", zh: "教室" },
  ],
  phrases: [
    { en: "May I come in?", zh: "我可以进来吗？", context: "请求进入" },
    { en: "Come in, please.", zh: "请进。", context: "允许进入" },
    { en: "Sit down, please.", zh: "请坐。", context: "邀请就坐" },
    { en: "Stand up, please.", zh: "请起立。", context: "要求站立" },
    { en: "Open your book.", zh: "打开你的书。", context: "课堂指令" },
    { en: "Close your book.", zh: "合上你的书。", context: "课堂指令" },
  ],
  dialogues: [
    {
      id: "d6-1",
      title: "上课迟到",
      scene: "学生迟到敲门进教室",
      lines: [
        { speaker: "Student", text: "May I come in?", zh: "我可以进来吗？" },
        { speaker: "Teacher", text: "Come in, please. Why are you late?", zh: "请进。你为什么迟到了？" },
        { speaker: "Student", text: "I'm sorry. I missed the bus.", zh: "对不起。我错过了公交车。" },
        { speaker: "Teacher", text: "OK. Sit down, please.", zh: "好的。请坐。" },
      ]
    }
  ]
};

// 新增：Unit 7 - 日常生活：购物和餐厅
const unit7: Unit = {
  id: 7,
  title: "Unit 7 购物和餐厅",
  words: [
    { en: "want", zh: "想要" },
    { en: "like", zh: "喜欢" },
    { en: "buy", zh: "买" },
    { en: "how much", zh: "多少钱" },
    { en: "please", zh: "请" },
    { en: "here", zh: "这里" },
  ],
  phrases: [
    { en: "I want...", zh: "我想要...", context: "表达愿望" },
    { en: "I like...", zh: "我喜欢...", context: "表达喜好" },
    { en: "How much is it?", zh: "多少钱？", context: "询问价格" },
    { en: "Here you are.", zh: "给你。", context: "递给对方东西" },
    { en: "Thank you very much!", zh: "非常感谢！", context: "表达感谢" },
    { en: "Can I help you?", zh: "我能帮您吗？", context: "服务用语" },
  ],
  dialogues: [
    {
      id: "d7-1",
      title: "在商店买东西",
      scene: "在文具店购物",
      lines: [
        { speaker: "Shop assistant", text: "Can I help you?", zh: "我能帮您吗？" },
        { speaker: "Child", text: "Yes. I want a pencil, please.", zh: "是的。我想要一支铅笔。" },
        { speaker: "Shop assistant", text: "Here you are. Two yuan, please.", zh: "给你。请付两元。" },
        { speaker: "Child", text: "Thank you!", zh: "谢谢！" },
      ]
    }
  ]
};

export const units: Unit[] = [unit0, unit1, unit2, unit3, unit4, unit5, unit6, unit7];

/**
 * 根据 ID 获取单元
 */
export const getUnitById = (id: number) => units.find(u => u.id === id);

/**
 * 单元元数据（快速查询）
 */
export const unitsMeta = units.map(u => ({
  id: u.id,
  title: u.title,
  type: u.letters ? "letters" : "words",
  count: u.letters?.length ?? u.words?.length ?? 0,
  hasWords: !!u.words && u.words.length > 0,
  hasPhrases: !!u.phrases && u.phrases.length > 0,
  hasDialogues: !!u.dialogues && u.dialogues.length > 0,
  hasPhonics: !!u.phonics && u.phonics.length > 0,
}));

/**
 * 获取所有单词单元（不包括字母单元）
 */
export function getWordUnits(): Unit[] {
  return units.filter(unit => unit.words !== undefined);
}

/**
 * 获取指定单元的所有单词
 */
export function getWordsFromUnit(unitId: number): string[] {
  const unit = getUnitById(unitId);
  return unit?.words?.map(w => w.en) || [];
}
