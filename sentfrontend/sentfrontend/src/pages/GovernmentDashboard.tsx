import React, { useState } from 'react';
import {
  MapPin,
  Activity,
  AlertTriangle,
  CheckCircle,
  XCircle,
  TrendingUp,
  Zap,
  Leaf,
  Users,
  Clock,
  Download,
  Filter,
  Search,
  Settings,
  FileText,
  Wrench,
  Building2,
  Calendar,
  BarChart3,
  PieChart,
  Eye,
  ChevronRight,
  AlertCircle,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '../components/ui/dialog';
import { LineChart, Line, BarChart, Bar, PieChart as RePieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// Mock data
const districtStats = {
  totalInstallations: 48,
  healthySystems: 42,
  offlineSystems: 3,
  maintenanceSystems: 3,
  todayEnergy: 1247.5,
  monthEnergy: 32580,
  activeAlerts: 7,
  pendingMaintenance: 5,
  carbonSaved: 18.2,
};

const installations = [
  { id: 1, name: 'SMAN 1 Bandung', type: 'School', lat: -6.9147, lng: 107.6098, status: 'healthy', output: 28.5, capacity: 30, lastMaintenance: '2024-11-15', technician: 'Budi Santoso' },
  { id: 2, name: 'SMK Negeri 4 Bandung', type: 'School', lat: -6.9175, lng: 107.6191, status: 'healthy', output: 24.2, capacity: 25, lastMaintenance: '2024-11-10', technician: 'Siti Nurhaliza' },
  { id: 3, name: 'PT Maju Jaya', type: 'SME', lat: -6.9025, lng: 107.6186, status: 'warning', output: 15.3, capacity: 20, lastMaintenance: '2024-10-20', technician: 'Ahmad Fauzi' },
  { id: 4, name: 'SMP Negeri 2 Bandung', type: 'School', lat: -6.9125, lng: 107.6125, status: 'healthy', output: 18.7, capacity: 20, lastMaintenance: '2024-11-12', technician: 'Budi Santoso' },
  { id: 5, name: 'Toko Berkah Electronics', type: 'SME', lat: -6.9200, lng: 107.6150, status: 'offline', output: 0, capacity: 15, lastMaintenance: '2024-09-30', technician: 'Rina Kusuma' },
  { id: 6, name: 'SMAN 3 Cimahi', type: 'School', lat: -6.8720, lng: 107.5425, status: 'healthy', output: 32.1, capacity: 35, lastMaintenance: '2024-11-18', technician: 'Ahmad Fauzi' },
  { id: 7, name: 'CV Teknik Mandiri', type: 'SME', lat: -6.9050, lng: 107.6050, status: 'maintenance', output: 0, capacity: 18, lastMaintenance: '2024-11-20', technician: 'Siti Nurhaliza' },
  { id: 8, name: 'SD Negeri 1 Bandung', type: 'School', lat: -6.9100, lng: 107.6200, status: 'healthy', output: 12.4, capacity: 15, lastMaintenance: '2024-11-05', technician: 'Budi Santoso' },
];

const alerts = [
  { id: 1, site: 'Toko Berkah Electronics', severity: 'critical', type: 'System Offline', time: '2 hours ago', status: 'open', technician: 'Rina Kusuma', description: 'Complete power loss detected' },
  { id: 2, site: 'PT Maju Jaya', severity: 'warning', type: 'Low Performance', time: '5 hours ago', status: 'investigating', technician: 'Ahmad Fauzi', description: 'Output 25% below expected' },
  { id: 3, site: 'SMAN 1 Bandung', severity: 'info', type: 'Maintenance Due', time: '1 day ago', status: 'scheduled', technician: 'Budi Santoso', description: 'Quarterly maintenance scheduled' },
  { id: 4, site: 'CV Teknik Mandiri', severity: 'warning', type: 'Inverter Error', time: '3 hours ago', status: 'in-progress', technician: 'Siti Nurhaliza', description: 'Inverter fault code 0x45' },
  { id: 5, site: 'SMK Negeri 4 Bandung', severity: 'info', type: 'Panel Cleaning', time: '2 days ago', status: 'completed', technician: 'Budi Santoso', description: 'Routine panel cleaning completed' },
];

const maintenanceActivities = [
  { id: 1, site: 'SMK Negeri 4 Bandung', technician: 'Budi Santoso', type: 'Panel Cleaning', status: 'completed', date: '2024-11-20', duration: '2 hours', notes: 'All panels cleaned, performance improved by 8%', photos: 2 },
  { id: 2, site: 'CV Teknik Mandiri', technician: 'Siti Nurhaliza', type: 'Inverter Repair', status: 'in-progress', date: '2024-11-23', duration: 'ongoing', notes: 'Replacing faulty inverter component', photos: 1 },
  { id: 3, site: 'SMAN 3 Cimahi', technician: 'Ahmad Fauzi', type: 'Inspection', status: 'completed', date: '2024-11-18', duration: '1.5 hours', notes: 'System in excellent condition', photos: 3 },
  { id: 4, site: 'PT Maju Jaya', technician: 'Ahmad Fauzi', type: 'Performance Check', status: 'in-progress', date: '2024-11-23', duration: 'ongoing', notes: 'Investigating low output issue', photos: 0 },
  { id: 5, site: 'Toko Berkah Electronics', technician: 'Rina Kusuma', type: 'System Repair', status: 'scheduled', date: '2024-11-24', duration: 'pending', notes: 'Complete power loss, full diagnostic needed', photos: 0 },
];

const monthlyEnergyData = [
  { month: 'May', energy: 28500, target: 30000 },
  { month: 'Jun', energy: 29800, target: 30000 },
  { month: 'Jul', energy: 31200, target: 30000 },
  { month: 'Aug', energy: 30500, target: 30000 },
  { month: 'Sep', energy: 29100, target: 30000 },
  { month: 'Oct', energy: 31800, target: 30000 },
  { month: 'Nov', energy: 32580, target: 30000 },
];

const sitePerformanceData = [
  { name: 'SMAN 3 Cimahi', performance: 96 },
  { name: 'SMAN 1 Bandung', performance: 95 },
  { name: 'SMK Negeri 4', performance: 92 },
  { name: 'SMP Negeri 2', performance: 88 },
  { name: 'SD Negeri 1', performance: 85 },
  { name: 'CV Teknik M.', performance: 72 },
  { name: 'PT Maju Jaya', performance: 68 },
  { name: 'Toko Berkah', performance: 0 },
];

const systemTypeData = [
  { name: 'Schools', value: 32, count: 32 },
  { name: 'SMEs', value: 16, count: 16 },
];

const COLORS = ['#10b981', '#f59e0b', '#ef4444', '#6b7280'];

export const GovernmentDashboard: React.FC = () => {
  const [selectedInstallation, setSelectedInstallation] = useState<any>(null);
  const [selectedAlert, setSelectedAlert] = useState<any>(null);
  const [alertFilter, setAlertFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy': return 'text-green-600 bg-green-100 dark:bg-green-900/30 dark:text-green-400';
      case 'warning': return 'text-amber-600 bg-amber-100 dark:bg-amber-900/30 dark:text-amber-400';
      case 'offline': return 'text-red-600 bg-red-100 dark:bg-red-900/30 dark:text-red-400';
      case 'maintenance': return 'text-blue-600 bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400';
      default: return 'text-gray-600 bg-gray-100 dark:bg-gray-700 dark:text-gray-400';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'destructive';
      case 'warning': return 'default';
      case 'info': return 'secondary';
      default: return 'outline';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-emerald-50/20 to-amber-50/20 dark:from-gray-950 dark:via-emerald-950/10 dark:to-amber-950/10">
      <div className="container mx-auto px-4 sm:px-6 py-4 sm:py-6 lg:py-8">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl md:text-4xl text-gray-900 dark:text-white mb-2">
            District Solar Monitoring
          </h1>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
            West Java Solar Initiative - Real-time overview of all installations
          </p>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <Card className="border-2 border-emerald-200 dark:border-emerald-900/50">
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-start justify-between mb-3 sm:mb-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-lg sm:rounded-xl flex items-center justify-center shadow-lg">
                  <Building2 className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
              </div>
              <h3 className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mb-1">Total Installations</h3>
              <p className="text-2xl sm:text-3xl text-gray-900 dark:text-white mb-2">{districtStats.totalInstallations}</p>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="text-green-600 dark:text-green-400">{districtStats.healthySystems} healthy</span>
                <span className="text-amber-600 dark:text-amber-400">{districtStats.maintenanceSystems} maintenance</span>
                <span className="text-red-600 dark:text-red-400">{districtStats.offlineSystems} offline</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-blue-200 dark:border-blue-900/50">
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-start justify-between mb-3 sm:mb-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg sm:rounded-xl flex items-center justify-center shadow-lg">
                  <Zap className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
              </div>
              <h3 className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mb-1">Energy Generated</h3>
              <p className="text-2xl sm:text-3xl text-gray-900 dark:text-white mb-2">{districtStats.todayEnergy.toFixed(1)} kWh</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">Today • {districtStats.monthEnergy.toLocaleString()} kWh this month</p>
            </CardContent>
          </Card>

          <Card className="border-2 border-red-200 dark:border-red-900/50">
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-start justify-between mb-3 sm:mb-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-lg sm:rounded-xl flex items-center justify-center shadow-lg">
                  <AlertTriangle className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                {districtStats.activeAlerts > 0 && (
                  <span className="text-xs px-2.5 py-1 bg-red-100 dark:bg-red-900/50 text-red-700 dark:text-red-300 rounded-full animate-pulse">
                    Active
                  </span>
                )}
              </div>
              <h3 className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mb-1">Active Alerts</h3>
              <p className="text-2xl sm:text-3xl text-gray-900 dark:text-white mb-2">{districtStats.activeAlerts}</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">{districtStats.pendingMaintenance} pending maintenance</p>
            </CardContent>
          </Card>

          <Card className="border-2 border-green-200 dark:border-green-900/50">
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-start justify-between mb-3 sm:mb-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-lg sm:rounded-xl flex items-center justify-center shadow-lg">
                  <Leaf className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
              </div>
              <h3 className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mb-1">CO₂ Saved</h3>
              <p className="text-2xl sm:text-3xl text-gray-900 dark:text-white mb-2">{districtStats.carbonSaved} tons</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">This month • Environmental impact</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="map" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-6 gap-2">
            <TabsTrigger value="map" className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              District Map
            </TabsTrigger>
            <TabsTrigger value="analytics" className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              Analytics
            </TabsTrigger>
            <TabsTrigger value="alerts" className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" />
              Alerts
            </TabsTrigger>
            <TabsTrigger value="maintenance" className="flex items-center gap-2">
              <Wrench className="w-4 h-4" />
              Maintenance
            </TabsTrigger>
            <TabsTrigger value="reports" className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Reports
            </TabsTrigger>
            <TabsTrigger value="management" className="flex items-center gap-2">
              <Settings className="w-4 h-4" />
              Management
            </TabsTrigger>
          </TabsList>

          {/* District Map Tab */}
          <TabsContent value="map" className="space-y-6">
            <Card className="border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-emerald-600" />
                  Installation Locations
                </CardTitle>
              </CardHeader>
              <CardContent>
                {/* Simplified Map Visualization */}
                <div className="bg-gray-100 dark:bg-gray-800 rounded-xl p-8 relative h-96">
                  <div className="absolute top-4 right-4 bg-white dark:bg-gray-900 rounded-lg p-3 shadow-lg">
                    <div className="space-y-2 text-xs">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-green-500 rounded-full" />
                        <span>Healthy ({districtStats.healthySystems})</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-amber-500 rounded-full" />
                        <span>Warning (3)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-red-500 rounded-full" />
                        <span>Offline ({districtStats.offlineSystems})</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-blue-500 rounded-full" />
                        <span>Maintenance ({districtStats.maintenanceSystems})</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Map Points */}
                  {installations.map((install, idx) => (
                    <div
                      key={install.id}
                      className="absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 group"
                      style={{
                        left: `${(install.lng - 107.5) * 500 + 30}%`,
                        top: `${(install.lat + 6.92) * 500 + 35}%`,
                      }}
                      onClick={() => setSelectedInstallation(install)}
                    >
                      <div className={`w-4 h-4 rounded-full animate-pulse ${
                        install.status === 'healthy' ? 'bg-green-500' :
                        install.status === 'warning' ? 'bg-amber-500' :
                        install.status === 'offline' ? 'bg-red-500' :
                        'bg-blue-500'
                      }`} />
                      <div className="absolute left-full ml-2 top-1/2 -translate-y-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                        {install.name}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Installation List */}
                <div className="mt-6 space-y-3">
                  {installations.map((install) => (
                    <div
                      key={install.id}
                      className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer transition-colors"
                      onClick={() => setSelectedInstallation(install)}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-3 h-3 rounded-full ${
                          install.status === 'healthy' ? 'bg-green-500' :
                          install.status === 'warning' ? 'bg-amber-500' :
                          install.status === 'offline' ? 'bg-red-500' :
                          'bg-blue-500'
                        }`} />
                        <div>
                          <p className="text-gray-900 dark:text-white">{install.name}</p>
                          <p className="text-xs text-gray-600 dark:text-gray-400">{install.type} • {install.technician}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="text-gray-900 dark:text-white">{install.output} kW</p>
                          <p className="text-xs text-gray-600 dark:text-gray-400">of {install.capacity} kW</p>
                        </div>
                        <ChevronRight className="w-5 h-5 text-gray-400" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Monthly Energy Trend */}
              <Card className="border-2">
                <CardHeader>
                  <CardTitle>Monthly Energy Generation</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={monthlyEnergyData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
                      <XAxis dataKey="month" stroke="#9ca3af" />
                      <YAxis stroke="#9ca3af" />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px', color: '#fff' }}
                      />
                      <Legend />
                      <Line type="monotone" dataKey="energy" stroke="#10b981" strokeWidth={2} name="Generated (kWh)" />
                      <Line type="monotone" dataKey="target" stroke="#6b7280" strokeWidth={2} strokeDasharray="5 5" name="Target (kWh)" />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Site Performance Comparison */}
              <Card className="border-2">
                <CardHeader>
                  <CardTitle>Site Performance Ranking</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={sitePerformanceData} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
                      <XAxis type="number" stroke="#9ca3af" />
                      <YAxis dataKey="name" type="category" stroke="#9ca3af" width={100} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px', color: '#fff' }}
                      />
                      <Bar dataKey="performance" fill="#10b981" name="Performance %" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* System Type Distribution */}
              <Card className="border-2">
                <CardHeader>
                  <CardTitle>Installation Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-center">
                    <ResponsiveContainer width="100%" height={250}>
                      <RePieChart>
                        <Pie
                          data={systemTypeData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {systemTypeData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </RePieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="grid grid-cols-2 gap-4 mt-4">
                    <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <p className="text-2xl text-gray-900 dark:text-white">32</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">Schools</p>
                    </div>
                    <div className="text-center p-3 bg-amber-50 dark:bg-amber-900/20 rounded-lg">
                      <p className="text-2xl text-gray-900 dark:text-white">16</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">SMEs</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Performance Summary */}
              <Card className="border-2">
                <CardHeader>
                  <CardTitle>Performance Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Average Uptime</span>
                        <span className="text-sm text-gray-900 dark:text-white">97.2%</span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full" style={{ width: '97.2%' }} />
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-600 dark:text-gray-400">System Efficiency</span>
                        <span className="text-sm text-gray-900 dark:text-white">89.5%</span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full" style={{ width: '89.5%' }} />
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Target Achievement</span>
                        <span className="text-sm text-gray-900 dark:text-white">108.6%</span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div className="bg-gradient-to-r from-emerald-500 to-green-500 h-2 rounded-full" style={{ width: '100%' }} />
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-gray-200 dark:border-gray-700 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Peak Generation Today</span>
                      <span className="text-sm text-gray-900 dark:text-white">1,428 kW</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Total Downtime (Month)</span>
                      <span className="text-sm text-gray-900 dark:text-white">42 hours</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Avg Response Time</span>
                      <span className="text-sm text-gray-900 dark:text-white">2.3 hours</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Alerts Tab */}
          <TabsContent value="alerts" className="space-y-6">
            <Card className="border-2">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-red-600" />
                    Active Alerts & Incidents
                  </CardTitle>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm">
                      <Filter className="w-4 h-4 mr-2" />
                      Filter
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="mb-4 flex items-center gap-2">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      placeholder="Search alerts..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Badge
                      variant={alertFilter === 'all' ? 'default' : 'outline'}
                      className="cursor-pointer"
                      onClick={() => setAlertFilter('all')}
                    >
                      All
                    </Badge>
                    <Badge
                      variant={alertFilter === 'critical' ? 'destructive' : 'outline'}
                      className="cursor-pointer"
                      onClick={() => setAlertFilter('critical')}
                    >
                      Critical
                    </Badge>
                    <Badge
                      variant={alertFilter === 'warning' ? 'default' : 'outline'}
                      className="cursor-pointer"
                      onClick={() => setAlertFilter('warning')}
                    >
                      Warning
                    </Badge>
                  </div>
                </div>

                <div className="space-y-3">
                  {alerts.map((alert) => (
                    <div
                      key={alert.id}
                      className="flex items-start justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer transition-colors border-l-4"
                      style={{
                        borderLeftColor: alert.severity === 'critical' ? '#ef4444' : alert.severity === 'warning' ? '#f59e0b' : '#6b7280'
                      }}
                      onClick={() => setSelectedAlert(alert)}
                    >
                      <div className="flex items-start gap-3 flex-1">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          alert.severity === 'critical' ? 'bg-red-100 dark:bg-red-900/30' :
                          alert.severity === 'warning' ? 'bg-amber-100 dark:bg-amber-900/30' :
                          'bg-gray-100 dark:bg-gray-700'
                        }`}>
                          <AlertCircle className={`w-5 h-5 ${
                            alert.severity === 'critical' ? 'text-red-600 dark:text-red-400' :
                            alert.severity === 'warning' ? 'text-amber-600 dark:text-amber-400' :
                            'text-gray-600 dark:text-gray-400'
                          }`} />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <p className="text-gray-900 dark:text-white">{alert.type}</p>
                            <Badge variant={getSeverityColor(alert.severity)} className="text-xs">
                              {alert.severity}
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{alert.site}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-500">{alert.description}</p>
                          <div className="flex items-center gap-3 mt-2 text-xs text-gray-500 dark:text-gray-500">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {alert.time}
                            </span>
                            <span className="flex items-center gap-1">
                              <Users className="w-3 h-3" />
                              {alert.technician}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant={alert.status === 'open' ? 'destructive' : alert.status === 'in-progress' ? 'default' : 'secondary'}>
                          {alert.status}
                        </Badge>
                        <ChevronRight className="w-5 h-5 text-gray-400" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Maintenance Tab */}
          <TabsContent value="maintenance" className="space-y-6">
            <Card className="border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Wrench className="w-5 h-5 text-blue-600" />
                  Maintenance Activities
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-900">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                      <span className="text-sm text-gray-600 dark:text-gray-400">Completed</span>
                    </div>
                    <p className="text-2xl text-gray-900 dark:text-white">12</p>
                  </div>
                  <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-900">
                    <div className="flex items-center gap-2 mb-2">
                      <Activity className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                      <span className="text-sm text-gray-600 dark:text-gray-400">In Progress</span>
                    </div>
                    <p className="text-2xl text-gray-900 dark:text-white">5</p>
                  </div>
                  <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-900">
                    <div className="flex items-center gap-2 mb-2">
                      <XCircle className="w-5 h-5 text-red-600 dark:text-red-400" />
                      <span className="text-sm text-gray-600 dark:text-gray-400">Overdue</span>
                    </div>
                    <p className="text-2xl text-gray-900 dark:text-white">2</p>
                  </div>
                </div>

                <div className="space-y-3">
                  {maintenanceActivities.map((activity) => (
                    <div key={activity.id} className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <p className="text-gray-900 dark:text-white">{activity.type}</p>
                            <Badge variant={
                              activity.status === 'completed' ? 'secondary' :
                              activity.status === 'in-progress' ? 'default' :
                              'outline'
                            }>
                              {activity.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{activity.site}</p>
                        </div>
                        <div className="text-right text-xs text-gray-500 dark:text-gray-500">
                          <p>{activity.date}</p>
                          <p>{activity.duration}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-gray-600 dark:text-gray-400 mb-2">
                        <span className="flex items-center gap-1">
                          <Users className="w-3 h-3" />
                          {activity.technician}
                        </span>
                        {activity.photos > 0 && (
                          <span className="flex items-center gap-1">
                            <Eye className="w-3 h-3" />
                            {activity.photos} photos
                          </span>
                        )}
                      </div>
                      {activity.notes && (
                        <p className="text-sm text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-900 p-3 rounded">
                          {activity.notes}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Reports Tab */}
          <TabsContent value="reports" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border-2 hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                      <FileText className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-gray-900 dark:text-white mb-1">Monthly Performance Summary</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">Comprehensive overview of all installations</p>
                      <Button className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600">
                        <Download className="w-4 h-4 mr-2" />
                        Download PDF
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                      <Activity className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-gray-900 dark:text-white mb-1">Uptime & Reliability Report</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">System availability and downtime analysis</p>
                      <Button className="w-full bg-gradient-to-r from-blue-500 to-blue-600">
                        <Download className="w-4 h-4 mr-2" />
                        Download PDF
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl flex items-center justify-center shadow-lg">
                      <Wrench className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-gray-900 dark:text-white mb-1">Maintenance Log</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">Complete maintenance history and schedules</p>
                      <Button className="w-full bg-gradient-to-r from-amber-500 to-amber-600">
                        <Download className="w-4 h-4 mr-2" />
                        Download Excel
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                      <TrendingUp className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-gray-900 dark:text-white mb-1">Financial Savings Report</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">Cost savings and ROI analysis</p>
                      <Button className="w-full bg-gradient-to-r from-purple-500 to-purple-600">
                        <Download className="w-4 h-4 mr-2" />
                        Download PDF
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg">
                      <Leaf className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-gray-900 dark:text-white mb-1">Environmental Impact Summary</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">CO₂ reduction and sustainability metrics</p>
                      <Button className="w-full bg-gradient-to-r from-green-500 to-green-600">
                        <Download className="w-4 h-4 mr-2" />
                        Download PDF
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center shadow-lg">
                      <AlertTriangle className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-gray-900 dark:text-white mb-1">Incident Report</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">Alerts, issues, and resolution summary</p>
                      <Button className="w-full bg-gradient-to-r from-red-500 to-red-600">
                        <Download className="w-4 h-4 mr-2" />
                        Download PDF
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Management Tab */}
          <TabsContent value="management" className="space-y-6">
            <Card className="border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-purple-600" />
                  Technician Management
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {['Budi Santoso', 'Siti Nurhaliza', 'Ahmad Fauzi', 'Rina Kusuma'].map((tech, idx) => (
                    <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center text-white">
                          {tech.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <p className="text-gray-900 dark:text-white">{tech}</p>
                          <p className="text-xs text-gray-600 dark:text-gray-400">Region {idx + 1} • {8 + idx * 2} sites</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary">Active</Badge>
                        <Button variant="outline" size="sm">
                          <Settings className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
                <Button className="w-full mt-4" variant="outline">
                  <Users className="w-4 h-4 mr-2" />
                  Add New Technician
                </Button>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="w-5 h-5 text-blue-600" />
                  Alert Thresholds
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm text-gray-700 dark:text-gray-300">Critical Performance Drop</label>
                    <span className="text-sm text-gray-900 dark:text-white">30%</span>
                  </div>
                  <input type="range" min="10" max="50" defaultValue="30" className="w-full" />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm text-gray-700 dark:text-gray-300">Warning Threshold</label>
                    <span className="text-sm text-gray-900 dark:text-white">15%</span>
                  </div>
                  <input type="range" min="5" max="30" defaultValue="15" className="w-full" />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm text-gray-700 dark:text-gray-300">Maintenance Reminder (days)</label>
                    <span className="text-sm text-gray-900 dark:text-white">90</span>
                  </div>
                  <input type="range" min="30" max="180" defaultValue="90" className="w-full" />
                </div>
                <Button className="w-full mt-4">Save Settings</Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Installation Detail Modal */}
      <Dialog open={!!selectedInstallation} onOpenChange={() => setSelectedInstallation(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{selectedInstallation?.name}</DialogTitle>
          </DialogHeader>
          {selectedInstallation && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Current Output</p>
                  <p className="text-2xl text-gray-900 dark:text-white">{selectedInstallation.output} kW</p>
                  <p className="text-xs text-gray-500">of {selectedInstallation.capacity} kW capacity</p>
                </div>
                <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">System Status</p>
                  <Badge className={getStatusColor(selectedInstallation.status)}>
                    {selectedInstallation.status}
                  </Badge>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between py-2 border-b border-gray-200 dark:border-gray-700">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Installation Type</span>
                  <span className="text-sm text-gray-900 dark:text-white">{selectedInstallation.type}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-200 dark:border-gray-700">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Last Maintenance</span>
                  <span className="text-sm text-gray-900 dark:text-white">{selectedInstallation.lastMaintenance}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-200 dark:border-gray-700">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Assigned Technician</span>
                  <span className="text-sm text-gray-900 dark:text-white">{selectedInstallation.technician}</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Efficiency</span>
                  <span className="text-sm text-gray-900 dark:text-white">{((selectedInstallation.output / selectedInstallation.capacity) * 100).toFixed(1)}%</span>
                </div>
              </div>
              <div className="flex gap-2">
                <Button className="flex-1">View Full Details</Button>
                <Button variant="outline" className="flex-1">Schedule Maintenance</Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Alert Detail Modal */}
      <Dialog open={!!selectedAlert} onOpenChange={() => setSelectedAlert(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Alert Details</DialogTitle>
          </DialogHeader>
          {selectedAlert && (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Badge variant={getSeverityColor(selectedAlert.severity)} className="text-sm">
                  {selectedAlert.severity}
                </Badge>
                <Badge variant="outline">{selectedAlert.type}</Badge>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between py-2 border-b border-gray-200 dark:border-gray-700">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Site</span>
                  <span className="text-sm text-gray-900 dark:text-white">{selectedAlert.site}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-200 dark:border-gray-700">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Time Reported</span>
                  <span className="text-sm text-gray-900 dark:text-white">{selectedAlert.time}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-200 dark:border-gray-700">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Assigned To</span>
                  <span className="text-sm text-gray-900 dark:text-white">{selectedAlert.technician}</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Status</span>
                  <Badge variant={selectedAlert.status === 'open' ? 'destructive' : 'default'}>
                    {selectedAlert.status}
                  </Badge>
                </div>
              </div>
              <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Description</p>
                <p className="text-sm text-gray-900 dark:text-white">{selectedAlert.description}</p>
              </div>
              <Button className="w-full">Update Status</Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};