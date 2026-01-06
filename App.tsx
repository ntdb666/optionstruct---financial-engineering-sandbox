import React, { useState, useMemo } from 'react';
import { COLORS, STRATEGY_TEMPLATES, generateId } from './constants';
import { Strategy } from './types';
import { StrategyCard } from './components/StrategyCard';
import { PayoffChart } from './components/PayoffChart';
import { PlusCircle, TrendingUp, Info, Layers, BookOpen } from 'lucide-react';

const App: React.FC = () => {
  const [strategies, setStrategies] = useState<Strategy[]>([]);
  const [spotPrice, setSpotPrice] = useState(100);
  const [activeTab, setActiveTab] = useState<'Basic' | 'Advanced'>('Basic');
  const [showAllStrikes, setShowAllStrikes] = useState(false);
  const [showBreakeven, setShowBreakeven] = useState(false);

  const addStrategy = (factory: (spot: number) => Strategy) => {
    const newStrategy = factory(spotPrice);
    // Ensure unique color if possible, cycle through list
    const colorIndex = strategies.length % COLORS.length;
    newStrategy.color = COLORS[colorIndex];
    setStrategies([...strategies, newStrategy]);
  };

  const updateStrategy = (updated: Strategy) => {
    setStrategies(strategies.map(s => s.id === updated.id ? updated : s));
  };

  const deleteStrategy = (id: string) => {
    setStrategies(strategies.filter(s => s.id !== id));
  };

  const filteredTemplates = useMemo(() => {
    return STRATEGY_TEMPLATES.filter(t => t.category === activeTab);
  }, [activeTab]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 flex flex-col font-sans">

      {/* Header */}
      <header className="bg-slate-900 border-b border-slate-800 p-4 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-lg">
              <TrendingUp className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-emerald-400">
                OptionStruct
              </h1>
              <span className="text-xs text-slate-500 tracking-wider">金融工程实验室</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-slate-800 px-3 py-1.5 rounded-full border border-slate-700">
              <span className="text-slate-400 text-xs uppercase font-bold tracking-wider">标的参考价 (Spot Ref)</span>
              <input
                type="number"
                value={spotPrice}
                onChange={(e) => setSpotPrice(parseFloat(e.target.value) || 0)}
                className="w-16 bg-transparent text-right font-mono text-emerald-400 focus:outline-none"
              />
            </div>

            {/* Global Strike Lines Toggle */}
            <button
              onClick={() => setShowAllStrikes(!showAllStrikes)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all ${showAllStrikes
                ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-400'
                : 'bg-slate-800 border-slate-700 text-slate-500 hover:text-slate-300'
                }`}
              title="显示/隐藏所有执行价线"
            >
              <span className="text-xs font-bold tracking-wider uppercase">执行价</span>
              <div className={`w-3 h-3 rounded-sm border-2 flex items-center justify-center ${showAllStrikes ? 'bg-emerald-400 border-emerald-400' : 'border-slate-500'}`}>
                {showAllStrikes && <span className="text-[8px] text-slate-900">✓</span>}
              </div>
            </button>

            {/* Global Breakeven Toggle */}
            <button
              onClick={() => setShowBreakeven(!showBreakeven)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all ${showBreakeven
                ? 'bg-amber-500/20 border-amber-500/50 text-amber-400'
                : 'bg-slate-800 border-slate-700 text-slate-500 hover:text-slate-300'
                }`}
              title="显示/隐藏盈亏平衡点"
            >
              <span className="text-xs font-bold tracking-wider uppercase">盈亏平衡</span>
              <div className={`w-3 h-3 rounded-sm border-2 flex items-center justify-center ${showBreakeven ? 'bg-amber-400 border-amber-400' : 'border-slate-500'}`}>
                {showBreakeven && <span className="text-[8px] text-slate-900">✓</span>}
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* Left Panel: Chart */}
        <div className="lg:col-span-8 flex flex-col gap-6 h-[500px] lg:h-[calc(100vh-140px)] sticky top-24">
          <div className="flex-1 bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-2xl ring-1 ring-white/5">
            <PayoffChart
              strategies={strategies}
              showAllStrikes={showAllStrikes}
              showBreakeven={showBreakeven}
            />
          </div>

          {/* Brief Instructions */}
          <div className="bg-blue-900/20 border border-blue-900/50 p-4 rounded-lg flex items-start gap-3">
            <Info className="text-blue-400 mt-1 flex-shrink-0" size={18} />
            <div className="text-sm text-blue-200/80">
              <p className="font-semibold text-blue-200 mb-1">使用指南</p>
              <p>
                1. <strong>叠加策略</strong>: 组合不同的策略（例如：牛市价差 + 蝶式价差）来观察“总投资组合”的净盈亏曲线（白线）。
              </p>
              <p className="mt-1">
                2. <strong>积木分析</strong>: 点击策略卡片上的 <span className="inline-block align-middle"><Layers className="w-3 h-3" /></span> 图标，可以显示该策略下所有单腿期权的独立曲线，帮助理解构造原理。
              </p>
            </div>
          </div>
        </div>

        {/* Right Panel: Controls */}
        <div className="lg:col-span-4 flex flex-col gap-4 h-full overflow-y-auto pb-20 custom-scrollbar">

          <div className="flex justify-between items-center mb-2">
            <h2 className="text-lg font-semibold text-slate-100">已选策略</h2>
            <span className="text-xs text-slate-500 bg-slate-900 px-2 py-1 rounded border border-slate-800">
              {strategies.length} 个活跃中
            </span>
          </div>

          {/* Strategy List */}
          <div className="flex flex-col gap-2">
            {strategies.map(s => (
              <StrategyCard
                key={s.id}
                strategy={s}
                onUpdate={updateStrategy}
                onDelete={deleteStrategy}
              />
            ))}

            {strategies.length === 0 && (
              <div className="text-center py-12 border-2 border-dashed border-slate-800 rounded-lg text-slate-600">
                <p>暂无策略</p>
                <p className="text-sm">请在下方选择一个模板开始</p>
              </div>
            )}
          </div>

          {/* Templates / Add New */}
          <div className="mt-4 pt-4 border-t border-slate-800">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                <BookOpen size={16} /> 添加策略模块
              </h3>
            </div>

            {/* Category Tabs */}
            <div className="flex p-1 bg-slate-800 rounded-lg mb-4">
              <button
                onClick={() => setActiveTab('Basic')}
                className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-all ${activeTab === 'Basic' ? 'bg-slate-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'}`}
              >
                基础策略 (Basic)
              </button>
              <button
                onClick={() => setActiveTab('Advanced')}
                className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-all ${activeTab === 'Advanced' ? 'bg-slate-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'}`}
              >
                进阶策略 (Advanced)
              </button>
            </div>

            <div className="grid grid-cols-1 gap-2 max-h-[400px] overflow-y-auto pr-2">
              {filteredTemplates.map((template) => (
                <button
                  key={template.name}
                  onClick={() => addStrategy(template.factory)}
                  className="flex flex-col items-start p-3 bg-slate-800/50 hover:bg-slate-700 border border-slate-700 hover:border-blue-500/50 rounded transition-all text-left group"
                >
                  <span className="font-medium text-slate-200 group-hover:text-blue-300 text-sm flex items-center gap-2">
                    <PlusCircle size={14} className="opacity-50 group-hover:opacity-100 text-blue-400" /> {template.name}
                  </span>
                  <span className="text-[10px] text-slate-500 mt-1 leading-tight">
                    {template.description}
                  </span>
                </button>
              ))}
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default App;