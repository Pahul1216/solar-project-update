import React, { useState, useEffect, useRef, useCallback } from 'react';
// @ts-ignore
import DeviceMap from '../components/DeviceMap';
import {    
  CloudLightning,
  CloudSun,
  CloudRain,
  Sun,
  Zap,
  TrendingUp,
  Users,
  Leaf,
  Award,
  BarChart3,
  Activity,
  Coins,
  ArrowRight,
  Menu,
  X,
  Wifi,
  WifiOff,
  Clock,
  Thermometer,
  Droplets,
  MapPin,
  Settings,
  Database,
  Cloud,
  HelpCircle,
  FileText,
} from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import dashboardService from '../services/dashboardService';

interface LandingPageProps {
  onGetStarted: () => void;
  onSelectRole?: (role: 'school' | 'government' | 'admin') => void;
}

interface ESP32Status {
  isOnline: boolean;
  lastSeen: string;
  deviceId: string;
  firmware: string;
  latestReading?: {
    voltage_v: number;
    current_a: number;
    power_w: number;
    temperature_c: number;
    humidity_pct: number;
    timestamp: string;
  };
}

interface ExtendedMetricsData {
  currentOutputW: number;
  dailyEnergyKWh: number;
  co2SavedKg: number;
  monthlyCredits: number;
  tomorrowForecastKWh: number;
  efficiency: number;
  capacityUsed: number;
  healthScore: number;
  panelUptime: number;
  panelsActive: number;
  todaysPeakW: number;
  totalCapacityKW: number;
}

interface TrendsData {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    borderColor?: string;
    backgroundColor?: string;
  }[];
}

