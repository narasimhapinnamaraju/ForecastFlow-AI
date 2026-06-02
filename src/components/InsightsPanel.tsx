import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { TrendingUp, TrendingDown, Info, AlertTriangle, Lightbulb } from 'lucide-react';
import { useData } from './DataContext';
import { BusinessInsight } from '../types';

const InsightIcon = ({ type }: { type: BusinessInsight['type'] }) => {
  switch (type) {
    case 'positive':
      return <TrendingUp className="w-5 h-5 text-emerald-500" />;
    case 'negative':
      return <AlertTriangle className="w-5 h-5 text-amber-500" />;
    case 'info':
      return <Info className="w-5 h-5 text-blue-500" />;
    case 'neutral':
      return <TrendingDown className="w-5 h-5 text-slate-400" />;
    default:
      return <Lightbulb className="w-5 h-5 text-slate-500" />;
  }
};

export const InsightsPanel = () => {
  const { insights } = useData();

  return (
    <Card className="col-span-1 border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col h-[400px] bg-white dark:bg-slate-900">
      <CardHeader className="bg-slate-50/50 dark:bg-slate-800/50 pb-4 border-b border-slate-100 dark:border-slate-800 flex-shrink-0">
        <CardTitle className="text-base font-medium flex items-center justify-between dark:text-white">
          <div className="flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-amber-500" />
            AI Business Insights
          </div>
          <span className="bg-white dark:bg-slate-800 px-2 py-0.5 rounded text-xs text-slate-500 dark:text-slate-400 font-medium border border-slate-200 dark:border-slate-700 shadow-sm">
            Live Analysis
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0 overflow-y-auto flex-grow">
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {(insights || []).map((insight: any) => (
            <div key={insight.id} className="p-5 flex gap-4 hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors">
              <div className="mt-0.5 flex-shrink-0">
                <InsightIcon type={insight.type} />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-slate-900 dark:text-white mb-1 leading-snug">
                  {insight.title}
                </h4>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                  {insight.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
