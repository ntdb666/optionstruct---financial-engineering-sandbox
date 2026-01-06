import { Strategy, OptionType, PositionType } from './types';

export const COLORS = [
  '#3b82f6', // blue-500
  '#10b981', // emerald-500
  '#f59e0b', // amber-500
  '#ec4899', // pink-500
  '#8b5cf6', // violet-500
  '#06b6d4', // cyan-500
  '#f43f5e', // rose-500
  '#84cc16', // lime-500
  '#0ea5e9', // sky-500
  '#d946ef', // fuchsia-500
];

export const generateId = () => Math.random().toString(36).substr(2, 9);

// Helper to create a basic leg
const createLeg = (type: OptionType, position: PositionType, strike: number, premium: number, quantity = 1) => ({
  id: generateId(),
  type,
  position,
  strike,
  premium,
  quantity
});

export type StrategyTemplate = {
  name: string;
  category: 'Basic' | 'Advanced';
  description: string;
  factory: (spot: number) => Strategy;
};

export const STRATEGY_TEMPLATES: StrategyTemplate[] = [
  // ==========================================
  // 基础策略 (Basic Strategies)
  // ==========================================
  {
    name: "单腿期权 (Single Option)",
    category: 'Basic',
    description: "自定义构建单个期权腿。",
    factory: (spot) => ({
      id: generateId(),
      name: "自定义期权",
      color: COLORS[0],
      isVisible: true,
      showLegs: false,
      showStrikes: false,
      legs: [createLeg(OptionType.Call, PositionType.Long, spot, 5)]
    })
  },
  {
    name: "牛市看涨价差 (Bull Call Spread)",
    category: 'Basic',
    description: "温和看涨。买入低行权价看涨，卖出高行权价看涨。",
    factory: (spot) => ({
      id: generateId(),
      name: "牛市看涨价差",
      color: COLORS[1],
      isVisible: true,
      showLegs: false,
      showStrikes: false,
      legs: [
        createLeg(OptionType.Call, PositionType.Long, spot, 7),      // 付7
        createLeg(OptionType.Call, PositionType.Short, spot + 10, 2) // 收2，净成本5，对称
      ]
    })
  },
  {
    name: "牛市看跌价差 (Bull Put Spread)",
    category: 'Basic',
    description: "温和看涨。买入低行权价看跌，卖出高行权价看跌 (贷方价差)。",
    factory: (spot) => ({
      id: generateId(),
      name: "牛市看跌价差",
      color: COLORS[2],
      isVisible: true,
      showLegs: false,
      showStrikes: false,
      legs: [
        createLeg(OptionType.Put, PositionType.Long, spot - 10, 2),  // 付2
        createLeg(OptionType.Put, PositionType.Short, spot, 7)       // 收7，净收入5，对称
      ]
    })
  },
  {
    name: "熊市看跌价差 (Bear Put Spread)",
    category: 'Basic',
    description: "温和看跌。买入高行权价看跌，卖出低行权价看跌。",
    factory: (spot) => ({
      id: generateId(),
      name: "熊市看跌价差",
      color: COLORS[3],
      isVisible: true,
      showLegs: false,
      showStrikes: false,
      legs: [
        createLeg(OptionType.Put, PositionType.Long, spot, 7),       // 付7
        createLeg(OptionType.Put, PositionType.Short, spot - 10, 2)  // 收2，净成本5，对称
      ]
    })
  },
  {
    name: "熊市看涨价差 (Bear Call Spread)",
    category: 'Basic',
    description: "温和看跌。卖出低行权价看涨，买入高行权价看涨 (贷方价差)。",
    factory: (spot) => ({
      id: generateId(),
      name: "熊市看涨价差",
      color: COLORS[4],
      isVisible: true,
      showLegs: false,
      showStrikes: false,
      legs: [
        createLeg(OptionType.Call, PositionType.Short, spot, 7),     // 收7
        createLeg(OptionType.Call, PositionType.Long, spot + 10, 2)  // 付2，净收入5，对称
      ]
    })
  },
  {
    name: "买入跨式 (Long Straddle)",
    category: 'Basic',
    description: "看多波动率。买入相同行权价的看涨和看跌期权。",
    factory: (spot) => ({
      id: generateId(),
      name: "买入跨式",
      color: COLORS[5],
      isVisible: true,
      showLegs: false,
      showStrikes: false,
      legs: [
        createLeg(OptionType.Call, PositionType.Long, spot, 5),
        createLeg(OptionType.Put, PositionType.Long, spot, 5)
      ]
    })
  },
  {
    name: "合成多头股票 (Synthetic Long Stock)",
    category: 'Basic',
    description: "模拟持有股票。买入看涨，卖出相同行权价看跌。",
    factory: (spot) => ({
      id: generateId(),
      name: "合成多头股票",
      color: COLORS[6],
      isVisible: true,
      showLegs: false,
      showStrikes: false,
      legs: [
        createLeg(OptionType.Call, PositionType.Long, spot, 5),  // ATM Call 付5
        createLeg(OptionType.Put, PositionType.Short, spot, 5)   // ATM Put 收5，平价关系，净成本0
      ]
    })
  },

  // ==========================================
  // 进阶策略 (Advanced Strategies)
  // ==========================================

  // --- 蝶式家族 (Butterflies) ---
  {
    name: "看涨蝶式价差 (Long Call Butterfly)",
    category: 'Advanced',
    description: "中性观点。买入1低Call，卖出2中Call，买入1高Call。",
    factory: (spot) => ({
      id: generateId(),
      name: "看涨蝶式",
      color: COLORS[7],
      isVisible: true,
      showLegs: false,
      showStrikes: false,
      legs: [
        createLeg(OptionType.Call, PositionType.Long, spot - 10, 10),  // ITM Call
        createLeg(OptionType.Call, PositionType.Short, spot, 5, 2),   // ATM Call x2
        createLeg(OptionType.Call, PositionType.Long, spot + 10, 2),  // OTM Call
      ]
    })
  },
  {
    name: "看跌蝶式价差 (Long Put Butterfly)",
    category: 'Advanced',
    description: "中性观点。买入1低Put，卖出2中Put，买入1高Put。",
    factory: (spot) => ({
      id: generateId(),
      name: "看跌蝶式",
      color: COLORS[8],
      isVisible: true,
      showLegs: false,
      showStrikes: false,
      legs: [
        createLeg(OptionType.Put, PositionType.Long, spot - 10, 2),   // OTM Put
        createLeg(OptionType.Put, PositionType.Short, spot, 5, 2),    // ATM Put x2
        createLeg(OptionType.Put, PositionType.Long, spot + 10, 10),  // ITM Put
      ]
    })
  },
  {
    name: "铁蝶式价差 (Iron Butterfly)",
    category: 'Advanced',
    description: "中性观点。卖出ATM看涨+看跌，买入OTM看涨+看跌保值。",
    factory: (spot) => ({
      id: generateId(),
      name: "铁蝶式",
      color: COLORS[9],
      isVisible: true,
      showLegs: false,
      showStrikes: false,
      legs: [
        createLeg(OptionType.Put, PositionType.Long, spot - 10, 2),   // OTM Put保护
        createLeg(OptionType.Put, PositionType.Short, spot, 6),       // ATM Put卖出
        createLeg(OptionType.Call, PositionType.Short, spot, 6),      // ATM Call卖出
        createLeg(OptionType.Call, PositionType.Long, spot + 10, 2),  // OTM Call保护
      ]
    })
  },
  {
    name: "折翅蝶式价差 (Broken Wing Butterfly)",
    category: 'Advanced',
    description: "带方向性的蝶式。一侧翅膀距离更远。",
    factory: (spot) => ({
      id: generateId(),
      name: "折翅蝶式",
      color: COLORS[0],
      isVisible: true,
      showLegs: false,
      showStrikes: false,
      legs: [
        createLeg(OptionType.Call, PositionType.Long, spot - 10, 8),
        createLeg(OptionType.Call, PositionType.Short, spot, 3, 2),
        createLeg(OptionType.Call, PositionType.Long, spot + 15, 0.5), // Further out, cheaper
      ]
    })
  },

  // --- 鹰式家族 (Condors) ---
  {
    name: "看涨鹰式价差 (Long Call Condor)",
    category: 'Advanced',
    description: "中性观点。买低Call，卖中低Call，卖中高Call，买高Call。",
    factory: (spot) => ({
      id: generateId(),
      name: "看涨鹰式",
      color: COLORS[1],
      isVisible: true,
      showLegs: false,
      showStrikes: false,
      legs: [
        createLeg(OptionType.Call, PositionType.Long, spot - 15, 12),  // 深度ITM
        createLeg(OptionType.Call, PositionType.Short, spot - 5, 7),   // 轻度ITM
        createLeg(OptionType.Call, PositionType.Short, spot + 5, 3),   // 轻度OTM
        createLeg(OptionType.Call, PositionType.Long, spot + 15, 1),   // 深度OTM
      ]
    })
  },
  {
    name: "铁鹰式价差 (Iron Condor)",
    category: 'Advanced',
    description: "中性观点。卖出OTM Put spread + 卖出OTM Call spread。",
    factory: (spot) => ({
      id: generateId(),
      name: "铁鹰式",
      color: COLORS[2],
      isVisible: true,
      showLegs: false,
      showStrikes: false,
      legs: [
        createLeg(OptionType.Put, PositionType.Long, spot - 15, 1),   // 远端Put保护
        createLeg(OptionType.Put, PositionType.Short, spot - 5, 3),   // 近端Put卖出
        createLeg(OptionType.Call, PositionType.Short, spot + 5, 3),  // 近端Call卖出
        createLeg(OptionType.Call, PositionType.Long, spot + 15, 1),  // 远端Call保护
      ]
    })
  },

  // --- 比例与反向 (Ratio & Backspreads) ---
  {
    name: "看涨期权比例价差 (Call Ratio Spread)",
    category: 'Advanced',
    description: "买入1份低行权价Call，卖出2份高行权价Call。",
    factory: (spot) => ({
      id: generateId(),
      name: "看涨比例价差",
      color: COLORS[3],
      isVisible: true,
      showLegs: false,
      showStrikes: false,
      legs: [
        createLeg(OptionType.Call, PositionType.Long, spot, 5),
        createLeg(OptionType.Call, PositionType.Short, spot + 10, 2, 2),
      ]
    })
  },
  {
    name: "看涨反向比例价差 (Call Ratio Backspread)",
    category: 'Advanced',
    description: "极度看涨/高波动。卖出1份低Call，买入2份高Call。",
    factory: (spot) => ({
      id: generateId(),
      name: "看涨反向比例",
      color: COLORS[4],
      isVisible: true,
      showLegs: false,
      showStrikes: false,
      legs: [
        createLeg(OptionType.Call, PositionType.Short, spot, 5),
        createLeg(OptionType.Call, PositionType.Long, spot + 10, 2, 2),
      ]
    })
  },

  // --- 阶梯与树 (Ladders & Trees) ---
  {
    name: "牛市看涨阶梯 (Bull Call Ladder)",
    category: 'Advanced',
    description: "买入1份低Call，卖出1份中Call，卖出1份高Call。",
    factory: (spot) => ({
      id: generateId(),
      name: "牛市看涨阶梯",
      color: COLORS[5],
      isVisible: true,
      showLegs: false,
      showStrikes: false,
      legs: [
        createLeg(OptionType.Call, PositionType.Long, spot - 10, 8),
        createLeg(OptionType.Call, PositionType.Short, spot, 3),
        createLeg(OptionType.Call, PositionType.Short, spot + 10, 1),
      ]
    })
  },
  {
    name: "看涨圣诞树 (Call Christmas Tree)",
    category: 'Advanced',
    description: "买入1份低Call，卖出1份中Call，卖出1份高Call (Strike间距不同)。",
    factory: (spot) => ({
      id: generateId(),
      name: "看涨圣诞树",
      color: COLORS[6],
      isVisible: true,
      showLegs: false,
      showStrikes: false,
      legs: [
        createLeg(OptionType.Call, PositionType.Long, spot - 10, 8),
        createLeg(OptionType.Call, PositionType.Short, spot + 5, 2),
        createLeg(OptionType.Call, PositionType.Short, spot + 10, 1),
      ]
    })
  },

  // --- 日历与对角 (Calendars & Diagonals) ---
  // Note: Since this is an expiration payoff solver, we simulate time decay differences 
  // by assuming the Short (Near Term) option has decayed to value 0 (or close to it) relative to Long.
  // We simulate this by adjusting premiums to reflect a net debit.
  {
    name: "看涨日历价差 (Call Calendar Spread)",
    category: 'Advanced',
    description: "中性/做多波动率。卖出近月Call，买入远月Call (同价)。",
    factory: (spot) => ({
      id: generateId(),
      name: "看涨日历",
      color: COLORS[7],
      isVisible: true,
      showLegs: false,
      showStrikes: false,
      legs: [
        createLeg(OptionType.Call, PositionType.Short, spot, 2), // Near term (decayed)
        createLeg(OptionType.Call, PositionType.Long, spot, 4),  // Far term (holds value)
      ]
    })
  },
  {
    name: "看涨对角价差 (Call Diagonal Spread)",
    category: 'Advanced',
    description: "卖出近月OTM Call，买入远月ITM Call。",
    factory: (spot) => ({
      id: generateId(),
      name: "看涨对角",
      color: COLORS[8],
      isVisible: true,
      showLegs: false,
      showStrikes: false,
      legs: [
        createLeg(OptionType.Call, PositionType.Short, spot + 10, 1),
        createLeg(OptionType.Call, PositionType.Long, spot, 5),
      ]
    })
  },

  // --- 套利与其他 (Arb & Others) ---
  {
    name: "箱式价差 (Box Spread)",
    category: 'Advanced',
    description: "无风险套利结构。牛市价差 + 熊市价差。",
    factory: (spot) => ({
      id: generateId(),
      name: "箱式价差",
      color: COLORS[9],
      isVisible: true,
      showLegs: false,
      showStrikes: false,
      legs: [
        // Bull Call Spread: K1=90, K2=110
        createLeg(OptionType.Call, PositionType.Long, spot - 10, 12),   // 买Call@90
        createLeg(OptionType.Call, PositionType.Short, spot + 10, 2),   // 卖Call@110
        // Bear Put Spread: K1=90, K2=110
        createLeg(OptionType.Put, PositionType.Long, spot + 10, 12),    // 买Put@110
        createLeg(OptionType.Put, PositionType.Short, spot - 10, 2),    // 卖Put@90
        // 理论应该是水平线，盈利=执行价差距-净成本
      ]
    })
  },
];