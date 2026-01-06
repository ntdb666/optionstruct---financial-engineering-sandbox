# OptionStruct - 期权价差可视化工具

> 一个交互式期权策略分析与可视化平台，帮助投资者直观理解期权组合的盈亏结构

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![React](https://img.shields.io/badge/React-18.2.0-61dafb.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8.2-3178c6.svg)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.2.0-646cff.svg)](https://vitejs.dev/)

---

## 📖 项目简介

**OptionStruct** 是一款专为期权交易者设计的可视化分析工具，提供：

- 📊 **实时盈亏曲线绘制** - 动态展示期权策略在到期日的盈亏分布
- 🎯 **17种预设策略** - 涵盖牛市/熊市价差、蝶式、鹰式、跨式等经典策略
- 🔧 **自定义策略构建** - 灵活组合多个期权腿，创建个性化策略
- 📍 **执行价与盈亏平衡点标注** - 清晰标识关键价格点位
- 🧱 **单腿分解分析** - 深入理解复杂策略的内部结构
- 🎨 **优雅动画效果** - 流畅的从左到右渲染，提升用户体验

---

## ✨ 核心功能

### 1. 策略可视化

- **对称的盈亏坐标轴** - Y=0始终居中，便于风险评估
- **多策略叠加** - 同时显示多个策略，观察投资组合净盈亏
- **颜色编码** - 每个策略使用独特颜色，易于区分
- **平滑曲线** - 200个采样点确保曲线细腻流畅

### 2. 执行价线显示

- **全局开关** - 一键控制所有执行价线的显示
- **策略级开关** - 为每个策略单独控制执行价线
- **颜色匹配** - 执行价线颜色与策略颜色一致
- **清晰标注** - 顶部显示 `K=$100` 形式的标签

### 3. 盈亏平衡点计算

- **自动识别** - 智能计算总投资组合的盈亏平衡点
- **线性插值** - 精确到小数点的平衡点定位
- **多点支持** - 自动识别多个平衡点（如跨式策略）
- **醒目标注** - 黄色虚线 + `BEP: $105.2` 标签

### 4. 单腿分解

- **积木式分析** - 显示策略中每个单腿期权的独立曲线
- **虚线区分** - 单腿曲线使用虚线，与策略整体区分
- **教学价值** - 帮助理解复杂策略如何由简单期权组合而成

### 5. 策略模板库

#### 基础策略 (7个)
- 单腿期权 (Single Option)
- 牛市看涨价差 (Bull Call Spread)
- 牛市看跌价差 (Bull Put Spread)
- 熊市看跌价差 (Bear Put Spread)
- 熊市看涨价差 (Bear Call Spread)
- 买入跨式 (Long Straddle)
- 合成多头股票 (Synthetic Long Stock)

#### 进阶策略 (10个)
- 蝶式家族: 看涨蝶式、看跌蝶式、铁蝶式、折翅蝶式
- 鹰式家族: 看涨鹰式、铁鹰式
- 比例价差: 看涨比例、看涨反向比例
- 其他: 牛市阶梯、圣诞树、日历价差、对角价差、箱式价差

---

## 🚀 快速开始

### 环境要求

- **Node.js** >= 18.0.0
- **npm** >= 9.0.0 或 **yarn** >= 1.22.0

### 安装步骤

```bash
# 1. 克隆仓库
git clone https://github.com/ntdb666/optionstruct---financial-engineering-sandbox.git

# 2. 进入项目目录
cd optionstruct---financial-engineering-sandbox

# 3. 安装依赖
npm install

# 4. 启动开发服务器
npm run dev
```

### 访问应用

打开浏览器访问 `http://localhost:3000`

---

## 🎮 使用指南

### 添加策略

1. 在右侧面板选择**基础策略**或**进阶策略**标签
2. 点击任意策略模板按钮
3. 策略卡片出现在右侧，盈亏曲线自动绘制

### 调整参数

每个策略卡片支持：
- **策略名称** - 点击编辑
- **期权腿参数** - 调整执行价(K)、权利金($)、数量(Q)
- **期权类型** - Call/Put 切换
- **头寸方向** - Long/Short 切换

### 控制显示

#### 全局控制（Header）
- **标的参考价** - 设置当前股票价格
- **执行价** - 显示/隐藏所有执行价线
- **盈亏平衡** - 显示/隐藏盈亏平衡点

#### 策略级控制（卡片按钮）
- 👁️ **显示/隐藏** - 控制该策略曲线显示
- 🧱 **单腿** - 显示/隐藏单个期权腿
- 📍 **K线** - 显示/隐藏该策略的执行价线
- 🗑️ **删除** - 移除该策略

### 分析技巧

**单策略分析**
1. 添加一个策略（如牛市看涨价差）
2. 开启"执行价"和"盈亏平衡"开关
3. 观察关键价格点的关系

**组合策略分析**
1. 添加多个策略（如牛市价差 + 蝶式价差）
2. 查看白色粗线（总投资组合净盈亏）
3. 开启"盈亏平衡"识别组合的平衡点

**教学模式**
1. 添加复杂策略（如铁蝶式）
2. 点击🧱按钮显示单腿
3. 观察各单腿如何组合成最终盈亏曲线

---

## 🛠️ 技术栈

### 前端框架
- **React 18.2** - UI框架
- **TypeScript 5.8** - 类型安全
- **Vite 6.2** - 构建工具

### 可视化库
- **Recharts 2.15** - 图表渲染
- **Lucide React** - 图标库

### 样式方案
- **TailwindCSS** (via CDN) - 实用优先的CSS
- **自定义动画** - 流畅的UI交互

### 开发工具
- **ESLint** - 代码质量
- **TypeScript Compiler** - 类型检查

---

## 📐 项目结构

```
optionstruct---financial-engineering-sandbox/
├── components/
│   ├── PayoffChart.tsx        # 主图表组件
│   └── StrategyCard.tsx       # 策略卡片组件
├── utils/
│   └── finance.ts             # 金融计算工具
├── App.tsx                    # 主应用
├── types.ts                   # TypeScript类型定义
├── constants.ts               # 策略模板与常量
├── index.tsx                  # 应用入口
├── index.html                 # HTML模板
└── vite.config.ts             # Vite配置
```

---

## 🎯 设计理念

### 对称性原则
所有垂直价差策略（牛市/熊市价差）都经过精确调整，确保：
- **最大盈利 = 最大损失** (对称盈亏比)
- **Y轴始终居中** (0线始终在正中间)

### 专业性
- Premium定价遵循期权理论（ITM > ATM > OTM）
- 策略描述准确，符合金融术语标准
- 计算逻辑基于Black-Scholes到期盈亏模型

### 教育价值
- 单腿分解功能帮助理解策略构造
- 执行价线清晰展示期权行权点
- 盈亏平衡点辅助风险管理决策

---

## 🔬 高级特性

### 动画系统
- **图表淡入** - 300ms缓动动画
- **线条绘制** - 800ms从左到右渲染
- **卡片滑入** - 策略卡片平滑进入

### 性能优化
- **useMemo缓存** - 避免重复计算
- **200点采样** - 平衡精度与性能
- **动态Y轴** - 智能适应数据范围

### 响应式设计
- **桌面优先** - 大屏最佳体验
- **移动适配** - 小屏可用布局
- **粘性布局** - 图表固定在视口

---

## 🤝 贡献指南

欢迎提交 Issue 和 Pull Request！

### 本地开发

```bash
# 启动开发服务器（带热重载）
npm run dev

# 类型检查
npx tsc --noEmit

# 构建生产版本
npm run build

# 预览生产构建
npm run preview
```

### 代码规范

- 使用 **TypeScript** 编写所有代码
- 遵循 **React Hooks** 最佳实践
- 保持组件职责单一
- 添加必要的注释和类型声明

---

## 📄 许可证

本项目采用 [MIT License](LICENSE) 开源协议

---

## 🙏 致谢

- [Recharts](https://recharts.org/) - 强大的React图表库
- [Lucide](https://lucide.dev/) - 精美的图标集
- [Vite](https://vitejs.dev/) - 极速的开发体验

---

## 📮 联系方式

- **GitHub Issues**: [提交问题](https://github.com/ntdb666/optionstruct---financial-engineering-sandbox/issues)
- **项目主页**: [OptionStruct](https://github.com/ntdb666/optionstruct---financial-engineering-sandbox)

---

<div align="center">
  <p>如果这个项目对你有帮助，请给一个 ⭐ Star！</p>
  <p>Made with ❤️ by Antigravity AI</p>
</div>
