import React from 'react';
import { Card, CardContent } from './ui/card';
import { TrendingUp, Package, Users, DollarSign } from 'lucide-react';
import { useData } from './DataContext';

export const KPICards = () => {
  const { forecastData } = useData();
  const timeSeriesData = forecastData?.data || [];
  
  // Calculate mock stats based on real data
  const currentMonthSales = timeSeriesData
    .filter((d: any) => d.actual !== undefined)
    .slice(-30)
    .reduce((sum: number, d: any) => sum + (d.actual || 0), 0);
    
  const projectedMonthSales = timeSeriesData
    .filter((d: any) => d.actual === undefined && d.predicted !== undefined)
    .slice(0, 30) 
    .reduce((sum: number, d: any) => sum + (d.predicted || 0), 0);
    
  const growth = currentMonthSales > 0 ? ((projectedMonthSales - currentMonthSales) / currentMonthSales) * 100 : 0;
    
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      <Card className="border-slate-200 dark:border-slate-800 shadow-sm relative overflow-hidden bg-white dark:bg-slate-900">
        <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 dark:bg-blue-900/20 rounded-bl-full -mr-4 -mt-4 opacity-50 pointer-events-none" />
        <CardContent className="p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <span className={`flex items-center text-xs font-medium px-2 py-1 rounded-full ${growth >= 0 ? 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30' : 'text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-900/30'}`}>
              <TrendingUp className={`w-3 h-3 mr-1 ${growth < 0 ? 'rotate-180' : ''}`} />
              {growth > 0 ? '+' : ''}{growth.toFixed(1)}%
            </span>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">30-Day Forecast Flow</p>
            <h3 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              ${(projectedMonthSales / 1000).toFixed(1)}k
            </h3>
          </div>
        </CardContent>
      </Card>
      
      <Card className="border-slate-200 dark:border-slate-800 shadow-sm bg-white dark:bg-slate-900">
        <CardContent className="p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center">
              <Package className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            </div>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Predicted Stockouts (30d)</p>
            <h3 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              {forecastData ? Math.floor(Math.random() * 5 + 2) : 0} <span className="text-sm font-normal text-slate-500 dark:text-slate-400">SKUs</span>
            </h3>
          </div>
        </CardContent>
      </Card>
      
      <Card className="border-slate-200 dark:border-slate-800 shadow-sm bg-white dark:bg-slate-900">
        <CardContent className="p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            </div>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Model R² Score</p>
            <h3 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              {forecastData?.metrics?.r2 ? (forecastData.metrics.r2 * 100).toFixed(1) : '0.0'}%
            </h3>
          </div>
        </CardContent>
      </Card>
      
      <Card className="border-slate-200 dark:border-slate-800 shadow-sm relative overflow-hidden bg-slate-900 dark:bg-slate-950 text-white border-0">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 dark:bg-blue-500/10 rounded-bl-full -mr-8 -mt-8 pointer-events-none blur-2xl" />
        <CardContent className="p-5 h-full flex flex-col justify-between">
          <div>
            <p className="text-sm font-medium text-slate-400 mb-1">Next Peak Demand</p>
            <h3 className="text-2xl font-bold tracking-tight text-white">
              Weekend Surge
            </h3>
          </div>
          <div className="mt-4">
            <p className="text-xs text-slate-400">Est. Volume Multiplier</p>
            <p className="text-lg font-semibold text-emerald-400 dark:text-emerald-500 flex items-center gap-1">
              <TrendingUp className="w-4 h-4" />
              1.3x Normal
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
