import React from 'react';
import { Strategy, OptionLeg, OptionType, PositionType } from '../types';
import { Trash2, Eye, EyeOff, Plus, X, Layers, MapPin } from 'lucide-react';

interface Props {
  strategy: Strategy;
  onUpdate: (updated: Strategy) => void;
  onDelete: (id: string) => void;
}

export const StrategyCard: React.FC<Props> = ({ strategy, onUpdate, onDelete }) => {

  const updateLeg = (legId: string, updates: Partial<OptionLeg>) => {
    const newLegs = strategy.legs.map(leg =>
      leg.id === legId ? { ...leg, ...updates } : leg
    );
    onUpdate({ ...strategy, legs: newLegs });
  };

  const removeLeg = (legId: string) => {
    onUpdate({ ...strategy, legs: strategy.legs.filter(l => l.id !== legId) });
  };

  const addLeg = () => {
    const newLeg: OptionLeg = {
      id: Math.random().toString(36).substr(2, 9),
      type: OptionType.Call,
      position: PositionType.Long,
      strike: 100,
      premium: 5,
      quantity: 1
    };
    onUpdate({ ...strategy, legs: [...strategy.legs, newLeg] });
  };

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg p-4 mb-4 shadow-lg strategy-card-animate">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-700">
        <div className="flex items-center gap-3 overflow-hidden">
          <div
            className="w-3 h-3 rounded-full flex-shrink-0"
            style={{ backgroundColor: strategy.color }}
          ></div>
          <input
            value={strategy.name}
            onChange={(e) => onUpdate({ ...strategy, name: e.target.value })}
            className="bg-transparent text-base font-bold text-slate-100 focus:outline-none focus:border-b border-slate-500 w-full truncate"
          />
        </div>

        <div className="flex items-center gap-1 flex-shrink-0">
          {/* Toggle Strategy Visibility */}
          <button
            onClick={() => onUpdate({ ...strategy, isVisible: !strategy.isVisible })}
            className={`p-1.5 rounded-md transition-colors ${strategy.isVisible ? 'text-emerald-400 hover:bg-emerald-400/10' : 'text-slate-600 hover:text-slate-400'}`}
            title="显示/隐藏策略"
          >
            {strategy.isVisible ? <Eye size={16} /> : <EyeOff size={16} />}
          </button>

          {/* Toggle Legs Visibility */}
          <button
            onClick={() => onUpdate({ ...strategy, showLegs: !strategy.showLegs })}
            className={`p-1.5 rounded-md transition-colors ${strategy.showLegs ? 'text-indigo-400 bg-indigo-400/10' : 'text-slate-600 hover:text-slate-400'}`}
            title="显示/隐藏单腿组成 (积木分解)"
          >
            <Layers size={16} />
          </button>

          {/* Toggle Strike Lines Visibility */}
          <button
            onClick={() => onUpdate({ ...strategy, showStrikes: !strategy.showStrikes })}
            className={`p-1.5 rounded-md transition-colors ${strategy.showStrikes ? 'text-orange-400 bg-orange-400/10' : 'text-slate-600 hover:text-slate-400'}`}
            title="显示/隐藏执行价线"
          >
            <MapPin size={16} />
          </button>

          <button
            onClick={() => onDelete(strategy.id)}
            className="p-1.5 text-slate-600 hover:text-rose-400 hover:bg-rose-400/10 rounded-md transition-colors"
            title="删除策略"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      {/* Legs List */}
      <div className="space-y-3">
        {strategy.legs.map((leg, index) => (
          <div key={leg.id} className="bg-slate-900/60 border border-slate-700/50 p-3 rounded-md text-sm hover:border-slate-600 transition-colors">

            {/* Row 1: Type & Position & Delete */}
            <div className="flex items-center gap-2 mb-3">
              <div className="flex-1 grid grid-cols-2 gap-2">
                <select
                  value={leg.position}
                  onChange={(e) => updateLeg(leg.id, { position: e.target.value as PositionType })}
                  className={`bg-slate-800 border rounded px-2 py-1.5 text-xs font-bold ${leg.position === PositionType.Long ? 'text-emerald-400 border-emerald-500/30' : 'text-rose-400 border-rose-500/30'}`}
                >
                  <option value={PositionType.Long}>买入 (Long)</option>
                  <option value={PositionType.Short}>卖出 (Short)</option>
                </select>

                <select
                  value={leg.type}
                  onChange={(e) => updateLeg(leg.id, { type: e.target.value as OptionType })}
                  className="bg-slate-800 border border-slate-600 rounded px-2 py-1.5 text-xs text-slate-200 font-medium"
                >
                  <option value={OptionType.Call}>看涨 (Call)</option>
                  <option value={OptionType.Put}>看跌 (Put)</option>
                </select>
              </div>

              <button
                onClick={() => removeLeg(leg.id)}
                className="text-slate-600 hover:text-rose-500 transition-colors p-1"
                disabled={strategy.legs.length <= 1}
                title="移除此腿"
              >
                <X size={14} />
              </button>
            </div>

            {/* Row 2: Numeric Inputs */}
            <div className="grid grid-cols-3 gap-2">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] text-slate-500 font-mono tracking-wide">行权价(K)</label>
                <input
                  type="number"
                  value={leg.strike}
                  onChange={(e) => updateLeg(leg.id, { strike: parseFloat(e.target.value) || 0 })}
                  className="bg-slate-800 border border-slate-600 focus:border-blue-500 rounded px-2 py-1 text-slate-200 text-sm font-mono outline-none"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[10px] text-slate-500 font-mono tracking-wide">权利金($)</label>
                <input
                  type="number"
                  value={leg.premium}
                  onChange={(e) => updateLeg(leg.id, { premium: parseFloat(e.target.value) || 0 })}
                  className="bg-slate-800 border border-slate-600 focus:border-blue-500 rounded px-2 py-1 text-slate-200 text-sm font-mono outline-none"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[10px] text-slate-500 font-mono tracking-wide">数量(Q)</label>
                <input
                  type="number"
                  min="1"
                  value={leg.quantity}
                  onChange={(e) => updateLeg(leg.id, { quantity: parseInt(e.target.value) || 1 })}
                  className="bg-slate-800 border border-slate-600 focus:border-blue-500 rounded px-2 py-1 text-slate-200 text-sm font-mono outline-none"
                />
              </div>
            </div>

          </div>
        ))}

        <button
          onClick={addLeg}
          className="w-full py-2 border border-dashed border-slate-700 rounded text-slate-500 hover:text-blue-400 hover:border-blue-400/50 hover:bg-slate-800 transition-all flex items-center justify-center gap-2 text-xs font-medium uppercase tracking-wider"
        >
          <Plus size={14} /> 添加期权腿 (Add Leg)
        </button>
      </div>
    </div>
  );
};