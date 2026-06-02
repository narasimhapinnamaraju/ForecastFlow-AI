import React, { useState } from 'react';
import { 
  LineChart, Line, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, ComposedChart 
} from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { cn } from '../lib/utils';
import { useData } from './DataContext';
import { BarChart2, LineChart as LineChartIcon, Download, ImageIcon } from 'lucide-react';
import { toPng } from 'html-to-image';

export const MainChart = () => {
  const [timeRange, setTimeRange] = useState<'30d' | '90d' | '180d' | 'all'>('90d');
  const [chartType, setChartType] = useState<'line' | 'bar'>('line');
  const { forecastData } = useData();
  const timeSeriesData = forecastData?.data || [];

  // Filter data based on time range
  const filteredData = React.useMemo(() => {
    if (!timeSeriesData.length) return [];
    if (timeRange === 'all') return timeSeriesData;
    
    // Find the boundary between historical and forecasted data
    const todayIndex = timeSeriesData.findIndex((d: any) => d.actual !== undefined && d.predicted !== undefined && timeSeriesData[timeSeriesData.indexOf(d) + 1]?.actual === undefined);
    
    // Default to the middle if something goes wrong
    const boundary = todayIndex > -1 ? todayIndex : Math.floor(timeSeriesData.length / 2);
    
    let daysToInclude = 90;
    if (timeRange === '30d') daysToInclude = 30;
    if (timeRange === '180d') daysToInclude = 180;
    
    // include parts of past and some of future
    const startIndex = Math.max(0, boundary - daysToInclude);
    const endIndex = Math.min(timeSeriesData.length, boundary + Math.min(60, daysToInclude));
    
    return timeSeriesData.slice(startIndex, endIndex);
  }, [timeRange, timeSeriesData]);

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-slate-800 p-3 border border-slate-200 dark:border-slate-700 rounded-lg shadow-lg filter drop-shadow-sm min-w-[150px]">
          <p className="font-semibold text-slate-900 dark:text-white mb-2">{label}</p>
          {payload.map((entry: any, index: number) => (
            <div key={index} className="flex justify-between items-center text-sm py-1">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
                <span className="text-slate-600 dark:text-slate-300 capitalize">
                  {entry.name === 'actual' ? 'Actual Sales' : entry.name === 'predicted' ? 'Forecast' : entry.name}
                </span>
              </div>
              <span className="font-medium ml-4 text-slate-900 dark:text-white">
                ${entry.value?.toLocaleString()}
              </span>
            </div>
          ))}
          {/* Render bounds if present and this is a forecasted point */}
          {payload[0]?.payload?.lowerBound !== undefined && (
            <div className="mt-2 pt-2 border-t border-slate-100 dark:border-slate-700 text-xs text-slate-500 dark:text-slate-400 flex flex-col gap-1">
              <div className="flex justify-between">
                <span>Upper Bound (95% CI):</span>
                <span>${Math.round(payload[0].payload.upperBound).toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Lower Bound (95% CI):</span>
                <span>${Math.round(payload[0].payload.lowerBound).toLocaleString()}</span>
              </div>
            </div>
          )}
        </div>
      );
    }
    return null;
  };

  const handleDownloadImage = async () => {
    const chartElement = document.getElementById('main-chart-container');
    if (chartElement) {
      // Small timeout to ensure rendering
      setTimeout(async () => {
        try {
          const dataUrl = await toPng(chartElement, {
            backgroundColor: document.documentElement.classList.contains('dark') ? '#0f172a' : '#ffffff',
            pixelRatio: 2
          });
          const link = document.createElement('a');
          link.download = 'Forecast_Chart.png';
          link.href = dataUrl;
          link.click();
        } catch (err) {
          console.error("Failed to generate image", err);
        }
      }, 100);
    }
  };

  return (
    <Card className="col-span-1 border-slate-200 dark:border-slate-800 shadow-sm bg-white dark:bg-slate-900">
      <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800 gap-4">
        <div className="space-y-1 z-10 relative">
          <CardTitle className="text-xl font-medium tracking-tight text-slate-900 dark:text-white">Sales Forecast</CardTitle>
          <CardDescription className="text-slate-500 dark:text-slate-400">Historical performance vs Machine Learning predictions</CardDescription>
        </div>
        
        <div className="flex flex-wrap items-center gap-2 z-10 relative">
          <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-md">
            <button
              onClick={() => setChartType('line')}
              className={cn("p-1.5 rounded-sm transition-all text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white", chartType === 'line' && "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm")}
              title="Line Chart"
            >
              <LineChartIcon className="w-4 h-4" />
            </button>
            <button
              onClick={() => setChartType('bar')}
              className={cn("p-1.5 rounded-sm transition-all text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white", chartType === 'bar' && "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm")}
              title="Bar Chart"
            >
              <BarChart2 className="w-4 h-4" />
            </button>
          </div>
          
          <div className="w-px h-6 bg-slate-200 dark:bg-slate-700 mx-1 hidden sm:block"></div>
          
          <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-md">
            {(['30d', '90d', '180d', 'all'] as const).map((r) => (
              <button
                key={r}
                onClick={() => setTimeRange(r)}
                className={cn(
                  "px-3 py-1 text-xs font-medium rounded-sm transition-all",
                  timeRange === r 
                    ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm" 
                    : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                )}
              >
                {r.toUpperCase()}
              </button>
            ))}
          </div>

          <button
            onClick={handleDownloadImage}
            className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 rounded-md hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors ml-auto sm:ml-2"
            title="Download Graph as Image"
          >
            <ImageIcon className="w-3.5 h-3.5" />
            <span>Save Image</span>
          </button>
        </div>
      </CardHeader>
      <CardContent className="pt-6 relative">
        <div id="main-chart-container" className="h-[350px] w-full p-2 rounded-xl bg-white dark:bg-slate-900">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart
              data={filteredData}
              margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
            >
              <defs>
                <linearGradient id="colorForecast" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorForecastDark" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" className="dark:stroke-slate-800" />
              <XAxis 
                dataKey="date" 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748b', fontSize: 12 }}
                minTickGap={30}
              />
              <YAxis 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748b', fontSize: 12 }}
                tickFormatter={(value) => `$${value / 1000}k`}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#cbd5e1', strokeWidth: 1, strokeDasharray: '4 4' }} />
              <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ fontSize: '14px', paddingBottom: '20px' }} />
              
              {chartType === 'line' ? (
                <>
                  <Area 
                    type="monotone" 
                    dataKey="upperBound" 
                    stroke="none" 
                    fill="url(#colorForecast)" 
                    className="dark:fill-[url(#colorForecastDark)]"
                    legendType="none"
                    tooltipType="none"
                  />
                  <Area 
                    type="monotone" 
                    dataKey="lowerBound" 
                    stroke="none" 
                    fill="#ffffff" 
                    className="dark:fill-slate-900 transition-colors"
                    legendType="none"
                    tooltipType="none"
                  />

                  <Line 
                    type="monotone" 
                    dataKey="actual" 
                    name="Historical"
                    stroke="#0f172a" 
                    className="dark:stroke-slate-300"
                    strokeWidth={2}
                    dot={false}
                    activeDot={{ r: 4, strokeWidth: 0, fill: '#0f172a' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="predicted" 
                    name="Forecast"
                    stroke="#3b82f6" 
                    strokeWidth={2}
                    strokeDasharray="4 4"
                    dot={false}
                    activeDot={{ r: 4, strokeWidth: 0, fill: '#3b82f6' }}
                  />
                </>
              ) : (
                <>
                  <Bar dataKey="actual" name="Historical" fill="#0f172a" radius={[4, 4, 0, 0]} className="dark:fill-slate-300" />
                  <Bar dataKey="predicted" name="Forecast" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                </>
              )}
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};
