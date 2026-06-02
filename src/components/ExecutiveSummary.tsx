import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { FileText, Target, Crosshair } from 'lucide-react';

export const ExecutiveSummary = () => {
  return (
    <Card className="col-span-1 lg:col-span-3 border-slate-200 dark:border-slate-800 shadow-sm mb-6 bg-gradient-to-br from-white to-slate-50 dark:from-slate-900 dark:to-slate-800/50 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 dark:bg-blue-900/10 rounded-bl-full -mr-16 -mt-16 opacity-30 pointer-events-none" />
      <CardHeader className="pb-2 border-b border-slate-100 dark:border-slate-800 flex flex-row items-center justify-between">
        <CardTitle className="text-lg font-medium flex items-center gap-2 text-slate-900 dark:text-white tracking-tight">
          <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          Executive Summary
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-5 grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
        <div>
          <h4 className="text-sm font-semibold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
            <Target className="w-4 h-4 text-slate-500 dark:text-slate-400" />
            What this forecast means
          </h4>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed space-y-2">
            This predictive model leverages historical business sales data to forecast future demand over the next 90 days. It successfully identifies recurring seasonality (such as weekend volume bumps) and broader sales trajectories across our major categories. By establishing expected upper and lower confidence bounds, the model provides a realistic window of anticipated revenue ($5.2k/day baseline, climbing towards $6k+ during peak periods).
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
            <Crosshair className="w-4 h-4 text-slate-500 dark:text-slate-400" />
            Strategic Business Planning
          </h4>
          <ul className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed space-y-2 list-disc pl-5">
            <li><strong>Inventory Management:</strong> Pre-order stock for high-velocity categories (like Electronics) before the anticipated demand surge to prevent costly stockouts.</li>
            <li><strong>Staffing Optimization:</strong> Align workforce schedules with the forecasted weekly seasonality, ensuring adequate coverage during high-traffic weekend periods to maximize conversion rates.</li>
            <li><strong>Cash Flow & Budgeting:</strong> Use the projected 30-day revenue forecast to confidently allocate marketing spend and plan capital expenditures during low-performing days.</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
};
