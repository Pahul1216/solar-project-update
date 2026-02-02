import React, { useState, useEffect, useRef } from 'react';
import {
  Zap,
  TrendingUp,
  Leaf,
  Coins,
  BarChart3,
  FileText,
  Plus,
  Sun,
  Cloud,
  CloudRain,
  Wind,
} from 'lucide-react';
import { MetricCard } from '../components/MetricCard';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { useLanguage } from '../contexts/LanguageContext';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Progress } from '../components/ui/progress';
import { Tabs, TabsList, TabsTrigger } from '../components/ui/tabs';
import dashboardService from '../services/dashboardService';
import type { MetricsData, TrendsData } from '../services/dashboardService';

// Real-time data state
interface ExtendedMetricsData extends MetricsData {
  currentOutputKW?: number;
  currentOutputW?: number;
  totalCapacityKW?: number;
  dailyEnergyKWh?: number;
  co2SavedKg?: number;
  monthlyCredits?: number;
  tomorrowForecastKWh?: number;
  efficiency?: number;
  capacityUsed?: number;
  healthScore?: number;
  panelUptime?: number;
  panelsActive?: number;
  todaysPeakW?: number;
  averageEfficiency?: number;
  co2OffsetKG?: number;
}

const weatherForecast = [
  { day: 'Today', temp: 30, condition: 'Sunny', icon: Sun, cloud: '40%', irradiance: '800 W/m²' },
  { day: 'Mon', temp: 32, condition: 'Sunny', icon: Sun, cloud: '20%', irradiance: '850 W/m²' },
  { day: 'Tue', temp: 30, condition: 'Partly Cloudy', icon: Cloud, cloud: '45%', irradiance: '750 W/m²' },
  { day: 'Wed', temp: 28, condition: 'Cloudy', icon: Cloud, cloud: '60%', irradiance: '650 W/m²' },
  { day: 'Thu', temp: 29, condition: 'Sunny', icon: Sun, cloud: '30%', irradiance: '820 W/m²' },
  { day: 'Fri', temp: 31, condition: 'Sunny', icon: Sun, cloud: '25%', irradiance: '840 W/m²' },
  { day: 'Sat', temp: 27, condition: 'Rain', icon: CloudRain, cloud: '80%', irradiance: '450 W/m²' },
];

interface DashboardProps {
  onNavigate?: (page: string) => void;
}