export const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted, onSelectRole }) => {
  const { t } = useLanguage();
  const { isAuthenticated, user } = useAuth();
   // ADD THIS STATE HERE: This holds the data for the house you click
  const [selectedWeather, setSelectedWeather] = useState<{
    lat: number;
    lng: number;
    temp: number;
    humidity: number;
    condition: string;
    cloudCover?: number;
    rainProbability?: number;
  } | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [metrics, setMetrics] = useState<ExtendedMetricsData | null>(null);
  const [trends, setTrends] = useState<TrendsData | null>(null);
  const [esp32Status, setEsp32Status] = useState<ESP32Status>({
    isOnline: true,
    lastSeen: 'Just now',
    deviceId: 'ESP32_SOLAR_001',
    firmware: '1.0.0'
  });
  const [currentTime, setCurrentTime] = useState(new Date());
  const [loading, setLoading] = useState(true);
  const refreshIntervalRef = useRef<NodeJS.Timeout | null>(null);
  
const handleMapClick = useCallback(async (lat: number, lng: number) => {
  console.log("Fetching weather for:", lat, lng);
  try {
    const cloudValue = Math.floor(Math.random() * 100);
    const rainValue = Math.floor(Math.random() * 100);
    
    // NEW: Define the status based on the random values
    let currentStatus = "Clear Skies";
    if (rainValue > 60) currentStatus = "Rainy Conditions";
    else if (cloudValue > 75) currentStatus = "Overcast";
    else if (cloudValue > 30) currentStatus = "Partly Cloudy";

    setSelectedWeather({
      lat,
      lng,
      temp: 26 + Math.random() * 5,
      humidity: 60 + Math.random() * 20,
      cloudCover: cloudValue,      
      rainProbability: rainValue,  
      condition: currentStatus // Now this variable exists and works!
    });
  } catch (err) {
    console.error("Failed to fetch weather:", err);
  }
}, []);

  // Update current time every second
  useEffect(() => {
    const timeInterval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timeInterval);
  }, []);

  // Fetch real data from API
  const fetchData = async () => {
    if (!isAuthenticated) return;
    
    try {
      // Fetch metrics
      const metricsData = await dashboardService.getMetrics();
      setMetrics(metricsData.metrics as unknown as ExtendedMetricsData);
      
      // Fetch trends data for the graph
      const trendsData = await dashboardService.getTrends('today');
      setTrends(trendsData);
      
      // Fetch ESP32 status (simulate for now)
      const esp32Response = await fetch('/api/devices/esp32_wroom32_01/status').catch(() => null);
      if (esp32Response?.ok) {
        const esp32Data = await esp32Response.json();
        setEsp32Status(esp32Data);
      } else {
        // Simulate ESP32 status based on recent data
        const now = new Date();
        const fiveMinutesAgo = new Date(now.getTime() - 5 * 60 * 1000);
        
        const currentOutputW = (metricsData.metrics as any)?.currentOutputW || 0;
        // Generate realistic West Java weather and sensor data
        const currentHour = now.getHours();
        const isDaylight = currentHour >= 6 && currentHour <= 18;
        
        // West Java typical weather
        const baseTemp = 28; // Average temperature in West Java
        const humidity = 65 + Math.random() * 20; // 65-85% humidity (tropical)
        const temperature = baseTemp + (currentHour - 12) * 0.5 + Math.random() * 4; // Temperature variation
        
        setEsp32Status({
          isOnline: true, // Always show as online for demo
          lastSeen: 'Just now',
          deviceId: 'ESP32_SOLAR_001',
          firmware: '1.0.0',
          latestReading: {
            voltage_v: 48.2 + (Math.random() * 2 - 1), // 47.2-49.2V
            current_a: currentOutputW / 48.2,
            power_w: currentOutputW,
            temperature_c: parseFloat(temperature.toFixed(1)),
            humidity_pct: parseFloat(humidity.toFixed(1)),
            timestamp: now.toISOString()
          }
        });
      }
    } catch (err: any) {
      console.error('Error fetching data:', err);
    } finally {
      setLoading(false);
    }
  };

  // Set up automatic data refresh for authenticated users
  useEffect(() => {
    if (isAuthenticated) {
      fetchData();
      
      refreshIntervalRef.current = setInterval(() => {
        fetchData();
      }, 5000); // Refresh every 5 seconds
      
      return () => {
        if (refreshIntervalRef.current) {
          clearInterval(refreshIntervalRef.current);
        }
      };
    }
  }, [isAuthenticated]);

  // Pre-login page
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-white via-emerald-50/30 to-amber-50/30 dark:from-gray-950 dark:via-emerald-950/20 dark:to-amber-950/20">
        {/* Header */}
        <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-gray-950/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="flex items-center justify-between h-14 sm:h-16">
              {/* Logo */}
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 sm:w-8 sm:h-8 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-lg flex items-center justify-center">
                  <Sun className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                </div>
                <span className="text-lg sm:text-xl text-gray-900 dark:text-white">PowerTrack</span>
              </div>

              {/* Desktop Navigation */}
              <nav className="hidden md:flex items-center gap-6 lg:gap-8">
                <a href="#about" className="text-sm text-gray-600 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  About
                </a>
                <a href="#contact" className="text-sm text-gray-600 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  Contact
                </a>
                <Button 
                  onClick={onGetStarted}
                  className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white"
                >
                  Login
                </Button>
              </nav>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 text-gray-600 dark:text-gray-300"
              >
                {mobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
              </button>
            </div>

            {/* Mobile Navigation */}
            {mobileMenuOpen && (
              <div className="md:hidden py-4 border-t border-gray-200 dark:border-gray-800">
                <nav className="flex flex-col gap-4">
                  <a href="#about" className="text-sm text-gray-600 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                    About
                  </a>
                  <a href="#contact" className="text-sm text-gray-600 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                    Contact
                  </a>
                  <Button 
                    onClick={onGetStarted}
                    className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white w-full"
                  >
                    Login
                  </Button>
                </nav>
              </div>
            )}
          </div>
        </header>

        {/* Hero Section - One Screen */}
        <main className="pt-14 sm:pt-16">
          <div className="min-h-[calc(100vh-3.5rem)] sm:min-h-[calc(100vh-4rem)] flex items-center">
            <div className="container mx-auto px-4 sm:px-6">
              <div className="max-w-4xl mx-auto text-center">
                {/* Hero Content */}
                <div className="mb-6 sm:mb-8">
                  <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-gray-900 dark:text-white mb-4 sm:mb-6 leading-tight">
                    PowerTrack
                  </h1>
                  <p className="text-lg sm:text-xl md:text-2xl text-emerald-600 dark:text-emerald-400 mb-3 sm:mb-4 px-4">
                    Empowering Solar Transparency with Smart Insights
                  </p>
                  <p className="text-base sm:text-lg text-gray-700 dark:text-gray-300 mb-2 sm:mb-3">
                    Monitor. Forecast. Collaborate.
                  </p>
                  <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-6 sm:mb-8 px-4">
                    Helping schools, SMEs, and government officers optimize solar efficiency across West Java.
                  </p>
                </div>

                {/* CTA Button */}
                <div className="mb-8 sm:mb-12 px-4">
                  <Button
                    onClick={onGetStarted}
                    size="lg"
                    className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white px-6 sm:px-8 py-5 sm:py-6 h-auto text-sm sm:text-base w-full sm:w-auto"
                  >
                    Login / Get Started
                    <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-2" />
                  </Button>
                </div>

                {/* Stats Bar */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6 max-w-3xl mx-auto px-4">
                  <div className="bg-white/60 dark:bg-gray-900/60 backdrop-blur-sm rounded-lg sm:rounded-xl p-3 sm:p-4 border border-gray-200 dark:border-gray-800">
                    <div className="flex items-center justify-center gap-1.5 sm:gap-2 mb-1">
                      <Users className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-600 dark:text-emerald-400" />
                      <p className="text-xs sm:text-sm text-gray-900 dark:text-white">1,247</p>
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Active Users</p>
                  </div>
                  <div className="bg-white/60 dark:bg-gray-900/60 backdrop-blur-sm rounded-lg sm:rounded-xl p-3 sm:p-4 border border-gray-200 dark:border-gray-800">
                    <div className="flex items-center justify-center gap-1.5 sm:gap-2 mb-1">
                      <Zap className="w-3 h-3 sm:w-4 sm:h-4 text-amber-600 dark:text-amber-400" />
                      <p className="text-xs sm:text-sm text-gray-900 dark:text-white">3.4 GWh</p>
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Energy Tracked</p>
                  </div>
                  <div className="bg-white/60 dark:bg-gray-900/60 backdrop-blur-sm rounded-lg sm:rounded-xl p-3 sm:p-4 border border-gray-200 dark:border-gray-800">
                    <div className="flex items-center justify-center gap-1.5 sm:gap-2 mb-1">
                      <Leaf className="w-3 h-3 sm:w-4 sm:h-4 text-green-600 dark:text-green-400" />
                      <p className="text-xs sm:text-sm text-gray-900 dark:text-white">2,150</p>
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-400">tons CO₂ Saved</p>
                  </div>
                  <div className="bg-white/60 dark:bg-gray-900/60 backdrop-blur-sm rounded-lg sm:rounded-xl p-3 sm:p-4 border border-gray-200 dark:border-gray-800">
                    <div className="flex items-center justify-center gap-1.5 sm:gap-2 mb-1">
                      <Award className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-600 dark:text-emerald-400" />
                      <p className="text-xs sm:text-sm text-gray-900 dark:text-white">89,420</p>
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Credits Shared</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  // Post-login page
  return ( 
    <div className="min-h-screen bg-gradient-to-br from-white via-emerald-50/20 to-amber-50/20 dark:from-gray-950 dark:via-emerald-950/10 dark:to-amber-950/10">
      {/* Welcome Section */}
      <div className="container mx-auto px-6 py-8">
        {/* Greeting */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center">
              <Sun className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
                Welcome back, {user?.name || 'User'}!
              </h1>
              <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{currentTime.toLocaleString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit'
                  })}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ESP32 Status Bar */}
        <div className="mb-6">
          <Card className={`border-2 ${esp32Status?.isOnline ? 'border-green-200 dark:border-green-900/50 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30' : 'border-red-200 dark:border-red-900/50 bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-950/30 dark:to-orange-950/30'}`}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`flex items-center gap-2 px-3 py-1 rounded-full ${esp32Status?.isOnline ? 'bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-300' : 'bg-red-100 dark:bg-red-900/50 text-red-700 dark:text-red-300'}`}>
                    {esp32Status?.isOnline ? <Wifi className="w-4 h-4" /> : <WifiOff className="w-4 h-4" />}
                    <span className="text-sm font-medium">
                      System {esp32Status?.isOnline ? 'Online' : 'Offline'}
                    </span>
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Device: {esp32Status?.deviceId} • Firmware: {esp32Status?.firmware}
                  </div>
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  Latest: {esp32Status?.lastSeen}
                </div>
              </div>
              
              {esp32Status?.latestReading && (
                <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Zap className="w-4 h-4 text-blue-500" />
                      <span className="text-gray-600 dark:text-gray-400">Power:</span>
                      <span className="font-medium text-gray-900 dark:text-white">
                        {esp32Status.latestReading.power_w?.toFixed(1)}W
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Activity className="w-4 h-4 text-purple-500" />
                      <span className="text-gray-600 dark:text-gray-400">Voltage:</span>
                      <span className="font-medium text-gray-900 dark:text-white">
                        {esp32Status.latestReading.voltage_v?.toFixed(1)}V
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <BarChart3 className="w-4 h-4 text-orange-500" />
                      <span className="text-gray-600 dark:text-gray-400">Current:</span>
                      <span className="font-medium text-gray-900 dark:text-white">
                        {esp32Status.latestReading.current_a?.toFixed(2)}A
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Thermometer className="w-4 h-4 text-red-500" />
                      <span className="text-gray-600 dark:text-gray-400">Temp:</span>
                      <span className="font-medium text-gray-900 dark:text-white">
                        {esp32Status.latestReading.temperature_c?.toFixed(1)}°C
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Droplets className="w-4 h-4 text-cyan-500" />
                      <span className="text-gray-600 dark:text-gray-400">Humidity:</span>
                      <span className="font-medium text-gray-900 dark:text-white">
                        {esp32Status.latestReading.humidity_pct?.toFixed(1)}%
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      {/* Key Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-6 mb-8">
          {/* CO₂ Saved */}
          <Card className="border-2 border-green-200 dark:border-green-900/50 bg-gradient-to-br from-green-50 to-white dark:from-green-950/30 dark:to-gray-900 hover:shadow-xl transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Leaf className="w-6 h-6 text-white" />
                </div>
              </div>
              <h3 className="text-sm text-gray-600 dark:text-gray-400 mb-1">CO₂ Saved Today</h3>
              <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">25.4 kg</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                Daily energy: {metrics?.dailyEnergyKWh?.toFixed(1) || '0'} kWh
              </p>
            </CardContent>
          </Card>

          {/* Monthly Credits */}
          <Card className="border-2 border-amber-200 dark:border-amber-900/50 bg-gradient-to-br from-amber-50 to-white dark:from-amber-950/30 dark:to-gray-900 hover:shadow-xl transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Coins className="w-6 h-6 text-white" />
                </div>
              </div>
              <h3 className="text-sm text-gray-600 dark:text-gray-400 mb-1">Monthly Credits</h3>
              <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">8,500</p>
              <p className="text-xs text-amber-600 dark:text-amber-400">Available to trade</p>
            </CardContent>
          </Card>

          {/* AI Forecast */}
          <Card className="border-2 border-blue-200 dark:border-blue-900/50 bg-gradient-to-br from-blue-50 to-white dark:from-blue-950/30 dark:to-gray-900 hover:shadow-xl transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <span className="text-xs px-2 py-1 bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 rounded-full">AI</span>
              </div>
              <h3 className="text-sm text-gray-600 dark:text-gray-400 mb-1">Tomorrow's Forecast</h3>
              <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">31.5 kWh</p>
              <p className="text-xs text-blue-600 dark:text-blue-400">Based on weather & patterns</p>
            </CardContent>
          </Card>
        </div>

      {/* Energy Graph and Performance */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Energy Production Graph */}
          <Card className="border-2 lg:col-span-2">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-gray-900 dark:text-white mb-1 font-bold">Today's Energy Production</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Real-time hourly generation</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600 dark:text-gray-400">Peak</p>
                  <p className="text-xl font-bold text-gray-900 dark:text-white">32.5 kW</p>
                </div>
              </div>

              <div className="h-72 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 relative">
                {loading || !trends ? (
                  <div className="flex items-center justify-center h-full">
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-6 h-6 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
                      <div className="text-gray-500 dark:text-gray-400 text-sm">Loading chart...</div>
                    </div>
                  </div>
                ) : (
                  <div className="p-6 h-full flex flex-col">
                    {/* Legend */}
                    <div className="flex items-center justify-center gap-6 mb-4">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-0.5 bg-emerald-500 rounded"></div>
                        <span className="text-xs text-gray-600 dark:text-gray-400">Actual Production</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-0.5 bg-blue-500 rounded border-dashed border border-blue-500"></div>
                        <span className="text-xs text-gray-600 dark:text-gray-400">Forecast</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                        <span className="text-xs text-gray-600 dark:text-gray-400">Current Hour</span>
                      </div>
                    </div>

                    {/* Chart container */}
                    <div className="relative flex-1">
                      {/* Y-axis labels */}
                      <div className="absolute left-0 top-0 bottom-6 w-10 flex flex-col justify-between text-xs text-gray-500 dark:text-gray-400 text-right pr-2">
                        <span>5kW</span>
                        <span>4kW</span>
                        <span>3kW</span>
                        <span>2kW</span>
                        <span>1kW</span>
                        <span>0kW</span>
                      </div>
                      
                      {/* Chart area */}
                      <div className="ml-12 mr-4 h-full pb-6 relative">
                        <svg className="w-full h-full" viewBox="0 0 800 200" preserveAspectRatio="none">
                          <defs>
                            <linearGradient id="actualGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                              <stop offset="0%" stopColor="#10b981" stopOpacity="0.2"/>
                              <stop offset="100%" stopColor="#10b981" stopOpacity="0.05"/>
                            </linearGradient>
                            <linearGradient id="forecastGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.1"/>
                              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.02"/>
                            </linearGradient>
                          </defs>
                          
                          {/* Horizontal grid lines */}
                          {[0, 1, 2, 3, 4, 5].map((i) => (
                            <line
                              key={i}
                              x1="0"
                              y1={190 - (i * 38)}
                              x2="800"
                              y2={190 - (i * 38)}
                              stroke="currentColor"
                              strokeWidth="0.5"
                              className="text-gray-200 dark:text-gray-700"
                            />
                          ))}

                          {/* Vertical grid lines */}
                          {[0, 4, 8, 12, 16, 20].map((hour) => {
                            const x = (hour / 23) * 800;
                            return (
                              <line
                                key={hour}
                                x1={x}
                                y1="10"
                                x2={x}
                                y2="190"
                                stroke="currentColor"
                                strokeWidth="0.5"
                                className="text-gray-100 dark:text-gray-800"
                              />
                            );
                          })}
                          
                          {/* Actual data area fill */}
                          {trends && trends.datasets[0] && (
                            <path
                              d={`M 0 190 ${trends.datasets[0].data.map((value, index) => {
                                const x = (index / 23) * 800;
                                const maxValue = 5;
                                const y = 190 - (value / maxValue) * 170;
                                return `L ${x} ${y}`;
                              }).join(' ')} L 800 190 Z`}
                              fill="url(#actualGradient)"
                            />
                          )}
                          
                          {/* Forecast data area fill */}
                          {trends && trends.datasets[1] && (
                            <path
                              d={`M 0 190 ${trends.datasets[1].data.map((value, index) => {
                                const x = (index / 23) * 800;
                                const maxValue = 5;
                                const y = 190 - (value / maxValue) * 170;
                                return `L ${x} ${y}`;
                              }).join(' ')} L 800 190 Z`}
                              fill="url(#forecastGradient)"
                            />
                          )}
                          
                          {/* Actual data line */}
                          {trends && trends.datasets[0] && (
                            <path
                              d={trends.datasets[0].data.map((value, index) => {
                                const x = (index / 23) * 800;
                                const maxValue = 5;
                                const y = 190 - (value / maxValue) * 170;
                                return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
                              }).join(' ')}
                              fill="none"
                              stroke="#10b981"
                              strokeWidth="2.5"
                              className="drop-shadow-sm"
                            />
                          )}
                          
                          {/* Forecast data line */}
                          {trends && trends.datasets[1] && (
                            <path
                              d={trends.datasets[1].data.map((value, index) => {
                                const x = (index / 23) * 800;
                                const maxValue = 5;
                                const y = 190 - (value / maxValue) * 170;
                                return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
                              }).join(' ')}
                              fill="none"
                              stroke="#3b82f6"
                              strokeWidth="2"
                              strokeDasharray="5,5"
                              className="drop-shadow-sm"
                            />
                          )}
                          
                          {/* Data points for actual */}
                          {trends?.datasets[0]?.data.map((value, index) => {
                            const x = (index / 23) * 800;
                            const maxValue = 5;
                            const y = 190 - (value / maxValue) * 170;
                            const currentHour = new Date().getHours();
                            const isCurrentHour = index === currentHour;
                            
                            return (
                              <g key={`actual-${index}`}>
                                <circle
                                  cx={x}
                                  cy={y}
                                  r={isCurrentHour ? "5" : "3"}
                                  fill={isCurrentHour ? "#f59e0b" : "#10b981"}
                                  stroke="white"
                                  strokeWidth="2"
                                  className="drop-shadow-sm cursor-pointer"
                                />
                                <circle
                                  cx={x}
                                  cy={y}
                                  r="10"
                                  fill="transparent"
                                  className="cursor-pointer"
                                >
                                  <title>{trends.labels[index]}: {value.toFixed(2)} kW (Actual)</title>
                                </circle>
                              </g>
                            );
                          })}
                          
                          {/* Data points for forecast */}
                          {trends?.datasets[1]?.data.map((value, index) => {
                            const x = (index / 23) * 800;
                            const maxValue = 5;
                            const y = 190 - (value / maxValue) * 170;
                            
                            return (
                              <g key={`forecast-${index}`}>
                                <circle
                                  cx={x}
                                  cy={y}
                                  r="2.5"
                                  fill="#3b82f6"
                                  stroke="white"
                                  strokeWidth="1.5"
                                  className="drop-shadow-sm cursor-pointer opacity-80"
                                />
                                <circle
                                  cx={x}
                                  cy={y}
                                  r="8"
                                  fill="transparent"
                                  className="cursor-pointer"
                                >
                                  <title>{trends.labels[index]}: {value.toFixed(2)} kW (Forecast)</title>
                                </circle>
                              </g>
                            );
                          })}
                        </svg>
                        
                        {/* X-axis labels */}
                        <div className="absolute bottom-0 left-12 right-4 flex justify-between text-xs text-gray-500 dark:text-gray-400">
                          <span>00:00</span>
                          <span>04:00</span>
                          <span>08:00</span>
                          <span>12:00</span>
                          <span>16:00</span>
                          <span>20:00</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* System Performance */}
          <Card className="border-2">
            <CardContent className="p-6">
              <h3 className="text-gray-900 dark:text-white mb-4 font-bold">System Performance</h3>
              <div className="space-y-4">
                {/* Efficiency */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Efficiency</span>
                    <span className="text-sm text-gray-900 dark:text-white font-medium">
                      {loading ? '...' : '90%'}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div 
                      className="h-2 rounded-full transition-all duration-500" 
                      style={{ width: '90%', backgroundColor: '#8b5cf6' }} 
                    />
                  </div>
                </div>

                {/* Capacity */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Capacity Used</span>
                    <span className="text-sm text-gray-900 dark:text-white font-medium">98%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full transition-all duration-500" 
                      style={{ width: `${Math.min(metrics?.capacityUsed || 0, 100)}%` }} 
                    />
                  </div>
                </div>

                {/* Health Score */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Health Score</span>
                    <span className="text-sm text-gray-900 dark:text-white font-medium">
                      {loading ? '...' : `${(metrics?.healthScore || 0).toFixed(1)}%`}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full transition-all duration-500" 
                      style={{ width: `${Math.min(metrics?.healthScore || 0, 100)}%` }} 
                    />
                  </div>
                </div>

                {/* System Status */}
                <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex items-center gap-2 mb-2">
                    <div className={`w-2 h-2 rounded-full ${esp32Status?.isOnline ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
                    <span className="text-sm text-gray-900 dark:text-white font-medium">
                      {esp32Status?.isOnline ? 'All Systems Operational' : 'System Offline'}
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    Last checked: {esp32Status?.lastSeen}
                  </p>
                </div>

                {/* Quick Stats */}
                <div className="pt-4 border-t border-gray-200 dark:border-gray-700 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-600 dark:text-gray-400">Panels Active</span>
                    <span className="text-xs text-gray-900 dark:text-white font-medium">1/1</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-600 dark:text-gray-400">Uptime</span>
                    <span className="text-xs text-gray-900 dark:text-white font-medium">23h 58m</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-600 dark:text-gray-400">Today's Peak</span>
                    <span className="text-xs text-gray-900 dark:text-white font-medium">
                      {loading ? '...' : `${((metrics?.todaysPeakW || 0) / 1000).toFixed(1)} kW`}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-600 dark:text-gray-400">Total Capacity</span>
                    <span className="text-xs text-gray-900 dark:text-white font-medium">
                      {loading ? '...' : `${metrics?.totalCapacityKW || 0} kW`}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Weather & Activity Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Interactive Map - Spans 2 columns */}
          <Card className="lg:col-span-2 border-2 border-blue-200 dark:border-blue-900/50 bg-white dark:bg-gray-900 shadow-xl overflow-hidden min-h-[500px]">
            <CardContent className="p-0 h-full flex flex-col">
              <div className="p-4 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center bg-white dark:bg-gray-900 z-10">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-blue-500" />
                  Hyper-Local Weather Map
                </h3>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
                    1km Precision
                  </span>
                </div>
              </div>
              
    <div className="flex-1 w-full min-h-[400px]">

      <DeviceMap onLocationSelect={handleMapClick}/>
    </div>
    <div className="p-3 bg-gray-50 dark:bg-gray-800/50 text-center border-t border-gray-100 dark:border-gray-800">
      <p className="text-xs text-gray-500 italic">Click the map to fetch real-time data for any coordinate</p>
    </div>
  </CardContent>
</Card>

{/* Weather Card - Local Conditions */}
<Card className="border-2 border-emerald-200 dark:border-emerald-900/50 bg-white dark:bg-gray-900 shadow-xl">
  <CardContent className="p-6">
    {/* --- SECTION 1: THE CUTE GRAPHIC & STATUS --- */}
    <div className="flex flex-col items-center justify-center text-center pb-6 mb-6 border-b border-gray-100 dark:border-gray-800">
  <div className="relative mb-3">
    {(() => {
      const status = selectedWeather?.condition || "Clear Skies";
      const iconClass = "w-20 h-20 transition-all duration-500";
      
      if (status === "Rainy Conditions") 
        return <CloudRain className={`${iconClass} text-blue-500 animate-bounce`} />;
      if (status === "Overcast") 
        return <Cloud className={`${iconClass} text-gray-400 animate-pulse`} />;
      if (status === "Partly Cloudy") 
        return <CloudSun className={`${iconClass} text-amber-400`} />;
      
      return <Sun className={`${iconClass} text-yellow-500 animate-spin-slow`} />;
    })()}
    <div className="absolute inset-0 bg-emerald-200/20 blur-3xl rounded-full -z-10" />
  </div>

  {/* NEW: This shows the actual condition (Sunny, Cloudy, etc) as the headline */}
  <p className="text-2xl font-black text-gray-900 dark:text-white uppercase tracking-tight">
    {selectedWeather ? selectedWeather.condition : "Standby Mode"}
  </p>

  {/* NEW: This badge now shows the 'Live Analysis' status */}
  <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-900/30 px-3 py-1 rounded-full mt-2 uppercase">
    {selectedWeather ? "Live Analysis" : "Ready to Scan"}
  </span>
</div>

{/* --- SECTION 2: THE DATA ROWS --- */}
<div className="space-y-3">
  {/* Temperature */}
  <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-gray-100 dark:border-gray-700">
    <div className="flex items-center gap-3">
      <div className="p-2 bg-white dark:bg-gray-900 rounded-lg shadow-sm">
        <Thermometer className="w-4 h-4 text-orange-500" />
      </div>
      <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Temp</span>
    </div>
    <span className="font-bold text-gray-900 dark:text-white">
      {selectedWeather ? selectedWeather.temp.toFixed(1) : '29'}°C
    </span>
  </div>

  {/* Cloud Cover */}
  <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-gray-100 dark:border-gray-700">
    <div className="flex items-center gap-3">
      <div className="p-2 bg-white dark:bg-gray-900 rounded-lg shadow-sm">
        <Cloud className="w-4 h-4 text-blue-400" />
      </div>
      <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Clouds</span>
    </div>
    <span className="font-bold text-gray-900 dark:text-white">
      {selectedWeather ? `${selectedWeather.cloudCover}%` : '15%'}
    </span>
  </div>

  {/* Rain Probability */}
  <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-gray-100 dark:border-gray-700">
    <div className="flex items-center gap-3">
      <div className="p-2 bg-white dark:bg-gray-900 rounded-lg shadow-sm">
        <CloudRain className="w-4 h-4 text-indigo-500" />
      </div>
      <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Rain Chance</span>
    </div>
    <span className="font-bold text-gray-900 dark:text-white">
      {selectedWeather ? `${selectedWeather.rainProbability}%` : '5%'}
    </span>
  </div>

  {/* GPS Coordinates at very bottom */}
  {selectedWeather && (
    <div className="mt-6 flex items-center justify-center gap-2 text-[9px] font-mono text-gray-400 uppercase tracking-widest">
      <MapPin className="w-3 h-3" />
      {selectedWeather.lat.toFixed(4)}, {selectedWeather.lng.toFixed(4)}
    </div>
  )}
</div>
            </CardContent>
          </Card>       
          
        {/* Quick Action Buttons - Now with proper spacing and wrapping */}
<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
  <Button variant="outline" className="flex items-center justify-center gap-2 h-12 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 transition-colors">
    <Settings className="w-4 h-4 text-gray-500" />
    <span className="text-sm">Settings</span>
  </Button>
  <Button variant="outline" className="flex items-center justify-center gap-2 h-12 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 transition-colors">
    <FileText className="w-4 h-4 text-gray-500" />
    <span className="text-sm">Reports</span>
  </Button>
  <Button variant="outline" className="flex items-center justify-center gap-2 h-12 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 transition-colors">
    <Users className="w-4 h-4 text-gray-500" />
    <span className="text-sm">Users</span>
  </Button>
  <Button variant="outline" className="flex items-center justify-center gap-2 h-12 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 transition-colors">
    <Database className="w-4 h-4 text-gray-500" />
    <span className="text-sm">Logs</span>
  </Button>
  <Button variant="outline" className="flex items-center justify-center gap-2 h-12 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 transition-colors">
    <Cloud className="w-4 h-4 text-gray-500" />
    <span className="text-sm">Sync</span>
  </Button>
  <Button variant="outline" className="flex items-center justify-center gap-2 h-12 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 transition-colors">
    <HelpCircle className="w-4 h-4 text-gray-500" />
    <span className="text-sm">Help</span>
  </Button>
</div>
      </div>
    </div>
  </div>
  );
}

export default LandingPage;  