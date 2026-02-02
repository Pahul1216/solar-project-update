import React, { useState, useEffect } from 'react';
import { Activity, AlertTriangle, CheckCircle, XCircle, Wrench, Calendar, TrendingDown } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { useLanguage } from '../contexts/LanguageContext';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { SupportTicketForm } from '../components/SupportTicketForm';
import healthService from '../services/healthService';
import type { PanelDetail } from '../services/healthService';

type HealthStatus = 'active' | 'inactive' | 'maintenance' | 'good' | 'warning' | 'critical';

interface Panel {
  id: string;
  name: string;
  location: string;
  capacity: number;
  status: HealthStatus;
  latestData?: {
    _id: string;
    voltage: number;
    current: number;
    temperature: number;
    energyProduced: number;
  };
  recentAlerts?: any[];
}

interface Anomaly {
  id: string;
  panel?: {
    name: string;
  };
  type: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  message: string;
  createdAt: string;
}

export const HealthMaintenance = () => {
  const { t } = useLanguage();
  const [panels, setPanels] = useState<PanelDetail[]>([
    {
      id: 'panel-1',
      name: 'Main Roof Panel',
      status: 'good',
      health: 'Excellent',
      capacityKW: 320,
      installationDate: '2022-03-15',
      lastMaintenanceDate: '2023-05-20',
      voltage: 48.2,
      current: 8.5,
      temperature: 32.1
    },
    {
      id: 'panel-2',
      name: 'East Wing Panel',
      status: 'warning',
      health: 'Fair',
      capacityKW: 280,
      installationDate: '2021-11-30',
      lastMaintenanceDate: '2023-04-15',
      voltage: 42.8,
      current: 7.2,
      temperature: 38.4
    },
    {
      id: 'panel-3',
      name: 'West Wing Panel',
      status: 'good',
      health: 'Good',
      capacityKW: 300,
      installationDate: '2022-01-22',
      lastMaintenanceDate: '2023-05-10',
      voltage: 47.1,
      current: 8.1,
      temperature: 30.7
    },
    {
      id: 'panel-4',
      name: 'South Parking Panel',
      status: 'critical',
      health: 'Poor',
      capacityKW: 400,
      installationDate: '2020-08-14',
      lastMaintenanceDate: '2022-12-05',
      voltage: 12.3,
      current: 1.2,
      temperature: 45.2
    }
  ]);
  const [anomalies, setAnomalies] = useState<Anomaly[]>([
    {
      id: 'anomaly-1',
      panel: {
        name: 'South Parking Panel'
      },
      type: 'voltage_drop',
      severity: 'critical',
      message: 'Significant voltage drop detected. Possible connection issue.',
      createdAt: '2023-06-15 14:32:18'
    },
    {
      id: 'anomaly-2',
      panel: {
        name: 'East Wing Panel'
      },
      type: 'temperature_warning',
      severity: 'high',
      message: 'Panel temperature exceeds normal operating range.',
      createdAt: '2023-06-15 11:45:33'
    },
    {
      id: 'anomaly-3',
      panel: {
        name: 'Main Roof Panel'
      },
      type: 'efficiency_optimization',
      severity: 'medium',
      message: 'Panel efficiency can be improved by 5% with cleaning.',
      createdAt: '2023-06-14 09:15:22'
    }
  ]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null as string | null);

  // Use dummy data instead of fetching from API
  useEffect(() => {
    // Set loading to false since we're using dummy data
    setLoading(false);
  }, []);

  const getStatusIcon = (status: HealthStatus) => {
    switch (status) {
      case 'good':
      case 'active':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'warning':
      case 'maintenance':
        return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
      case 'critical':
      case 'inactive':
        return <XCircle className="w-5 h-5 text-red-500" />;
      default:
        return <CheckCircle className="w-5 h-5 text-green-500" />;
    }
  };

  const getStatusColor = (status: HealthStatus) => {
    switch (status) {
      case 'good':
      case 'active':
        return 'bg-green-100 border-green-300 dark:bg-green-900/30 dark:border-green-700';
      case 'warning':
      case 'maintenance':
        return 'bg-yellow-100 border-yellow-300 dark:bg-yellow-900/30 dark:border-yellow-700';
      case 'critical':
      case 'inactive':
        return 'bg-red-100 border-red-300 dark:bg-red-900/30 dark:border-red-700';
      default:
        return 'bg-green-100 border-green-300 dark:bg-green-900/30 dark:border-green-700';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'low':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'high':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400';
      case 'critical':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const healthCounts = {
    good: panels.filter((p) => p.status === 'good' || p.status === 'active').length,
    warning: panels.filter((p) => p.status === 'warning' || p.status === 'maintenance').length,
    critical: panels.filter((p) => p.status === 'critical' || p.status === 'inactive').length,
  };

  if (loading) {
    return <div className="p-6">Loading health data...</div>;
  }

  if (error) {
    return <div className="p-6 text-red-500">Error: {error}</div>;
  }

  return (
    <div className="space-y-6">
      {/* Health Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-2 border-green-200 dark:border-green-900">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Healthy Panels</p>
                <p className="text-gray-900 dark:text-white">{healthCounts.good}</p>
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
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Needs Attention</p>
                <p className="text-gray-900 dark:text-white">{healthCounts.warning}</p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900/30 rounded-xl flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-red-200 dark:border-red-900">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Critical Issues</p>
                <p className="text-gray-900 dark:text-white">{healthCounts.critical}</p>
              </div>
              <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-xl flex items-center justify-center">
                <XCircle className="w-6 h-6 text-red-600 dark:text-red-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">System Overview</TabsTrigger>
          <TabsTrigger value="anomalies">Recent Anomalies</TabsTrigger>
          <TabsTrigger value="maintenance">Maintenance</TabsTrigger>
        </TabsList>

        {/* System Overview */}
        <TabsContent value="overview" className="space-y-4">
          <Card className="border-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                Panel Status
              </CardTitle>
              <CardDescription>Detailed health status of all solar panels</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {panels.map((panel) => (
                  <div
                    key={panel.id}
                    className={`border-2 rounded-xl p-4 ${getStatusColor(panel.status as HealthStatus)} transition-all hover:shadow-md`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-medium text-gray-900 dark:text-white">{panel.name}</h3>
                        <p className="text-xs text-gray-600 dark:text-gray-400">Installation: {panel.installationDate}</p>
                      </div>
                      {getStatusIcon(panel.status as HealthStatus)}
                    </div>
                    
                    <div className="grid grid-cols-3 gap-2 mb-3">
                      <div className="text-center">
                        <p className="text-xs text-gray-600 dark:text-gray-400">Voltage</p>
                        <p className="text-sm font-medium text-gray-900 dark:text-white">
                          {panel.voltage?.toFixed(1) || 'N/A'}V
                        </p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-gray-600 dark:text-gray-400">Current</p>
                        <p className="text-sm font-medium text-gray-900 dark:text-white">
                          {panel.current?.toFixed(1) || 'N/A'}A
                        </p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-gray-600 dark:text-gray-400">Temp</p>
                        <p className="text-sm font-medium text-gray-900 dark:text-white">
                          {panel.temperature?.toFixed(1) || 'N/A'}°C
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-600 dark:text-gray-400">
                        {panel.capacityKW}W Capacity
                      </span>
                      <Badge variant="outline" className="text-xs capitalize">
                        {panel.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Recent Anomalies */}
        <TabsContent value="anomalies" className="space-y-4">
          <Card className="border-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
                Recent Anomalies
              </CardTitle>
              <CardDescription>Latest system alerts and warnings</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {anomalies.length === 0 ? (
                  <p className="text-center text-gray-500 dark:text-gray-400 py-8">
                    No recent anomalies detected
                  </p>
                ) : (
                  anomalies.map((anomaly) => (
                    <div
                      key={anomaly.id}
                      className="flex items-start justify-between p-4 border-2 border-gray-200 dark:border-gray-700 rounded-xl hover:shadow-md transition-shadow"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-medium text-gray-900 dark:text-white">
                            {anomaly.panel?.name || 'Unknown Panel'}
                          </h3>
                          <Badge className={getSeverityColor(anomaly.severity)}>
                            {anomaly.severity}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                          {anomaly.message}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {anomaly.createdAt}
                        </p>
                      </div>
                      <div className="ml-4">
                        <Badge variant="outline" className="capitalize">
                          {anomaly.type.replace('_', ' ')}
                        </Badge>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Maintenance */}
        <TabsContent value="maintenance" className="space-y-4">
          <Card className="border-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wrench className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                Maintenance Requests
              </CardTitle>
              <CardDescription>Request maintenance or view pending tickets</CardDescription>
            </CardHeader>
            <CardContent>
              <SupportTicketForm />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default HealthMaintenance;