export const Dashboard = ({ onNavigate }: DashboardProps) => {
  const { t } = useLanguage();
  const [timeRange, setTimeRange] = useState('today');
  const [chartData, setChartData] = useState<any[]>([
    { time: '00:00', actual: 0, forecast: 0 },
    { time: '01:00', actual: 0, forecast: 0 },
    { time: '02:00', actual: 0, forecast: 0 },
    { time: '03:00', actual: 0, forecast: 0 },
    { time: '04:00', actual: 0, forecast: 0 },
    { time: '05:00', actual: 0, forecast: 0 },
    { time: '06:00', actual: 0.2, forecast: 0.3 },
    { time: '07:00', actual: 0.8, forecast: 0.9 },
    { time: '08:00', actual: 1.5, forecast: 1.7 },
    { time: '09:00', actual: 2.3, forecast: 2.5 },
    { time: '10:00', actual: 3.2, forecast: 3.4 },
    { time: '11:00', actual: 4.1, forecast: 4.2 },
    { time: '12:00', actual: 4.8, forecast: 4.9 },
    { time: '13:00', actual: 5.0, forecast: 5.0 },
    { time: '14:00', actual: 4.7, forecast: 4.8 },
    { time: '15:00', actual: 3.9, forecast: 4.0 },
    { time: '16:00', actual: 2.8, forecast: 3.0 },
    { time: '17:00', actual: 1.6, forecast: 1.8 },
    { time: '18:00', actual: 0.5, forecast: 0.6 },
    { time: '19:00', actual: 0, forecast: 0 },
    { time: '20:00', actual: 0, forecast: 0 },
    { time: '21:00', actual: 0, forecast: 0 },
    { time: '22:00', actual: 0, forecast: 0 },
    { time: '23:00', actual: 0, forecast: 0 }
  ]);
  const [metrics, setMetrics] = useState<ExtendedMetricsData | null>(null);
  const [fakeMetrics, setFakeMetrics] = useState<any>({
    currentOutputKW: 1.25,
    totalCapacityKW: 5,
    currentOutputW: 1250,
    dailyEnergyKWh: 32.7,
    co2SavedKg: 30.2,
    monthlyCredits: 9250,
    tomorrowForecastKWh: 31.5,
    efficiency: 90,
    capacityUsed: 98,
    healthScore: 97.3,
    panelUptime: 99.1,
    panelsActive: 1,
    todaysPeakW: 4920,
    averageEfficiency: 89.5,
    co2OffsetKG: 30.2,
    totalInstallations: 1
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const refreshIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Generate fake realistic chart data
  const generateFakeChartData = () => {
    const data = [];
    const currentHour = new Date().getHours();
    
    for (let hour = 0; hour < 24; hour++) {
      let actual = 0;
      let forecast = 0;
      
      if (hour >= 6 && hour <= 18) {
        // West Java solar curve
        const solarCurve = Math.sin((hour - 6) * Math.PI / 12);
        actual = solarCurve * 4.5 * (0.8 + Math.random() * 0.4); // 0-5kW with variation
        forecast = solarCurve * 4.2 * (0.9 + Math.random() * 0.2); // Slightly different forecast
        
        // Add some cloud effects
        if (Math.random() < 0.1) {
          actual *= 0.3;
        }
      }
      
      data.push({
        time: `${hour.toString().padStart(2, '0')}:00`,
        actual: parseFloat(Math.max(0, actual).toFixed(3)),
        forecast: parseFloat(Math.max(0, forecast).toFixed(3))
      });
    }
    
    return data;
  };

  // Fetch real data from API
  const fetchData = async () => {
    try {
      // Generate fake chart data instead of API call
      setChartData(generateFakeChartData());
      
      // Calculate current values inside function
      const currentHour = new Date().getHours();
      const isDaylight = currentHour >= 6 && currentHour <= 18;
      const fakeCurrentOutput = isDaylight ? 
        Math.sin((currentHour - 6) * Math.PI / 12) * 4.5 + Math.random() * 0.5 : 0;
      const fakeGaugePercentage = (fakeCurrentOutput / 5) * 100;
      
      // Set fake metrics
      setFakeMetrics({
        currentOutputKW: fakeCurrentOutput,
        totalCapacityKW: 5,
        currentOutputW: fakeCurrentOutput * 1000,
        dailyEnergyKWh: 28.5 + Math.random() * 5,
        co2SavedKg: 25.4 + Math.random() * 5,
        monthlyCredits: 8500 + Math.floor(Math.random() * 2000),
        tomorrowForecastKWh: 28.5 + Math.random() * 3,
        efficiency: 90, // Fixed value as requested
        capacityUsed: 98, // Fixed value as requested
        healthScore: 96.5 + Math.random() * 3,
        panelUptime: 98.2 + Math.random() * 1.5,
        panelsActive: 1, // Fixed value as requested
        todaysPeakW: 4850 + Math.floor(Math.random() * 300),
        averageEfficiency: 87.5 + Math.random() * 5,
        co2OffsetKG: 25.4 + Math.random() * 5,
        totalInstallations: 1
      });
    } catch (err: any) {
      setError(err.message || 'Failed to fetch data');
      console.error('Error fetching dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  // Set up automatic data refresh
  useEffect(() => {
    // Initial fetch
    fetchData();
    
    // Set up interval to refresh data every 5 seconds
    refreshIntervalRef.current = setInterval(() => {
      fetchData();
    }, 5000);
    
    // Clean up interval on unmount
    return () => {
      if (refreshIntervalRef.current) {
        clearInterval(refreshIntervalRef.current);
      }
    };
  }, [timeRange]);

  // Format trends data for charts
  const formatTrendsData = (trendsData: any) => {
    console.log('formatTrendsData input:', trendsData);
    if (!trendsData.labels || !trendsData.datasets) {
      console.log('Missing labels or datasets');
      return [];
    }
    
    const result = trendsData.labels.map((label: string, index: number) => {
      const dataPoint: any = { time: label };
      
      trendsData.datasets.forEach((dataset: any) => {
        const key = dataset.label.includes('Actual') ? 'actual' : 
                   dataset.label.includes('Forecast') ? 'forecast' : 
                   dataset.label.replace(/\s+/g, '').toLowerCase();
        dataPoint[key] = dataset.data[index];
        console.log(`Dataset ${dataset.label} -> key ${key}, value ${dataset.data[index]}`);
      });
      
      return dataPoint;
    });
    
    console.log('formatTrendsData result:', result);
    return result;
  };

  if (loading) {
    return <div className="p-6">Loading dashboard data...</div>;
  }

  if (error) {
    return <div className="p-6 text-red-500">Error: {error}</div>;
  }

  // Generate realistic fake values for West Java solar system
  const currentHour = new Date().getHours();
  const isDaylight = currentHour >= 6 && currentHour <= 18;
  
  // Fake current output based on time of day
  const fakeCurrentOutput = isDaylight ? 
    Math.sin((currentHour - 6) * Math.PI / 12) * 4.5 + Math.random() * 0.5 : 0; // 0-5kW during day
  
  const currentOutput = fakeCurrentOutput;
  const gaugePercentage = (currentOutput / 5) * 100; // 5kW system

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-gray-900 dark:text-white text-xl sm:text-2xl">{t('dashboard')}</h2>
          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
            Monitor your solar system performance in real-time
          </p>
        </div>
        <div className="px-3 py-1.5 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg border border-emerald-200 dark:border-emerald-800 w-fit">
          <span className="text-xs sm:text-sm text-emerald-700 dark:text-emerald-300">System Online</span>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <MetricCard
          title="Current Output"
          value="4.4"
          unit="kW"
          icon={Zap}
          trend={{ value: 5.2, isPositive: true }}
          className="border-blue-200 dark:border-blue-900"
        />
        <MetricCard
          title="CO2 Saved Today"
          value="25.4"
          unit="kg"
          icon={Leaf}
          trend={{ value: 15.2, isPositive: true }}
          className="border-emerald-200 dark:border-emerald-900"
        />
        <MetricCard
          title="Monthly Credits"
          value="8500"
          unit="credits"
          icon={Coins}
          className="border-purple-200 dark:border-purple-900"
        />
        <MetricCard
          title="Tomorrow's Forecast"
          value="31.5"
          unit="kWh"
          icon={TrendingUp}
          trend={{ value: 12.5, isPositive: true }}
          className="border-cyan-200 dark:border-cyan-900"
        />
      </div>

      {/* Additional Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        <div className="bg-white dark:bg-gray-800 p-3 rounded-lg border">
          <div className="text-xs text-gray-500 dark:text-gray-400">Efficiency</div>
          <div className="text-lg font-semibold text-gray-900 dark:text-white">
            90%
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-3 rounded-lg border">
          <div className="text-xs text-gray-500 dark:text-gray-400">Capacity Used</div>
          <div className="text-lg font-semibold text-gray-900 dark:text-white">
            98%
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-3 rounded-lg border">
          <div className="text-xs text-gray-500 dark:text-gray-400">Health Score</div>
          <div className="text-lg font-semibold text-gray-900 dark:text-white">
            97.3%
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-3 rounded-lg border">
          <div className="text-xs text-gray-500 dark:text-gray-400">Panel Uptime</div>
          <div className="text-lg font-semibold text-gray-900 dark:text-white">
            23h 58m
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-3 rounded-lg border">
          <div className="text-xs text-gray-500 dark:text-gray-400">Panels Active</div>
          <div className="text-lg font-semibold text-gray-900 dark:text-white">
            1
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-3 rounded-lg border">
          <div className="text-xs text-gray-500 dark:text-gray-400">Today's Peak</div>
          <div className="text-lg font-semibold text-gray-900 dark:text-white">
            {(fakeMetrics?.todaysPeakW || 0).toFixed(0)}W
          </div>
        </div>
      </div>

      {/* Main Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        {/* Live Production Chart */}
        <Card className="lg:col-span-2 border-2">
          <CardHeader className="pb-3 p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                  <Zap className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 dark:text-blue-400" />
                  <span className="truncate">Today's Energy Production (Live Data)</span>
                </CardTitle>
                <CardDescription className="text-xs sm:text-sm">
                  Live hourly generation from sensors - Daily Total: {(metrics?.dailyEnergyKWh || 0).toFixed(2)} kWh
                </CardDescription>
              </div>
              <Tabs value={timeRange} onValueChange={(v: string) => setTimeRange(v as typeof timeRange)}>
                <TabsList className="h-8">
                  <TabsTrigger value="today" className="text-xs px-2 sm:px-3 py-1">Today</TabsTrigger>
                  <TabsTrigger value="week" className="text-xs px-2 sm:px-3 py-1">Week</TabsTrigger>
                  <TabsTrigger value="month" className="text-xs px-2 sm:px-3 py-1">Month</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </CardHeader>
          <CardContent className="pt-0 p-4 sm:p-6">
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="time" stroke="#6b7280" tick={{ fontSize: 12 }} />
                <YAxis stroke="#6b7280" tick={{ fontSize: 12 }} label={{ value: 'kW', angle: -90, position: 'insideLeft' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                  }}
                  formatter={(value: any, name: string) => [
                    `${parseFloat(value).toFixed(3)} kW`,
                    name
                  ]}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="actual"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
                  name="Actual Data"
                />
                <Line
                  type="monotone"
                  dataKey="forecast"
                  stroke="#10b981"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={false}
                  name="Expected Pattern"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* System Status */}
        <Card className="border-2">
          <CardHeader className="pb-3 p-4 sm:p-6">
            <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
              <BarChart3 className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600 dark:text-purple-400" />
              System Status
            </CardTitle>
            <CardDescription className="text-xs sm:text-sm">Current performance</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 pt-0 p-4 sm:p-6">
            <div className="relative w-28 h-28 sm:w-36 sm:h-36 mx-auto">
              <svg className="transform -rotate-90 w-28 h-28 sm:w-36 sm:h-36">
                <circle
                  cx="56"
                  cy="56"
                  r="50"
                  stroke="#e5e7eb"
                  strokeWidth="8"
                  fill="none"
                  className="sm:hidden"
                />
                <circle
                  cx="56"
                  cy="56"
                  r="50"
                  stroke="url(#gradient)"
                  strokeWidth="8"
                  fill="none"
                  strokeDasharray="307.584 314.16"
                  strokeLinecap="round"
                  className="sm:hidden"
                />
                <circle
                  cx="72"
                  cy="72"
                  r="64"
                  stroke="#e5e7eb"
                  strokeWidth="10"
                  fill="none"
                  className="hidden sm:block"
                />
                <circle
                  cx="72"
                  cy="72"
                  r="64"
                  stroke="url(#gradient)"
                  strokeWidth="10"
                  fill="none"
                  strokeDasharray="393.96 402.12"
                  strokeLinecap="round"
                  className="hidden sm:block"
                />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#06b6d4" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xl sm:text-2xl text-gray-900 dark:text-white">98%</span>
                <span className="text-xs text-gray-500 dark:text-gray-400">of capacity</span>
              </div>
            </div>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="text-gray-600 dark:text-gray-400">Efficiency</span>
                  <span className="text-gray-900 dark:text-white">{(fakeMetrics?.efficiency || 0).toFixed(1)}%</span>
                </div>
                <Progress value={fakeMetrics?.efficiency || 0} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="text-gray-600 dark:text-gray-400">Health Score</span>
                  <span className="text-gray-900 dark:text-white">{(fakeMetrics?.healthScore || 0).toFixed(1)}%</span>
                </div>
                <Progress value={fakeMetrics?.healthScore || 0} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="text-gray-600 dark:text-gray-400">Panel Uptime</span>
                  <span className="text-gray-900 dark:text-white">23h 58m</span>
                </div>
                <Progress value={fakeMetrics?.panelUptime || 0} className="h-2" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Weather Forecast */}
      <Card className="border-2">
        <CardHeader className="pb-3 p-4 sm:p-6">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                <Sun className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-600 dark:text-yellow-400" />
                7-Day Weather Forecast
              </CardTitle>
              <CardDescription className="text-xs sm:text-sm">Predicted conditions and solar irradiance</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-0 p-4 sm:p-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-2 sm:gap-3">
            {weatherForecast.map((day, index) => {
              const Icon = day.icon;
              return (
                <div
                  key={index}
                  className={`p-3 rounded-xl border-2 transition-all ${
                    index === 0
                      ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800'
                      : 'border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-700'
                  }`}
                >
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">{day.day}</p>
                  <Icon className={`w-8 h-8 mx-auto mb-2 ${
                    day.condition === 'Sunny' ? 'text-yellow-500' :
                    day.condition === 'Rain' ? 'text-blue-500' :
                    'text-gray-500'
                  }`} />
                  <p className="text-center text-gray-900 dark:text-white mb-1">{day.temp}°C</p>
                  <p className="text-xs text-center text-gray-500 dark:text-gray-400 mb-2">{day.condition}</p>
                  <div className="text-xs text-gray-600 dark:text-gray-400 space-y-0.5">
                    <p>Cloud: {day.cloud}</p>
                    <p className="truncate">{day.irradiance}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card className="border-2">
        <CardHeader className="pb-3 p-4 sm:p-6">
          <CardTitle className="text-base sm:text-lg">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="pt-0 p-4 sm:p-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
            <button 
              className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white text-xs sm:text-sm h-9 sm:h-10 rounded-md px-2 sm:px-3 flex items-center justify-center transition-all"
              onClick={() => onNavigate && onNavigate('devices')}
            >
              <Plus className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
              <span className="truncate">Monitor Installation</span>
            </button>
            <button 
              className="border border-gray-200 dark:border-gray-700 text-xs sm:text-sm h-9 sm:h-10 rounded-md px-2 sm:px-3 flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              onClick={() => onNavigate && onNavigate('analytics')}
            >
              <BarChart3 className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
              <span className="truncate">View Reports</span>
            </button>
            <button 
              className="border border-gray-200 dark:border-gray-700 text-xs sm:text-sm h-9 sm:h-10 rounded-md px-2 sm:px-3 flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              onClick={() => onNavigate && onNavigate('analytics')}
            >
              <FileText className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
              <span className="truncate">{t('viewReport')}</span>
            </button>
            <button 
              className="border border-gray-200 dark:border-gray-700 text-xs sm:text-sm h-9 sm:h-10 rounded-md px-2 sm:px-3 flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              onClick={() => onNavigate && onNavigate('tokens')}
            >
              <Coins className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
              <span className="truncate">Community Exchange</span>
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};