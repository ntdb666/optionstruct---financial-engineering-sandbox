import { OptionLeg, OptionType, PositionType, Strategy, ChartDataPoint, ChartBounds } from '../types';

/**
 * Calculates the P&L of a single option leg at a specific underlying price at expiration.
 */
export const calculateLegPnL = (leg: OptionLeg, priceAtExpiration: number): number => {
  let intrinsicValue = 0;

  if (leg.type === OptionType.Call) {
    intrinsicValue = Math.max(0, priceAtExpiration - leg.strike);
  } else {
    intrinsicValue = Math.max(0, leg.strike - priceAtExpiration);
  }

  // Cost basis (premium paid or received)
  // If Long: We pay premium (-). PnL = Intrinsic - Premium
  // If Short: We receive premium (+). PnL = Premium - Intrinsic

  const cost = leg.premium;
  let pnlPerUnit = 0;

  if (leg.position === PositionType.Long) {
    pnlPerUnit = intrinsicValue - cost;
  } else {
    pnlPerUnit = cost - intrinsicValue;
  }

  return pnlPerUnit * leg.quantity;
};

/**
 * Calculates the total P&L for a strategy at a specific price.
 */
export const calculateStrategyPnL = (strategy: Strategy, priceAtExpiration: number): number => {
  return strategy.legs.reduce((acc, leg) => acc + calculateLegPnL(leg, priceAtExpiration), 0);
};

/**
 * Determines the X-axis range for the chart based on all active strikes.
 */
export const calculateChartBounds = (strategies: Strategy[]): ChartBounds => {
  const allStrikes = strategies.flatMap(s => s.legs.map(l => l.strike));

  if (allStrikes.length === 0) {
    return { min: 80, max: 120 }; // Default if empty
  }

  const minStrike = Math.min(...allStrikes);
  const maxStrike = Math.max(...allStrikes);
  const spread = maxStrike - minStrike || 20; // Default spread if only one strike

  // Reduced padding from 50% to 30% for tighter, more focused display
  return {
    min: Math.max(0, Math.floor(minStrike - spread * 0.3)),
    max: Math.ceil(maxStrike + spread * 0.3)
  };
};

/**
 * Generates the data array for the Recharts graph.
 * Increased steps to 200 for smoother curves, especially around strike prices.
 */
export const generateChartData = (strategies: Strategy[], bounds: ChartBounds, steps = 200): ChartDataPoint[] => {
  const data: ChartDataPoint[] = [];
  const stepSize = (bounds.max - bounds.min) / steps;

  for (let i = 0; i <= steps; i++) {
    const price = Number((bounds.min + i * stepSize).toFixed(2));
    const point: ChartDataPoint = { price, totalPnL: 0 };

    let totalPnL = 0;

    strategies.forEach(strategy => {
      if (!strategy.isVisible) return;

      const stratPnL = calculateStrategyPnL(strategy, price);
      point[strategy.id] = stratPnL; // For the strategy's aggregate line
      totalPnL += stratPnL;

      // If specific legs are requested to be shown
      if (strategy.showLegs) {
        strategy.legs.forEach(leg => {
          point[`${strategy.id}_${leg.id}`] = calculateLegPnL(leg, price);
        });
      }
    });

    point.totalPnL = totalPnL;
    data.push(point);
  }

  return data;
};