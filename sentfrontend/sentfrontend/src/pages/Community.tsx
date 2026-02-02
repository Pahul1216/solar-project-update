import React, { useState, useEffect } from 'react';
import { Users, Zap, Leaf, Trophy, MapPin, TrendingUp, BookOpen, Play, Wrench, AlertTriangle, CheckCircle, Recycle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { useLanguage } from '../contexts/LanguageContext';
import { Progress } from '../components/ui/progress';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import communityService from '../services/communityService';
import type { CommunityStats, LeaderboardEntry, Tutorial } from '../services/communityService';

interface RegionalData {
  region: string;
  installations: number;
  energy: number;
}

interface MaintenanceGuideItem {
  task: string;
  priority: string;
  description: string;
}

const communityStats = {
  totalMembers: 1247,
  totalEnergy: 3456,
  co2Saved: 2150,
  creditsShared: 89420,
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
  { name: 'Community', value: 8, color: '#ec4899' },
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
];

const tutorials = [
  {
    title: 'Understanding Net Metering',
    duration: '5 min',
    category: 'Quick Scan',
    icon: Play,
  },
  {
    title: 'How to Redeem Solar Credits',
    duration: '3 min',
    category: 'Quick Scan',
    icon: Play,
  },
  {
    title: 'Maximizing Panel Efficiency',
    duration: '8 min',
    category: 'Advanced',
    icon: Play,
  },
  {
    title: 'Understanding VCUs and Verra',
    duration: '6 min',
    category: 'Advanced',
    icon: Play,
  },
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

export interface Tutorial {
  id: string;
  title: string;
  duration: string;
  category: string;
  description: string;
  videoUrl: string;
  thumbnail: string;
}

export const Community = () => {
  const { t } = useLanguage();
  const [communityStats, setCommunityStats] = useState<CommunityStats>({
    totalMembers: 0,
    totalEnergyGeneratedKWh: 0,
    co2SavedKG: 0,
    totalCreditsShared: 0,
  });
  const [regionalData, setRegionalData] = useState<RegionalData[]>([]);
  const [typeDistribution, setTypeDistribution] = useState([
    { name: 'Schools', value: 48, color: '#3b82f6' },
    { name: 'SMEs', value: 32, color: '#10b981' },
    { name: 'Government', value: 12, color: '#06b6d4' },
    { name: 'Community', value: 8, color: '#ec4899' },
  ]);
  const [topPerformers, setTopPerformers] = useState<LeaderboardEntry[]>([]);
  const [tutorials, setTutorials] = useState<Tutorial[]>([]);
  const [maintenanceGuide, setMaintenanceGuide] = useState<MaintenanceGuideItem[]>([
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
  ]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch real data from API
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Fetch community stats
        const statsData = await communityService.getCommunityStats();
        setCommunityStats({
          totalMembers: statsData.totalMembers || 0,
          totalEnergyGeneratedKWh: statsData.totalEnergyGeneratedKWh || 0,
          co2SavedKG: statsData.co2SavedKG || 0,
          totalCreditsShared: statsData.totalCreditsShared || 0,
        });
        
        // Fetch leaderboard
        const leaderboardData = await communityService.getLeaderboard();
        setTopPerformers(leaderboardData || []);
        
        // Fetch tutorials
        const tutorialsData = await communityService.getTutorials();
        setTutorials(tutorialsData || []);
        
        // Regional data could be derived from leaderboard or stats
        // For now, we'll keep the static data
        setRegionalData([
          { region: 'Bandung', installations: 342, energy: 1250 },
          { region: 'Cimahi', installations: 187, energy: 680 },
          { region: 'Bekasi', installations: 295, energy: 1080 },
          { region: 'Bogor', installations: 213, energy: 780 },
          { region: 'Depok', installations: 210, energy: 666 },
        ]);
      } catch (err: any) {
        setError(err.message || 'Failed to fetch community data');
        console.error('Error fetching community data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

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

  if (loading) {
    return <div className="p-6">Loading community data...</div>;
  }

  if (error) {
    return <div className="p-6 text-red-500">Error: {error}</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-gray-900 dark:text-white">{t('community')}</h2>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Explore community impact, learn, and connect with other solar users
        </p>
      </div>

      {/* Community Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-2 border-blue-200 dark:border-blue-900">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Active Members</p>
                <p className="text-gray-900 dark:text-white">{communityStats.totalMembers}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
                <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-cyan-200 dark:border-cyan-900">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Energy</p>
                <p className="text-gray-900 dark:text-white">{communityStats.totalEnergyGeneratedKWh} GWh</p>
              </div>
              <div className="w-12 h-12 bg-cyan-100 dark:bg-cyan-900/30 rounded-xl flex items-center justify-center">
                <Zap className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-emerald-200 dark:border-emerald-900">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">CO₂ Saved</p>
                <p className="text-gray-900 dark:text-white">{communityStats.co2SavedKG} tons</p>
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
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Credits Shared</p>
                <p className="text-gray-900 dark:text-white">{communityStats.totalCreditsShared.toLocaleString()}</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="resources">Resource Center</TabsTrigger>
          <TabsTrigger value="maintenance">Maintenance</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-4">
          {/* Community Overview Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card className="border-2 border-blue-200 dark:border-blue-900">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Active Members</p>
                    <p className="text-gray-900 dark:text-white">{communityStats.totalMembers}</p>
                  </div>
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
                    <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-cyan-200 dark:border-cyan-900">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Energy</p>
                    <p className="text-gray-900 dark:text-white">{communityStats.totalEnergyGeneratedKWh} GWh</p>
                  </div>
                  <div className="w-12 h-12 bg-cyan-100 dark:bg-cyan-900/30 rounded-xl flex items-center justify-center">
                    <Zap className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-emerald-200 dark:border-emerald-900">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">CO₂ Saved</p>
                    <p className="text-gray-900 dark:text-white">{communityStats.co2SavedKG} tons</p>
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
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Credits Shared</p>
                    <p className="text-gray-900 dark:text-white">{communityStats.totalCreditsShared.toLocaleString()}</p>
                  </div>
                  <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Regional Distribution & Type Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card className="border-2">
              <CardHeader className="pb-3">
                <CardTitle>Regional Distribution</CardTitle>
                <CardDescription>Solar installations across West Java</CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={regionalData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="region" stroke="#6b7280" tick={{ fontSize: 12 }} />
                    <YAxis stroke="#6b7280" tick={{ fontSize: 12 }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'white',
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px',
                      }}
                    />
                    <Bar dataKey="installations" fill="#06b6d4" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardHeader className="pb-3">
                <CardTitle>Member Type Distribution</CardTitle>
                <CardDescription>Breakdown by organization type</CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex items-center justify-center">
                  <ResponsiveContainer width="100%" height={280}>
                    <PieChart>
                      <Pie
                        data={typeDistribution}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, value }) => `${name}: ${value}%`}
                        outerRadius={90}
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
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Top Performers */}
          <Card className="border-2">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
                Top Performers
              </CardTitle>
              <CardDescription>Community leaders making the biggest impact</CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {topPerformers.map((performer, index) => (
                  <div
                    key={index}
                    className={`p-4 rounded-xl border-2 ${
                      index === 0
                        ? 'bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 border-blue-300 dark:border-blue-800'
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
                          <p className="text-sm text-gray-900 dark:text-white">{performer.name}</p>
                          <Badge variant="outline" className="text-xs">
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
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-gray-500 dark:text-gray-400">Monthly Energy</p>
                        <p className="text-gray-900 dark:text-white">{performer.energy} kWh</p>
                      </div>
                      <div>
                        <p className="text-gray-500 dark:text-gray-400">Total Credits</p>
                        <p className="text-gray-900 dark:text-white">{performer.credits}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Resource Center Tab */}
        <TabsContent value="resources" className="space-y-4">
          {/* Tutorials */}
          <Card className="border-2">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                Tutorials & Guides
              </CardTitle>
              <CardDescription>Learn how to maximize your solar investment</CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {tutorials.map((tutorial, index) => (
                  <div
                    key={tutorial.id || index}
                    className="flex items-center justify-between p-4 border-2 border-gray-200 dark:border-gray-700 rounded-xl hover:border-blue-400 dark:hover:border-blue-600 hover:shadow-md transition-all cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
                        <Play className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-900 dark:text-white">{tutorial.title}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="outline" className="text-xs">
                            {tutorial.category}
                          </Badge>
                          <span className="text-xs text-gray-500 dark:text-gray-400">{tutorial.duration}</span>
                        </div>
                      </div>
                    </div>
                    <button className="px-3 py-1.5 text-sm rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                      View
                    </button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Diagnostics */}
          <Card className="border-2">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
                System Diagnostics
              </CardTitle>
              <CardDescription>Quick health check and troubleshooting</CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                <div className="p-4 border-2 border-gray-200 dark:border-gray-700 rounded-xl">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center">
                        <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-900 dark:text-white">System Health Check</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Last run: 2 hours ago</p>
                      </div>
                    </div>
                    <button className="px-3 py-1.5 text-sm rounded-md bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                      Run Test
                    </button>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-600 dark:text-gray-400">Overall Status</span>
                      <Badge variant="outline" className="border-green-500 text-green-700 dark:text-green-400">
                        Excellent
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Maintenance Tab */}
        <TabsContent value="maintenance" className="space-y-4">
          {/* Maintenance Guide */}
          <Card className="border-2">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2">
                <Wrench className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                Maintenance Guide
              </CardTitle>
              <CardDescription>Regular maintenance tasks for optimal performance</CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {maintenanceGuide.map((task, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 border-2 border-gray-200 dark:border-gray-700 rounded-xl hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center gap-3 flex-1">
                      <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="text-sm text-gray-900 dark:text-white">{task.task}</p>
                          <Badge
                            variant="outline"
                            className={getPriorityColor(task.priority)}
                          >
                            {task.priority}
                          </Badge>
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{task.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recycling Guide */}
          <Card className="border-2 border-emerald-200 dark:border-emerald-900">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2">
                <Recycle className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                Recycling Guide
              </CardTitle>
              <CardDescription>Environmental responsibility and panel disposal</CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                <div className="p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl">
                  <p className="text-sm text-gray-900 dark:text-white mb-2">
                    Damaged solar panels can be recycled to reduce environmental impact.
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-4">
                    Solar panels contain valuable materials like silicon, glass, and metals that can be recovered and reused.
                  </p>
                  <button className="px-4 py-2 rounded-md bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 text-white transition-all">
                    Learn More
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="p-3 border-2 border-emerald-200 dark:border-emerald-800 rounded-xl text-center">
                    <p className="text-2xl mb-1">90%</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Material Recovery</p>
                  </div>
                  <div className="p-3 border-2 border-emerald-200 dark:border-emerald-800 rounded-xl text-center">
                    <p className="text-2xl mb-1">25+</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Years Lifespan</p>
                  </div>
                  <div className="p-3 border-2 border-emerald-200 dark:border-emerald-800 rounded-xl text-center">
                    <p className="text-2xl mb-1">100%</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Recyclable</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Community;