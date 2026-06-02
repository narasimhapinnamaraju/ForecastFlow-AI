import { SalesDataPoint, CategoryData, RegionalData, ModelMetrics, BusinessInsight } from './types';
import { addDays, format, subDays } from 'date-fns';

const today = new Date();

export const generateTimeSeriesData = (): SalesDataPoint[] => {
  const data: SalesDataPoint[] = [];
  // 6 months of historical data
  for (let i = 180; i >= 0; i--) {
    const d = subDays(today, i);
    const dateStr = format(d, 'MMM dd');
    const base = 5000 + Math.sin(i / 10) * 1000 + (Math.random() * 500 - 250);
    // Introduce seasonality (e.g., weekend bumps)
    const isWeekend = d.getDay() === 0 || d.getDay() === 6;
    const actual = Math.max(0, base + (isWeekend ? 1500 : 0));
    
    data.push({
      date: dateStr,
      actual: Math.round(actual),
      predicted: Math.round(actual + (Math.random() * 400 - 200)),
    });
  }

  // 3 months of forecasted data
  for (let i = 1; i <= 90; i++) {
    const d = addDays(today, i);
    const dateStr = format(d, 'MMM dd');
    const base = 5200 + Math.sin((180 + i) / 10) * 1000;
    const isWeekend = d.getDay() === 0 || d.getDay() === 6;
    const predicted = Math.max(0, base + (isWeekend ? 1600 : 0));

    data.push({
      date: dateStr,
      predicted: Math.round(predicted),
      lowerBound: Math.round(predicted * 0.85),
      upperBound: Math.round(predicted * 1.15),
    });
  }

  return data;
};

export const timeSeriesData = generateTimeSeriesData();

export const categoryData: CategoryData[] = [
  { category: 'Electronics', sales: 125000, growth: 12.5 },
  { category: 'Furniture', sales: 85000, growth: -2.3 },
  { category: 'Office Supplies', sales: 64000, growth: 5.1 },
  { category: 'Apparel', sales: 42000, growth: 18.2 },
];

export const regionalData: RegionalData[] = [
  { region: 'North America', sales: 250000, profit: 45000 },
  { region: 'Europe', sales: 180000, profit: 32000 },
  { region: 'Asia Pacific', sales: 120000, profit: 18000 },
  { region: 'Latin America', sales: 65000, profit: 8500 },
];

export const models: ModelMetrics[] = [
  { name: 'XGBoost', mae: 125.4, rmse: 184.2, r2: 0.92, mape: 4.2 },
  { name: 'Prophet', mae: 142.1, rmse: 201.5, r2: 0.88, mape: 5.1 },
  { name: 'SARIMA', mae: 156.8, rmse: 218.4, r2: 0.85, mape: 5.8 },
  { name: 'Random Forest', mae: 168.3, rmse: 232.1, r2: 0.81, mape: 6.4 },
];

export const insights: BusinessInsight[] = [
  {
    id: '1',
    type: 'positive',
    title: 'Upcoming Demand Surge expected in Electronics',
    description: 'Based on historical Q3 trends, expect a 22% increase in Electronics sales over the next 45 days. Suggest increasing inventory for high-velocity SKUs.'
  },
  {
    id: '2',
    type: 'negative',
    title: 'Potential Stock Shortage: Office Furniture',
    description: 'Current run rate exceeds forecasted supply for ergonomic chairs. We predict a stockout in 14 days if replenishment orders are not expedited.'
  },
  {
    id: '3',
    type: 'neutral',
    title: 'Weekend Staffing Optimization',
    description: 'Model indicates consistent 30% higher foot traffic on weekends. Recommend adjusting staff scheduling to match this recurring seasonal pattern.'
  },
  {
    id: '4',
    type: 'info',
    title: 'XGBoost Model Retrained',
    description: 'The primary forecasting model was automatically retrained on recent data, dropping MAPE from 4.8% to 4.2%.'
  }
];
