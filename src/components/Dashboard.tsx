import React, { useEffect, useState } from 'react';
import { MainChart } from './MainChart';
import { KPICards } from './KPICards';
import { ModelMetricsPanel as MetricsPanel } from './MetricsPanel';
import { InsightsPanel } from './InsightsPanel';
import { CategoryBreakdown } from './CategoryBreakdown';
import { ExecutiveSummary } from './ExecutiveSummary';
import { LayoutDashboard, Download, Search, Bell, Moon, Sun, Upload, Loader2, AlertCircle } from 'lucide-react';
import { fetchForecast, fetchInsights, uploadDataset } from '../api';
import { cn } from '../lib/utils';
import { DataProvider } from './DataContext';

export const Dashboard = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [forecastData, setForecastData] = useState<any>(null);
  const [insights, setInsights] = useState<any[]>([]);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      const [forecastRes, insightsRes] = await Promise.all([
        fetchForecast(),
        fetchInsights()
      ]);
      setForecastData(forecastRes);
      setInsights(insightsRes);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      try {
        setLoading(true);
        await uploadDataset(e.target.files[0]);
        await loadData(); // Reload the data
      } catch (err: any) {
        setError(err.message);
        setLoading(false);
      }
    }
  };

  const handleExport = () => {
    if (!forecastData || !forecastData.data) return;
    
    const csvRows = [];
    // Headers
    csvRows.push('Date,ActualSales,PredictedSales,LowerBound,UpperBound');
    
    // Rows
    for (const row of forecastData.data) {
      csvRows.push(`${row.date},${row.actual || ''},${row.predicted || ''},${row.lowerBound || ''},${row.upperBound || ''}`);
    }
    
    const csvString = csvRows.join('\n');
    const blob = new Blob([csvString], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'forecast_report.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (loading && !forecastData) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center font-sans text-slate-800 dark:text-slate-200">
        <Loader2 className="w-12 h-12 text-blue-600 animate-spin mb-4" />
        <h2 className="text-xl font-semibold">Training ML Models...</h2>
        <p className="text-slate-500 dark:text-slate-400 mt-2">Processing dataset and generating forecasts</p>
      </div>
    );
  }

  return (
    <DataProvider value={{ forecastData, insights, loading, error }}>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col font-sans transition-colors duration-200">
        {/* Top Navbar */}
        <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-6 sticky top-0 z-50 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
              <LayoutDashboard className="w-4 h-4" />
            </div>
            <h1 className="text-lg font-semibold tracking-tight text-slate-900 dark:text-white">ForecastFlow AI</h1>
            <span className="ml-2 px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 text-xs font-medium border border-slate-200 dark:border-slate-700">Production</span>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <div className="h-8 w-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center font-semibold text-slate-600 dark:text-slate-300 text-sm overflow-hidden border border-slate-300 dark:border-slate-600">
              JD
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-grow p-6 md:p-8 max-w-7xl mx-auto w-full">
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Demand Intelligence</h2>
              <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Predictive machine learning models providing active business recommendations.</p>
            </div>
            
            <div className="flex items-center gap-3">
              <button 
                onClick={handleExport}
                className="px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-sm font-medium rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center gap-2 shadow-sm"
              >
                <Download className="w-4 h-4" />
                Export Report
              </button>
              <label className="px-4 py-2 bg-blue-600 border border-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2 shadow-sm shadow-blue-600/20 cursor-pointer">
                <Upload className="w-4 h-4" />
                Upload Dataset
                <input type="file" accept=".csv" className="hidden" onChange={handleFileUpload} />
              </label>
            </div>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-rose-50 dark:bg-rose-900/20 border border-rose-200 dark:border-rose-800 rounded-lg flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 mt-0.5" />
              <div>
                <h4 className="font-semibold text-rose-800 dark:text-rose-300">Error processing data</h4>
                <p className="text-sm text-rose-600 dark:text-rose-400">{error}</p>
              </div>
            </div>
          )}

          <ExecutiveSummary />

          <KPICards />
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            <div className="lg:col-span-2 flex flex-col">
              <MainChart />
            </div>
            <div className="flex flex-col">
              <InsightsPanel />
            </div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-12">
            <MetricsPanel />
            <CategoryBreakdown />
          </div>

        </main>
      </div>
    </DataProvider>
  );
};
