export enum OptionType {
  Call = 'Call',
  Put = 'Put'
}

export enum PositionType {
  Long = 'Long', // Buy
  Short = 'Short' // Sell
}

export interface OptionLeg {
  id: string;
  type: OptionType;
  position: PositionType;
  strike: number;
  premium: number;
  quantity: number;
}

export interface Strategy {
  id: string;
  name: string;
  color: string;
  legs: OptionLeg[];
  isVisible: boolean; // Is the strategy's total curve visible?
  showLegs: boolean; // Are the individual leg curves visible?
  showStrikes?: boolean; // Are the strike price reference lines visible?
}

export interface ChartDataPoint {
  price: number;
  totalPnL: number;
  [key: string]: number; // Dynamic keys for individual strategies and legs
}

export interface ChartBounds {
  min: number;
  max: number;
}