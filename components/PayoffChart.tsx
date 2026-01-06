import React, { useMemo, useState, useEffect } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  ResponsiveContainer,
  Legend
} from 'recharts';
import { Strategy, ChartDataPoint, ChartBounds } from '../types';
import { generateChartData, calculateChartBounds } from '../utils/finance';

interface Props {
  strategies: Strategy[];
  showAllStrikes: boolean;
  showBreakeven: boolean;
}

// Static configuration objects to prevent re-creation on every render
// Optimized margins for maximum chart area while maintaining readability
const CHART_MARGINS = { top: 25, right: 20, left: 10, bottom: 15 };
const AXIS_TICK_STYLE = { fill: '#94a3b8', fontSize: 12 };
const X_AXIS_LABEL_STYLE = { value: '到期标的价格 (Underlying Price)', position: 'insideBottom' as const, fill: '#94a3b8', offset: -10 };

// Custom tooltip for financial data
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const totalPnL = payload.find((p: any) => p.dataKey === 'totalPnL');
    return (
      <div className="bg-slate-800 border border-slate-600 p-3 rounded shadow-xl min-w-[150px] z-50">
        <p className="text-slate-300 font-medium mb-2 text-xs">标的价格: <span className="text-white text-base font-bold">${label}</span></p>
        {totalPnL && (
          <p className={`text-lg font-bold ${totalPnL.value >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
            净盈亏: {totalPnL.value >= 0 ? '+' : ''}{Number(totalPnL.value).toFixed(2)}
          </p>
        )}
        <div className="mt-2 pt-2 border-t border-slate-700 space-y-1">
          {payload.map((entry: any) => {
            // Skip displaying every single leg in the main tooltip list to avoid clutter, unless explicitly desired
            if (entry.dataKey === 'totalPnL' || entry.dataKey.includes('_')) return null;
            return (
              <div key={entry.name} style={{ color: entry.color }} className="text-xs">
                {entry.name}: {Number(entry.value).toFixed(2)}
              </div>
            )
          })}
        </div>
      </div>
    );
  }
  return null;
};

export const PayoffChart: React.FC<Props> = ({ strategies, showAllStrikes, showBreakeven }) => {
  const [animationKey, setAnimationKey] = useState(0);

  // Trigger re-animation when strategies change
  useEffect(() => {
    setAnimationKey(prev => prev + 1);
  }, [strategies.length, strategies.map(s => s.id).join(',')]);

  const visibleStrategies = useMemo(() => strategies.filter(s => s.isVisible), [strategies]);

  const bounds: ChartBounds = useMemo(() => calculateChartBounds(strategies), [strategies]);
  const data: ChartDataPoint[] = useMemo(() => generateChartData(strategies, bounds), [strategies, bounds]);

  // Calculate symmetrical Y-domain to ensure X-axis (Y=0) is always in the middle
  const yDomain = useMemo(() => {
    if (data.length === 0) return [-100, 100];

    let maxAbsValue = 0;

    data.forEach(point => {
      // Check Total PnL
      const total = Math.abs(point.totalPnL);
      if (!isNaN(total) && total > maxAbsValue) {
        maxAbsValue = total;
      }

      // Check Individual Strategy PnL
      visibleStrategies.forEach(s => {
        const val = Math.abs(point[s.id]);
        if (typeof val === 'number' && !isNaN(val) && val > maxAbsValue) {
          maxAbsValue = val;
        }

        // Also check individual legs if they are visible
        if (s.showLegs) {
          s.legs.forEach(leg => {
            const legVal = Math.abs(point[`${s.id}_${leg.id}`]);
            if (typeof legVal === 'number' && !isNaN(legVal) && legVal > maxAbsValue) {
              maxAbsValue = legVal;
            }
          });
        }
      });
    });

    // Reduced padding from 10% to 5% for tighter fit
    // Dynamic minimum: 20% of maxAbsValue or at least 10
    let limit = Math.max(maxAbsValue * 1.05, Math.max(maxAbsValue * 0.2, 10));
    if (!isFinite(limit)) limit = 1000;

    return [-limit, limit];
  }, [data, visibleStrategies]);

  // Collect strike prices to display
  const strikePrices = useMemo(() => {
    if (!showAllStrikes) return [];

    const strikes: Array<{ price: number; color: string; strategyName: string }> = [];
    strategies.forEach(strategy => {
      if (strategy.isVisible && strategy.showStrikes) {
        strategy.legs.forEach(leg => {
          strikes.push({
            price: leg.strike,
            color: strategy.color,
            strategyName: strategy.name
          });
        });
      }
    });
    return strikes;
  }, [strategies, showAllStrikes]);

  // Calculate breakeven points (where totalPnL crosses 0)
  const breakevenPoints = useMemo(() => {
    if (!showBreakeven || data.length < 2) return [];

    const points: number[] = [];
    for (let i = 0; i < data.length - 1; i++) {
      const current = data[i];
      const next = data[i + 1];

      // Check if totalPnL crosses zero between these two points
      if ((current.totalPnL <= 0 && next.totalPnL >= 0) || (current.totalPnL >= 0 && next.totalPnL <= 0)) {
        // Linear interpolation to find exact breakeven price
        const ratio = Math.abs(current.totalPnL) / (Math.abs(current.totalPnL) + Math.abs(next.totalPnL));
        const breakevenPrice = current.price + ratio * (next.price - current.price);
        points.push(breakevenPrice);
      }
    }
    return points;
  }, [data, showBreakeven]);

  return (
    <div className="w-full h-full bg-slate-900 rounded-lg p-4 relative">
      <h2 className="text-slate-400 text-sm absolute top-4 left-4 z-10 font-mono tracking-wider">盈亏图 (PAYOFF DIAGRAM)</h2>

      {strategies.length === 0 ? (
        <div className="flex items-center justify-center h-full text-slate-600">
          添加策略以查看盈亏曲线
        </div>
      ) : (
        <ResponsiveContainer width="100%" height="100%" className="chart-animate">
          <LineChart
            key={animationKey}
            data={data}
            margin={CHART_MARGINS}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
            <XAxis
              dataKey="price"
              type="number"
              domain={[bounds.min, bounds.max]}
              stroke="#94a3b8"
              tick={AXIS_TICK_STYLE}
              label={X_AXIS_LABEL_STYLE}
              allowDataOverflow={false}
            />
            <YAxis
              stroke="#94a3b8"
              tick={AXIS_TICK_STYLE}
              tickFormatter={(val) => {
                // Format tick values: integers without decimals, others with appropriate precision
                const numVal = Number(val);
                if (Math.abs(numVal) < 0.01) return '$0';
                if (Number.isInteger(numVal)) return `$${numVal}`;
                return `$${numVal.toFixed(1)}`;
              }}
              domain={yDomain}
              allowDataOverflow={false}
              width={60}
              label={{ value: '盈亏 (P&L)', angle: -90, position: 'insideLeft', fill: '#94a3b8', offset: 10 }}
            />
            <Tooltip content={<CustomTooltip />} />

            <ReferenceLine y={0} stroke="#cbd5e1" strokeWidth={2} />

            {/* Strike Price Reference Lines */}
            {strikePrices.map((strike, index) => (
              <ReferenceLine
                key={`strike-${index}-${strike.price}`}
                x={strike.price}
                stroke={strike.color}
                strokeDasharray="5 5"
                strokeWidth={1.5}
                opacity={0.6}
                label={{
                  value: `K=$${strike.price}`,
                  position: 'top',
                  fill: strike.color,
                  fontSize: 11,
                  fontWeight: 'bold'
                }}
              />
            ))}

            {/* Breakeven Points Reference Lines */}
            {breakevenPoints.map((bep, index) => (
              <ReferenceLine
                key={`bep-${index}-${bep}`}
                x={bep}
                stroke="#fbbf24"
                strokeDasharray="3 3"
                strokeWidth={2}
                opacity={0.8}
                label={{
                  value: `BEP: $${bep.toFixed(1)}`,
                  position: 'top',
                  fill: '#fbbf24',
                  fontSize: 11,
                  fontWeight: 'bold'
                }}
              />
            ))}

            {/* Render Strategy Curves */}
            {strategies.map((strategy) => (
              strategy.isVisible && (
                <React.Fragment key={strategy.id}>
                  {/* The main strategy curve */}
                  <Line
                    type="monotone"
                    dataKey={strategy.id}
                    name={strategy.name}
                    stroke={strategy.color}
                    strokeWidth={2}
                    dot={false}
                    activeDot={{ r: 6 }}
                    isAnimationActive={true}
                    animationDuration={800}
                    animationEasing="ease-in-out"
                  />

                  {/* The individual leg curves (ghost lines) */}
                  {strategy.showLegs && strategy.legs.map((leg) => (
                    <Line
                      key={`${strategy.id}_${leg.id}`}
                      type="monotone"
                      dataKey={`${strategy.id}_${leg.id}`}
                      name={`${leg.position === 'Long' ? '买' : '卖'}${leg.type === 'Call' ? '看涨' : '看跌'} ${leg.strike}`}
                      stroke={strategy.color}
                      strokeWidth={1}
                      strokeDasharray="5 5"
                      opacity={0.4}
                      dot={false}
                      activeDot={false}
                      isAnimationActive={true}
                      animationDuration={800}
                      animationEasing="ease-in-out"
                    />
                  ))}
                </React.Fragment>
              )
            ))}

            {/* Total Net Portfolio Curve - The "Sum" of everything */}
            {strategies.length > 1 && (
              <Line
                type="monotone"
                dataKey="totalPnL"
                name="总投资组合"
                stroke="#fff"
                strokeWidth={3}
                dot={false}
                isAnimationActive={true}
                animationDuration={800}
                animationEasing="ease-in-out"
              />
            )}

            <Legend wrapperStyle={{ paddingTop: '10px' }} />
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  );
};