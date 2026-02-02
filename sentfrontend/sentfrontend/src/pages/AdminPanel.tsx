import React from 'react';
import { Shield, Download, FileText, MapPin, BarChart3, AlertTriangle, CheckCircle, Users } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { useLanguage } from '../contexts/LanguageContext';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Progress } from '../components/ui/progress';
import { AdminTechnicianManagement } from '../components/AdminTechnicianManagement';

const regionalSummary = [
  { region: 'Bandung', schools: 45, smes: 28, totalEnergy: 1250, efficiency: 94 },
  { region: 'Cimahi', schools: 23, smes: 15, totalEnergy: 680, efficiency: 91 },
  { region: 'Bekasi', schools: 38, smes: 24, totalEnergy: 1080, efficiency: 93 },
  { region: 'Bogor', schools: 28, smes: 18, totalEnergy: 780, efficiency: 92 },
  { region: 'Depok', schools: 27, smes: 17, totalEnergy: 666, efficiency: 90 },
];

const performanceData = [
  { month: 'May', energy: 2800 },
  { month: 'Jun', energy: 3050 },
  { month: 'Jul', energy: 3200 },
  { month: 'Aug', energy: 3180 },
  { month: 'Sep', energy: 2950 },
  { month: 'Oct', energy: 3456 },
];

const pendingVerifications = [
  {
    id: '1',
    organization: 'SMA Negeri 10 Bandung',
    type: 'School',
    submitDate: '2024-10-25',
    status: 'Pending Review',
  },
  {
    id: '2',
    organization: 'EcoTech Solutions',
    type: 'SME',
    submitDate: '2024-10-26',
    status: 'Pending Review',
  },
  {
    id: '3',
    organization: 'SMK Negeri 8 Cimahi',
    type: 'School',
    submitDate: '2024-10-28',
    status: 'Under Verification',
  },
];

const alerts = [
  {
    id: '1',
    region: 'Bandung',
    type: 'Efficiency Drop',
    severity: 'warning',
    description: '3 installations showing >10% efficiency drop',
    timestamp: '2024-10-29 14:30',
  },
  {
    id: '2',
    region: 'Cimahi',
    type: 'System Offline',
    severity: 'critical',
    description: '1 installation offline for 24+ hours',
    timestamp: '2024-10-29 09:15',
  },
  {
    id: '3',
    region: 'Bogor',
    type: 'Maintenance Overdue',
    severity: 'warning',
    description: '5 installations require scheduled maintenance',
    timestamp: '2024-10-28 16:00',
  },
];

export const AdminPanel: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-gray-900 dark:text-white">{t('adminPanel')}</h2>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Government dashboard for monitoring regional solar performance
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export CSV
          </Button>
          <Button variant="outline">
            <FileText className="w-4 h-4 mr-2" />
            Generate PDF
          </Button>
        </div>
      </div>

      {/* Overall Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-2 border-blue-200 dark:border-blue-900">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Installations</p>
                <p className="text-gray-900 dark:text-white">342</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
                <Shield className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-green-200 dark:border-green-900">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Active Systems</p>
                <p className="text-gray-900 dark:text-white">337</p>
              </div>
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-yellow-200 dark:border-yellow-900">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Avg. Efficiency</p>
                <p className="text-gray-900 dark:text-white">92.5%</p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900/30 rounded-xl flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-red-200 dark:border-red-900">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Active Alerts</p>
                <p className="text-gray-900 dark:text-white">8</p>
              </div>
              <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-xl flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-red-600 dark:text-red-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="regional" className="space-y-6">
        <TabsList>
          <TabsTrigger value="regional">Regional Overview</TabsTrigger>
          <TabsTrigger value="performance">Performance Trends</TabsTrigger>
          <TabsTrigger value="verification">Verification Queue</TabsTrigger>
          <TabsTrigger value="alerts">Regional Alerts</TabsTrigger>
        </TabsList>

        {/* Regional Overview */}
        <TabsContent value="regional" className="space-y-6">
          <Card className="border-2">
            <CardHeader>
              <CardTitle>Regional Summary</CardTitle>
              <CardDescription>Solar installation statistics by region</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Region</TableHead>
                    <TableHead>Schools</TableHead>
                    <TableHead>SMEs</TableHead>
                    <TableHead>Total Energy (kWh)</TableHead>
                    <TableHead>Efficiency</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {regionalSummary.map((region) => (
                    <TableRow key={region.region}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-gray-500" />
                          {region.region}
                        </div>
                      </TableCell>
                      <TableCell>{region.schools}</TableCell>
                      <TableCell>{region.smes}</TableCell>
                      <TableCell>{region.totalEnergy.toLocaleString()}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress value={region.efficiency} className="w-16 h-2" />
                          <span className="text-sm">{region.efficiency}%</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Button variant="outline" size="sm">
                          View Details
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Performance Trends */}
        <TabsContent value="performance" className="space-y-6">
          <Card className="border-2">
            <CardHeader>
              <CardTitle>Regional Energy Performance</CardTitle>
              <CardDescription>Total energy generation trends (kWh)</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                    }}
                  />
                  <Bar dataKey="energy" fill="#fbbf24" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Verification Queue */}
        <TabsContent value="verification" className="space-y-6">
          <Card className="border-2">
            <CardHeader>
              <CardTitle>Pending Verifications</CardTitle>
              <CardDescription>New installations awaiting government verification</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {pendingVerifications.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 border-2 border-gray-200 dark:border-gray-700 rounded-xl hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="text-sm text-gray-900 dark:text-white">{item.organization}</p>
                          <Badge variant="outline">{item.type}</Badge>
                        </div>
                        <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400">
                          <span>Submitted: {new Date(item.submitDate).toLocaleDateString()}</span>
                          <Badge
                            variant="outline"
                            className="border-yellow-500 text-yellow-700 dark:text-yellow-400"
                          >
                            {item.status}
                          </Badge>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-red-600 dark:text-red-400"
                        >
                          Reject
                        </Button>
                        <Button
                          size="sm"
                          className="bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-white"
                        >
                          Approve
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Regional Alerts */}
        <TabsContent value="alerts" className="space-y-6">
          <Card className="border-2">
            <CardHeader>
              <CardTitle>Regional Alerts & Issues</CardTitle>
              <CardDescription>Active alerts across all regions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {alerts.map((alert) => (
                  <div
                    key={alert.id}
                    className={`p-4 rounded-xl border-2 ${
                      alert.severity === 'critical'
                        ? 'bg-red-50 border-red-300 dark:bg-red-900/20 dark:border-red-800'
                        : 'bg-yellow-50 border-yellow-300 dark:bg-yellow-900/20 dark:border-yellow-800'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <Badge
                            variant="outline"
                            className={
                              alert.severity === 'critical'
                                ? 'border-red-500 text-red-700 dark:text-red-400'
                                : 'border-yellow-500 text-yellow-700 dark:text-yellow-400'
                            }
                          >
                            {alert.severity.toUpperCase()}
                          </Badge>
                          <p className="text-sm text-gray-900 dark:text-white">
                            {alert.type} - {alert.region}
                          </p>
                        </div>
                        <p className="text-xs text-gray-600 dark:text-gray-300 mb-2">
                          {alert.description}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{alert.timestamp}</p>
                      </div>
                      <Button size="sm" variant="outline">
                        Investigate
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Admin Technician Management */}
      <AdminTechnicianManagement />
    </div>
  );
};