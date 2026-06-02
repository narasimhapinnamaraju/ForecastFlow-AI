// Types for the forecasting dashboard

export interface SalesDataPoint {
  date: string;
  actual?: number;
  predicted?: number;
  lowerBound?: number;
  upperBound?: number;
}

export interface CategoryData {
  category: string;
  sales: number;
  growth: number;
}

export interface RegionalData {
  region: string;
  sales: number;
  profit: number;
}

export interface ModelMetrics {
  mae: number;
  rmse: number;
  r2: number;
  mape: number;
  name: string;
}

export interface BusinessInsight {
  id: string;
  type: 'positive' | 'negative' | 'neutral' | 'info';
  title: string;
  description: string;
}
