import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Brain, CheckCircle2 } from 'lucide-react';
import { useData } from './DataContext';

export const ModelMetricsPanel = () => {
  const { forecastData } = useData();
  const metrics = forecastData?.metrics || { mape: 0, r2: 0, mae: 0, rmse: 0 };

  return (
    <Card className="h-full border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
      <CardHeader className="pb-3 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-medium flex items-center gap-2 dark:text-white">
            <Brain className="w-4 h-4 text-slate-500 dark:text-slate-400" />
            Model Evaluation
          </CardTitle>
          <span className="px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-xs font-medium flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" />
            Active
          </span>
        </div>
      </CardHeader>
      <CardContent className="pt-4">
        <div className="mb-6">
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">Primary Model</p>
          <p className="text-lg font-semibold text-slate-900 dark:text-white">Hybrid Linear + Seasonal Decomposition</p>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium tracking-wider">MAPE</p>
            <p className="text-xl font-semibold text-blue-600 dark:text-blue-400">{metrics.mape?.toFixed(2) || '0.00'}%</p>
            <p className="text-xs text-slate-400 dark:text-slate-500">Mean Absolute % Error</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium tracking-wider">R² SCORE</p>
            <p className="text-xl font-semibold text-slate-900 dark:text-white">{metrics.r2?.toFixed(3) || '0.000'}</p>
            <p className="text-xs text-slate-400 dark:text-slate-500">Coefficient of Determination</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium tracking-wider">MAE</p>
            <p className="text-xl font-semibold text-slate-700 dark:text-slate-300">{metrics.mae?.toFixed(1) || '0.0'}</p>
            <p className="text-xs text-slate-400 dark:text-slate-500">Mean Absolute Error</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium tracking-wider">RMSE</p>
            <p className="text-xl font-semibold text-slate-700 dark:text-slate-300">{metrics.rmse?.toFixed(1) || '0.0'}</p>
            <p className="text-xs text-slate-400 dark:text-slate-500">Root Mean Squared Error</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
