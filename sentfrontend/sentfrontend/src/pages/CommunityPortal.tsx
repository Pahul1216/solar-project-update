import React, { useState } from 'react';
import {
  Home,
  Users,
  Zap,
  Leaf,
  Trophy,
  Plus,
  Coins,
  FileText,
  MapPin,
  BookOpen,
  Wrench,
  AlertTriangle,
  CheckCircle,
  Recycle,
  LogOut,
  Menu,
  X,
  Bell,
  Sun,
  Moon,
  Gift,
  TrendingUp,
  BarChart3,
  Download,
  Settings as SettingsIcon
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Progress } from '../components/ui/progress';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { Settings } from './Settings';


type CommunityView = 
  | 'dashboard'
  | 'fundraiser'
  | 'green-bond'
  | 'mini-grid'
  | 'solar-details'
  | 'leaderboard'
  | 'resources'
  | 'maintenance'
  | 'settings';

export const CommunityPortal: React.FC = () => {
  const [currentView, setCurrentView] = useState<CommunityView>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [unreadNotifications, setUnreadNotifications] = useState(3);
  const { theme, toggleTheme } = useTheme();
  const { t, language, setLanguage } = useLanguage();
  const { logout } = useAuth();

  const navigationItems = [
    { id: 'dashboard' as CommunityView, label: 'Dashboard', icon: Home },
    { id: 'fundraiser' as CommunityView, label: 'Fundraiser', icon: Gift },
    { id: 'green-bond' as CommunityView, label: 'Green Bond', icon: Coins },
    { id: 'mini-grid' as CommunityView, label: 'Mini Grid Request', icon: MapPin },
    { id: 'solar-details' as CommunityView, label: 'Solar Details', icon: Zap },
    { id: 'leaderboard' as CommunityView, label: 'Leaderboard', icon: Trophy },
    { id: 'resources' as CommunityView, label: 'Resources', icon: BookOpen },
    { id: 'maintenance' as CommunityView, label: 'Maintenance', icon: Wrench },
    { id: 'settings' as CommunityView, label: 'Settings', icon: SettingsIcon },
  ];

  // Mock data for charts and metrics
  const communityStats = {
    totalMembers: 1247,
    totalEnergyGeneratedKWh: 3456,
    co2SavedKG: 2150,
    totalCreditsShared: 89420,
    currentOutputKW: 4.2,
    dailyEnergyKWh: 32.7,
    co2SavedToday: 30.2,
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
  };

  const regionalData = [
    { region: 'Bandung', installations: 342, energy: 1250 },
    { region: 'Cimahi', installations: 187, energy: 680 },
    { region: 'Bekasi', installations: 295, energy: 1080 },
    { region: 'Bogor', installations: 213, energy: 780 },
    { region: 'Depok', installations: 210, energy: 666 },
  ];

  const typeDistribution = [
    { name: 'Schools', value: 48, color: '#3b82f6' },
    { name: 'SMEs', value: 32, color: '#10b981' },
    { name: 'Government', value: 12, color: '#06b6d4' },
    { name: 'Community', value: 8, color: '#10b981' },
  ];

  const topPerformers = [
    {
      name: 'Tech High School',
      type: 'School',
      energy: 345,
      credits: 2847,
      achievement: 'Green Champion',
    },
    {
      name: 'Green Energy Solutions',
      type: 'SME',
      energy: 312,
      credits: 2635,
      achievement: 'Efficiency Master',
    },
    {
      name: 'Central High School',
      type: 'School',
      energy: 278,
      credits: 2124,
      achievement: 'Community Leader',
    },
    {
      name: 'Vocational Academy',
      type: 'School',
      energy: 256,
      credits: 1989,
      achievement: 'Rising Star',
    },
    {
      name: 'Youth Green Initiative',
      type: 'Community',
      energy: 187,
      credits: 1542,
      achievement: 'Top Community',
    },
  ];

  const chartData = [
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
  ];

  const maintenanceGuide = [
    {
      task: 'Regular Panel Cleaning',
      priority: 'high',
      description: 'Clean solar panels monthly to maintain optimal efficiency',
    },
    {
      task: 'Inverter Inspection',
      priority: 'medium',
      description: 'Check inverter status and connections quarterly',
    },
    {
      task: 'Cable and Connection Monitoring',
      priority: 'medium',
      description: 'Inspect wiring and connections for wear or damage',
    },
    {
      task: 'Grounding Check',
      priority: 'low',
      description: 'Verify grounding system integrity annually',
    },
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'border-red-500 text-red-700 dark:text-red-400';
      case 'medium':
        return 'border-yellow-500 text-yellow-700 dark:text-yellow-400';
      case 'low':
        return 'border-green-500 text-green-700 dark:text-green-400';
      default:
        return '';
    }
  };

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Community Dashboard</h2>
              <p className="text-gray-600 dark:text-gray-400">
                Track your community's solar impact and fundraising progress
              </p>
            </div>

            {/* Metrics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="border-2 border-blue-200 dark:border-blue-900">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Current Output</p>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">{communityStats.currentOutputKW} kW</p>
                    </div>
                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
                      <Zap className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-emerald-200 dark:border-emerald-900">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">CO₂ Saved Today</p>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">{communityStats.co2SavedToday} kg</p>
                    </div>
                    <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 rounded-xl flex items-center justify-center">
                      <Leaf className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-purple-200 dark:border-purple-900">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Monthly Credits</p>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">{communityStats.monthlyCredits.toLocaleString()}</p>
                    </div>
                    <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center">
                      <TrendingUp className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-cyan-200 dark:border-cyan-900">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Tomorrow's Forecast</p>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">{communityStats.tomorrowForecastKWh} kWh</p>
                    </div>
                    <div className="w-12 h-12 bg-cyan-100 dark:bg-cyan-900/30 rounded-xl flex items-center justify-center">
                      <BarChart3 className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    Today's Energy Production
                  </CardTitle>
                  <CardDescription>Live hourly generation from sensors</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis dataKey="time" stroke="#6b7280" />
                      <YAxis stroke="#6b7280" />
                      <Tooltip />
                      <Line
                        type="monotone"
                        dataKey="actual"
                        stroke="#3b82f6"
                        strokeWidth={2}
                        dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
                        activeDot={{ r: 6 }}
                      />
                      <Line
                        type="monotone"
                        dataKey="forecast"
                        stroke="#10b981"
                        strokeWidth={2}
                        strokeDasharray="5 5"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-green-600 dark:text-green-400" />
                    Member Distribution
                  </CardTitle>
                  <CardDescription>Breakdown by organization type</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={typeDistribution}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, value }) => `${name}: ${value}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {typeDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <Card className="border-2">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Start new initiatives for your community</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Button 
                    className="h-24 flex flex-col items-center justify-center gap-2 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600"
                    onClick={() => setCurrentView('fundraiser')}
                  >
                    <Gift className="w-6 h-6 text-white" />
                    <span className="text-white">Start Fundraiser</span>
                  </Button>
                  <Button 
                    className="h-24 flex flex-col items-center justify-center gap-2 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600"
                    onClick={() => setCurrentView('green-bond')}
                  >
                    <Coins className="w-6 h-6 text-white" />
                    <span className="text-white">Issue Green Bond</span>
                  </Button>
                  <Button 
                    className="h-24 flex flex-col items-center justify-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
                    onClick={() => setCurrentView('mini-grid')}
                  >
                    <MapPin className="w-6 h-6 text-white" />
                    <span className="text-white">Request Mini Grid</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 'fundraiser':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Start a Fundraiser</h2>
              <p className="text-gray-600 dark:text-gray-400">
                Create a crowdfunding campaign for your community solar project
              </p>
            </div>

            <Card className="border-2">
              <CardHeader>
                <CardTitle>Create New Fundraiser</CardTitle>
                <CardDescription>Set up your community solar initiative</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Campaign Title
                    </label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:text-white"
                      placeholder="e.g., Solar for Green Valley Community"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Funding Goal (USD)
                    </label>
                    <input
                      type="number"
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:text-white"
                      placeholder="5000"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Campaign Description
                  </label>
                  <textarea
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:text-white"
                    placeholder="Describe your community solar project and how the funds will be used..."
                  ></textarea>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Location
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:text-white"
                    placeholder="Enter your community/location"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Start Date
                    </label>
                    <input
                      type="date"
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      End Date
                    </label>
                    <input
                      type="date"
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:text-white"
                    />
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600">
                    Create Fundraiser
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Existing Fundraisers */}
            <Card className="border-2">
              <CardHeader>
                <CardTitle>Your Fundraisers</CardTitle>
                <CardDescription>Manage your active campaigns</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-medium text-gray-900 dark:text-white">Solar for Riverside Community</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                          Installing solar panels for 15 households in Riverside area
                        </p>
                        <div className="mt-2 flex items-center gap-4">
                          <div className="text-sm">
                            <span className="text-gray-600 dark:text-gray-400">Raised: </span>
                            <span className="font-medium">$3,250</span>
                            <span className="text-gray-500"> / $5,000</span>
                          </div>
                          <div className="text-sm">
                            <span className="text-gray-600 dark:text-gray-400">Ends: </span>
                            <span className="font-medium">15 days</span>
                          </div>
                        </div>
                        <Progress value={65} className="mt-2" />
                      </div>
                      <Badge variant="outline" className="border-green-500 text-green-700 dark:text-green-400">
                        Active
                      </Badge>
                    </div>
                    <div className="flex gap-2 mt-4">
                      <Button variant="outline" size="sm">View Details</Button>
                      <Button variant="outline" size="sm">Edit</Button>
                      <Button variant="outline" size="sm">Share</Button>
                    </div>
                  </div>

                  <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-medium text-gray-900 dark:text-white">Green School Initiative</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                          Solar installation for Green Valley Elementary School
                        </p>
                        <div className="mt-2 flex items-center gap-4">
                          <div className="text-sm">
                            <span className="text-gray-600 dark:text-gray-400">Raised: </span>
                            <span className="font-medium">$1,800</span>
                            <span className="text-gray-500"> / $3,000</span>
                          </div>
                          <div className="text-sm">
                            <span className="text-gray-600 dark:text-gray-400">Ends: </span>
                            <span className="font-medium">32 days</span>
                          </div>
                        </div>
                        <Progress value={60} className="mt-2" />
                      </div>
                      <Badge variant="outline" className="border-yellow-500 text-yellow-700 dark:text-yellow-400">
                        Active
                      </Badge>
                    </div>
                    <div className="flex gap-2 mt-4">
                      <Button variant="outline" size="sm">View Details</Button>
                      <Button variant="outline" size="sm">Edit</Button>
                      <Button variant="outline" size="sm">Share</Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 'green-bond':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Green Bonds</h2>
              <p className="text-gray-600 dark:text-gray-400">
                Issue and manage green bonds for community solar projects
              </p>
            </div>

            <Card className="border-2">
              <CardHeader>
                <CardTitle>Issue New Green Bond</CardTitle>
                <CardDescription>Create a sustainable financing instrument</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Bond Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:text-white"
                      placeholder="e.g., Community Solar Green Bond 2025"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Total Amount (USD)
                    </label>
                    <input
                      type="number"
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:text-white"
                      placeholder="100000"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Interest Rate (%)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:text-white"
                      placeholder="4.5"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Term (Years)
                    </label>
                    <input
                      type="number"
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:text-white"
                      placeholder="5"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Minimum Investment (USD)
                    </label>
                    <input
                      type="number"
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:text-white"
                      placeholder="1000"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Project Description
                  </label>
                  <textarea
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:text-white"
                    placeholder="Describe the solar projects that will be funded by this green bond..."
                  ></textarea>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Expected Environmental Impact
                  </label>
                  <textarea
                    rows={2}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:text-white"
                    placeholder="e.g., CO2 reduction, jobs created, communities served..."
                  ></textarea>
                </div>

                <div className="flex justify-end">
                  <Button className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600">
                    Issue Green Bond
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Existing Bonds */}
            <Card className="border-2">
              <CardHeader>
                <CardTitle>Your Green Bonds</CardTitle>
                <CardDescription>Manage your issued bonds</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-medium text-gray-900 dark:text-white">West Java Solar Initiative 2024</h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-2">
                          <div>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Amount</p>
                            <p className="font-medium">$75,000</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Rate</p>
                            <p className="font-medium">4.25%</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Term</p>
                            <p className="font-medium">5 years</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Status</p>
                            <p className="font-medium">Active</p>
                          </div>
                        </div>
                      </div>
                      <Badge variant="outline" className="border-blue-500 text-blue-700 dark:text-blue-400">
                        Active
                      </Badge>
                    </div>
                    <div className="flex gap-2 mt-4">
                      <Button variant="outline" size="sm">View Details</Button>
                      <Button variant="outline" size="sm">Reports</Button>
                      <Button variant="outline" size="sm">Investors</Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 'mini-grid':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Mini Grid Request</h2>
              <p className="text-gray-600 dark:text-gray-400">
                Submit a request for a new mini-grid installation in your community
              </p>
            </div>

            <Card className="border-2">
              <CardHeader>
                <CardTitle>New Mini Grid Request</CardTitle>
                <CardDescription>Submit a proposal for government approval</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Community Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:text-white"
                      placeholder="e.g., Green Valley Community"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Location/Area
                    </label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:text-white"
                      placeholder="e.g., Bandung District"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Community Size (Population)
                  </label>
                  <input
                    type="number"
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:text-white"
                    placeholder="Number of people in the community"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Justification & Benefits
                  </label>
                  <textarea
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:text-white"
                    placeholder="Explain why your community needs a mini-grid, expected benefits, and how it aligns with sustainability goals..."
                  ></textarea>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Technical Specifications
                  </label>
                  <textarea
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:text-white"
                    placeholder="Estimated power requirements, proposed locations, grid capacity needed..."
                  ></textarea>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Supporting Documents
                  </label>
                  <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 dark:border-gray-600 border-dashed rounded-md">
                    <div className="space-y-1 text-center">
                      <div className="flex text-sm text-gray-600 dark:text-gray-400">
                        <label className="relative cursor-pointer bg-white dark:bg-gray-800 rounded-md font-medium text-blue-600 hover:text-blue-500">
                          <span>Upload files</span>
                          <input type="file" className="sr-only" multiple />
                        </label>
                        <p className="pl-1">or drag and drop</p>
                      </div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        PDF, DOC, JPG up to 10MB
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600">
                    Submit Request
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Submitted Requests */}
            <Card className="border-2">
              <CardHeader>
                <CardTitle>Your Mini Grid Requests</CardTitle>
                <CardDescription>Track the status of your submissions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-medium text-gray-900 dark:text-white">Green Valley Community Grid</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                          Request submitted on March 15, 2024
                        </p>
                        <div className="mt-2 flex items-center gap-4">
                          <div className="text-sm">
                            <span className="text-gray-600 dark:text-gray-400">Location: </span>
                            <span className="font-medium">Green Valley, Bandung</span>
                          </div>
                          <div className="text-sm">
                            <span className="text-gray-600 dark:text-gray-400">Population: </span>
                            <span className="font-medium">850</span>
                          </div>
                        </div>
                      </div>
                      <Badge variant="outline" className="border-yellow-500 text-yellow-700 dark:text-yellow-400">
                        Under Review
                      </Badge>
                    </div>
                    <div className="flex gap-2 mt-4">
                      <Button variant="outline" size="sm">View Details</Button>
                      <Button variant="outline" size="sm">Status Updates</Button>
                    </div>
                  </div>

                  <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-medium text-gray-900 dark:text-white">Riverside Solar Project</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                          Request submitted on January 22, 2024
                        </p>
                        <div className="mt-2 flex items-center gap-4">
                          <div className="text-sm">
                            <span className="text-gray-600 dark:text-gray-400">Location: </span>
                            <span className="font-medium">Riverside, Bogor</span>
                          </div>
                          <div className="text-sm">
                            <span className="text-gray-600 dark:text-gray-400">Population: </span>
                            <span className="font-medium">1,200</span>
                          </div>
                        </div>
                      </div>
                      <Badge variant="outline" className="border-green-500 text-green-700 dark:text-green-400">
                        Approved
                      </Badge>
                    </div>
                    <div className="flex gap-2 mt-4">
                      <Button variant="outline" size="sm">View Details</Button>
                      <Button variant="outline" size="sm">Implementation Plan</Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 'solar-details':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Solar Panel Details</h2>
              <p className="text-gray-600 dark:text-gray-400">
                Monitor your community's solar installation performance
              </p>
            </div>

            {/* System Status */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    Today's Energy Production (Live Data)
                  </CardTitle>
                  <CardDescription>
                    Live hourly generation from sensors - Daily Total: {communityStats.dailyEnergyKWh.toFixed(2)} kWh
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis dataKey="time" stroke="#6b7280" />
                      <YAxis stroke="#6b7280" />
                      <Tooltip />
                      <Line
                        type="monotone"
                        dataKey="actual"
                        stroke="#3b82f6"
                        strokeWidth={2}
                        dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
                        activeDot={{ r: 6 }}
                      />
                      <Line
                        type="monotone"
                        dataKey="forecast"
                        stroke="#10b981"
                        strokeWidth={2}
                        strokeDasharray="5 5"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                    System Status
                  </CardTitle>
                  <CardDescription>Current performance metrics</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="relative w-36 h-36 sm:w-48 sm:h-48 mx-auto">
                    <svg className="transform -rotate-90 w-36 h-36 sm:w-48 sm:h-48">
                      <circle
                        cx="72"
                        cy="72"
                        r="64"
                        stroke="#e5e7eb"
                        strokeWidth="10"
                        fill="none"
                        className="sm:hidden"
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
                        className="sm:hidden"
                      />
                      <circle
                        cx="96"
                        cy="96"
                        r="80"
                        stroke="#e5e7eb"
                        strokeWidth="12"
                        fill="none"
                        className="hidden sm:block"
                      />
                      <circle
                        cx="96"
                        cy="96"
                        r="80"
                        stroke="url(#gradient)"
                        strokeWidth="12"
                        fill="none"
                        strokeDasharray="492.48 502.65"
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
                      <span className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                        {communityStats.capacityUsed}%
                      </span>
                      <span className="text-sm text-gray-500 dark:text-gray-400">of capacity</span>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-600 dark:text-gray-400">Efficiency</span>
                        <span className="text-gray-900 dark:text-white">{communityStats.efficiency}%</span>
                      </div>
                      <Progress value={communityStats.efficiency} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-600 dark:text-gray-400">Health Score</span>
                        <span className="text-gray-900 dark:text-white">{communityStats.healthScore.toFixed(1)}%</span>
                      </div>
                      <Progress value={communityStats.healthScore} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-600 dark:text-gray-400">Panel Uptime</span>
                        <span className="text-gray-900 dark:text-white">{communityStats.panelUptime.toFixed(1)}%</span>
                      </div>
                      <Progress value={communityStats.panelUptime} className="h-2" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Performance Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border">
                <div className="text-sm text-gray-500 dark:text-gray-400">Current Output</div>
                <div className="text-xl font-semibold text-gray-900 dark:text-white">
                  {communityStats.currentOutputKW} kW
                </div>
              </div>
              <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border">
                <div className="text-sm text-gray-500 dark:text-gray-400">Efficiency</div>
                <div className="text-xl font-semibold text-gray-900 dark:text-white">
                  {communityStats.efficiency}%
                </div>
              </div>
              <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border">
                <div className="text-sm text-gray-500 dark:text-gray-400">Health Score</div>
                <div className="text-xl font-semibold text-gray-900 dark:text-white">
                  {communityStats.healthScore.toFixed(1)}%
                </div>
              </div>
              <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border">
                <div className="text-sm text-gray-500 dark:text-gray-400">Today's Peak</div>
                <div className="text-xl font-semibold text-gray-900 dark:text-white">
                  {communityStats.todaysPeakW}W
                </div>
              </div>
            </div>

            {/* Environmental Impact */}
            <Card className="border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Leaf className="w-5 h-5 text-green-600 dark:text-green-400" />
                  Environmental Impact
                </CardTitle>
                <CardDescription>Your contribution to sustainability</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                    <div className="flex items-center gap-2 mb-2">
                      <Leaf className="w-5 h-5 text-green-600 dark:text-green-400" />
                      <span className="font-medium text-gray-900 dark:text-white">CO₂ Saved</span>
                    </div>
                    <p className="text-2xl font-bold text-green-700 dark:text-green-300">
                      {communityStats.co2SavedKG} kg
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Today</p>
                  </div>
                  <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                    <div className="flex items-center gap-2 mb-2">
                      <Zap className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                      <span className="font-medium text-gray-900 dark:text-white">Energy Generated</span>
                    </div>
                    <p className="text-2xl font-bold text-blue-700 dark:text-blue-300">
                      {communityStats.dailyEnergyKWh.toFixed(1)} kWh
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Today</p>
                  </div>
                  <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                      <span className="font-medium text-gray-900 dark:text-white">Monthly Credits</span>
                    </div>
                    <p className="text-2xl font-bold text-purple-700 dark:text-purple-300">
                      {communityStats.monthlyCredits.toLocaleString()}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">This month</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 'leaderboard':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Community Leaderboard</h2>
              <p className="text-gray-600 dark:text-gray-400">
                See how your community ranks against others
              </p>
            </div>

            <Card className="border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
                  Top Performing Communities
                </CardTitle>
                <CardDescription>Ranked by energy generation and impact</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {topPerformers.map((performer, index) => (
                    <div
                      key={index}
                      className={`p-4 rounded-xl border-2 ${
                        index === 0
                          ? 'bg-gradient-to-r from-yellow-50 to-amber-50 dark:from-yellow-900/20 dark:to-amber-900/20 border-yellow-300 dark:border-yellow-800'
                          : index === 1
                          ? 'bg-gradient-to-r from-gray-50 to-slate-50 dark:from-gray-900/20 dark:to-slate-900/20 border-gray-300 dark:border-gray-700'
                          : index === 2
                          ? 'bg-gradient-to-r from-orange-50 to-amber-50 dark:from-orange-900/20 dark:to-amber-900/20 border-orange-300 dark:border-orange-800'
                          : 'border-gray-200 dark:border-gray-700'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                              index === 0
                                ? 'bg-yellow-400 text-white'
                                : index === 1
                                ? 'bg-gray-300 text-gray-700'
                                : index === 2
                                ? 'bg-orange-400 text-white'
                                : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                            }`}
                          >
                            {index + 1}
                          </div>
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">{performer.name}</p>
                            <Badge variant="outline" className="text-xs mt-1">
                              {performer.type}
                            </Badge>
                          </div>
                        </div>
                        <Badge
                          variant="outline"
                          className="border-purple-500 text-purple-700 dark:text-purple-400"
                        >
                          {performer.achievement}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-gray-500 dark:text-gray-400">Monthly Energy</p>
                          <p className="font-medium text-gray-900 dark:text-white">{performer.energy} kWh</p>
                        </div>
                        <div>
                          <p className="text-gray-500 dark:text-gray-400">Total Credits</p>
                          <p className="font-medium text-gray-900 dark:text-white">{performer.credits}</p>
                        </div>
                        <div>
                          <p className="text-gray-500 dark:text-gray-400">CO₂ Saved</p>
                          <p className="font-medium text-gray-900 dark:text-white">{(performer.energy * 0.5).toFixed(1)} kg</p>
                        </div>
                        <div>
                          <p className="text-gray-500 dark:text-gray-400">Impact Score</p>
                          <p className="font-medium text-gray-900 dark:text-white">{(performer.energy + performer.credits / 100).toFixed(0)}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Regional Rankings */}
            <Card className="border-2">
              <CardHeader>
                <CardTitle>Regional Distribution</CardTitle>
                <CardDescription>Solar installations across West Java</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={regionalData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="region" stroke="#6b7280" />
                    <YAxis stroke="#6b7280" />
                    <Tooltip />
                    <Bar dataKey="installations" fill="#10b981" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        );

      case 'resources':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Resource Center</h2>
              <p className="text-gray-600 dark:text-gray-400">
                Educational materials and guides for community leaders
              </p>
            </div>

            <Tabs defaultValue="guides">
              <TabsList>
                <TabsTrigger value="guides">Guides & Tutorials</TabsTrigger>
                <TabsTrigger value="templates">Templates</TabsTrigger>
                <TabsTrigger value="reports">Reports</TabsTrigger>
              </TabsList>

              <TabsContent value="guides" className="space-y-4">
                <Card className="border-2">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                      Community Solar Guides
                    </CardTitle>
                    <CardDescription>Step-by-step instructions and best practices</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-blue-400 dark:hover:border-blue-600 transition-colors">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                            <BookOpen className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">Starting a Community Solar Project</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">Beginner's guide</p>
                          </div>
                        </div>
                        <Button variant="outline" size="sm">Download</Button>
                      </div>

                      <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-blue-400 dark:hover:border-blue-600 transition-colors">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
                            <Users className="w-5 h-5 text-green-600 dark:text-green-400" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">Engaging Your Community</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">Outreach strategies</p>
                          </div>
                        </div>
                        <Button variant="outline" size="sm">Download</Button>
                      </div>

                      <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-blue-400 dark:hover:border-blue-600 transition-colors">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
                            <FileText className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">Funding Proposals</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">Template and examples</p>
                          </div>
                        </div>
                        <Button variant="outline" size="sm">Download</Button>
                      </div>

                      <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-blue-400 dark:hover:border-blue-600 transition-colors">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-amber-100 dark:bg-amber-900/30 rounded-lg flex items-center justify-center">
                            <TrendingUp className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">Measuring Impact</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">Metrics and KPIs</p>
                          </div>
                        </div>
                        <Button variant="outline" size="sm">Download</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="templates" className="space-y-4">
                <Card className="border-2">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                      Downloadable Templates
                    </CardTitle>
                    <CardDescription>Ready-to-use documents for your projects</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">Fundraiser Proposal Template</p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">DOCX • 124 KB</p>
                        </div>
                        <Button variant="outline" size="sm">
                          <Download className="w-4 h-4 mr-2" />
                          Download
                        </Button>
                      </div>

                      <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">Mini-Grid Request Form</p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">PDF • 89 KB</p>
                        </div>
                        <Button variant="outline" size="sm">
                          <Download className="w-4 h-4 mr-2" />
                          Download
                        </Button>
                      </div>

                      <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">Community Engagement Plan</p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">XLSX • 256 KB</p>
                        </div>
                        <Button variant="outline" size="sm">
                          <Download className="w-4 h-4 mr-2" />
                          Download
                        </Button>
                      </div>

                      <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">Green Bond Prospectus</p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">PDF • 450 KB</p>
                        </div>
                        <Button variant="outline" size="sm">
                          <Download className="w-4 h-4 mr-2" />
                          Download
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="reports" className="space-y-4">
                <Card className="border-2">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="w-5 h-5 text-green-600 dark:text-green-400" />
                      Community Reports
                    </CardTitle>
                    <CardDescription>Download detailed analytics and insights</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">Q1 2024 Community Impact Report</p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">Published: Apr 15, 2024</p>
                        </div>
                        <Button variant="outline" size="sm">
                          <Download className="w-4 h-4 mr-2" />
                          Download
                        </Button>
                      </div>

                      <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">West Java Solar Adoption Trends</p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">Published: Mar 22, 2024</p>
                        </div>
                        <Button variant="outline" size="sm">
                          <Download className="w-4 h-4 mr-2" />
                          Download
                        </Button>
                      </div>

                      <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">Community Leader Best Practices</p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">Published: Feb 10, 2024</p>
                        </div>
                        <Button variant="outline" size="sm">
                          <Download className="w-4 h-4 mr-2" />
                          Download
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        );

      case 'maintenance':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Maintenance Guide</h2>
              <p className="text-gray-600 dark:text-gray-400">
                Regular maintenance tasks for optimal performance
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Wrench className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    Maintenance Schedule
                  </CardTitle>
                  <CardDescription>Recommended tasks and frequencies</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {maintenanceGuide.map((task, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <p className="font-medium text-gray-900 dark:text-white">{task.task}</p>
                              <Badge
                                variant="outline"
                                className={getPriorityColor(task.priority)}
                              >
                                {task.priority}
                              </Badge>
                            </div>
                            <p className="text-sm text-gray-500 dark:text-gray-400">{task.description}</p>
                          </div>
                        </div>
                        <Button variant="outline" size="sm">Mark Done</Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
                    System Diagnostics
                  </CardTitle>
                  <CardDescription>Quick health check and troubleshooting</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
                            <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">System Health Check</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">Last run: 2 hours ago</p>
                          </div>
                        </div>
                        <Button variant="outline" size="sm">Run Test</Button>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600 dark:text-gray-400">Panel Connections</span>
                          <Badge variant="outline" className="border-green-500 text-green-700 dark:text-green-400">
                            Good
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600 dark:text-gray-400">Inverter Status</span>
                          <Badge variant="outline" className="border-green-500 text-green-700 dark:text-green-400">
                            Normal
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600 dark:text-gray-400">Battery Health</span>
                          <Badge variant="outline" className="border-green-500 text-green-700 dark:text-green-400">
                            Optimal
                          </Badge>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-amber-100 dark:bg-amber-900/30 rounded-lg flex items-center justify-center">
                            <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">Performance Analysis</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">Last run: 1 day ago</p>
                          </div>
                        </div>
                        <Button variant="outline" size="sm">View Report</Button>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600 dark:text-gray-400">Daily Efficiency</span>
                          <span className="font-medium text-gray-900 dark:text-white">89.5%</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600 dark:text-gray-400">Peak Performance</span>
                          <span className="font-medium text-gray-900 dark:text-white">92.3%</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600 dark:text-gray-400">Downtime</span>
                          <span className="font-medium text-gray-900 dark:text-white">0.2%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-emerald-200 dark:border-emerald-900">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Recycle className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                    Recycling Guide
                  </CardTitle>
                  <CardDescription>Environmental responsibility and panel disposal</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg">
                      <p className="text-gray-900 dark:text-white mb-2">
                        Damaged solar panels can be recycled to reduce environmental impact.
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                        Solar panels contain valuable materials like silicon, glass, and metals that can be recovered and reused.
                      </p>
                      <Button className="bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 text-white">
                        Learn More
                      </Button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div className="p-3 border border-emerald-200 dark:border-emerald-800 rounded-lg text-center">
                        <p className="text-2xl mb-1">90%</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">Material Recovery</p>
                      </div>
                      <div className="p-3 border border-emerald-200 dark:border-emerald-800 rounded-lg text-center">
                        <p className="text-2xl mb-1">25+</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">Years Lifespan</p>
                      </div>
                      <div className="p-3 border border-emerald-200 dark:border-emerald-800 rounded-lg text-center">
                        <p className="text-2xl mb-1">100%</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">Recyclable</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        );

      case 'settings':
        return <Settings />;

      default:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Welcome to Community Portal</h2>
            <p className="text-gray-600 dark:text-gray-400">
              Select an option from the sidebar to get started.
            </p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Top Navigation Bar */}
      <div className="fixed top-0 left-0 right-0 h-16 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 z-50">
        <div className="h-full px-4 flex items-center justify-between">
          {/* Left: Logo and Menu Toggle */}
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-emerald-500 rounded-lg flex items-center justify-center">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-sm font-bold text-gray-900 dark:text-white">PowerTrack</h1>
                <p className="text-xs text-gray-600 dark:text-gray-400">Community Portal</p>
              </div>
            </div>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLanguage(language === 'en' ? 'id' : 'en')}
              className="hidden sm:flex"
            >
              {language === 'en' ? '🇮🇩 ID' : '🇬🇧 EN'}
            </Button>
            <Button variant="ghost" size="sm" onClick={toggleTheme}>
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </Button>
            <div className="relative">
              <Button variant="ghost" size="sm">
                <Bell className="w-5 h-5" />
              </Button>
              {unreadNotifications > 0 && (
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-xs text-white">{unreadNotifications}</span>
                </div>
              )}
            </div>
            <Button variant="ghost" size="sm" onClick={logout} className="hidden sm:flex">
              <LogOut className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <div
        className={`fixed top-16 left-0 bottom-0 w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 z-40 transition-transform lg:translate-x-0 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="h-full overflow-y-auto p-4">
          <nav className="space-y-1">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentView(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    isActive
                      ? 'bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  <span className="text-sm flex-1 text-left">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="lg:ml-64 pt-16">
        <div className="p-4 md:p-6 lg:p-8">
          {renderContent()}
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
    </div>
  );
};