import React, { useState } from 'react';
import { AlertTriangle, MapPin, Zap, TrendingDown, Calendar, Building2, CheckCircle2, Clock } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { useLanguage } from '../contexts/LanguageContext';

type AlertSeverity = 'critical' | 'high' | 'medium' | 'low';
type AlertStatus = 'unassigned' | 'assigned' | 'in-progress' | 'resolved';

interface Alert {
  id: string;
  schoolName: string;
  location: string;
  systemStatus: 'offline' | 'degraded' | 'warning' | 'normal';
  alertType: string;
  severity: AlertSeverity;
  triggeredAt: string;
  currentOutput: number;
  expectedOutput: number;
  status: AlertStatus;
  assignedTo?: string;
  contactPerson: string;
  contactNumber: string;
  systemSize: string;
  lastMaintenance: string;
}

const mockAlerts: Alert[] = [
  {
    id: 'ALT-001',
    schoolName: 'SMA Negeri 1 Bandung',
    location: 'Jl. Ir. H. Juanda No.93, Bandung',
    systemStatus: 'offline',
    alertType: 'System Offline',
    severity: 'critical',
    triggeredAt: '2024-11-24 08:30',
    currentOutput: 0,
    expectedOutput: 5200,
    status: 'unassigned',
    contactPerson: 'Budi Santoso',
    contactNumber: '+62 812-3456-7890',
    systemSize: '25 kWp',
    lastMaintenance: '2024-10-15',
  },
  {
    id: 'ALT-002',
    schoolName: 'Green Energy SME',
    location: 'Jl. Asia Afrika No.8, Bandung',
    systemStatus: 'degraded',
    alertType: 'Low Output Detection',
    severity: 'high',
    triggeredAt: '2024-11-24 07:15',
    currentOutput: 2100,
    expectedOutput: 4800,
    status: 'unassigned',
    contactPerson: 'Siti Rahayu',
    contactNumber: '+62 813-4567-8901',
    systemSize: '18 kWp',
    lastMaintenance: '2024-11-01',
  },
  {
    id: 'ALT-003',
    schoolName: 'SMK Negeri 5 Cimahi',
    location: 'Jl. Raya Cibeureum, Cimahi',
    systemStatus: 'warning',
    alertType: 'Inverter Temperature High',
    severity: 'medium',
    triggeredAt: '2024-11-24 06:45',
    currentOutput: 3800,
    expectedOutput: 4200,
    status: 'unassigned',
    contactPerson: 'Ahmad Hidayat',
    contactNumber: '+62 814-5678-9012',
    systemSize: '20 kWp',
    lastMaintenance: '2024-10-20',
  },
  {
    id: 'ALT-004',
    schoolName: 'Tech Solutions Ltd',
    location: 'Jl. Pasteur No.45, Bandung',
    systemStatus: 'offline',
    alertType: 'Communication Lost',
    severity: 'critical',
    triggeredAt: '2024-11-24 09:00',
    currentOutput: 0,
    expectedOutput: 6500,
    status: 'assigned',
    assignedTo: 'Andi Wijaya',
    contactPerson: 'Dedi Kurniawan',
    contactNumber: '+62 815-6789-0123',
    systemSize: '30 kWp',
    lastMaintenance: '2024-11-05',
  },
  {
    id: 'ALT-005',
    schoolName: 'SMA Negeri 3 Bandung',
    location: 'Jl. Belitung No.8, Bandung',
    systemStatus: 'warning',
    alertType: 'Panel Efficiency Drop',
    severity: 'medium',
    triggeredAt: '2024-11-23 14:20',
    currentOutput: 4500,
    expectedOutput: 5500,
    status: 'unassigned',
    contactPerson: 'Rina Marlina',
    contactNumber: '+62 816-7890-1234',
    systemSize: '22 kWp',
    lastMaintenance: '2024-09-30',
  },
];

export const TechnicianAlerts: React.FC = () => {
  const { t } = useLanguage();
  const [alerts, setAlerts] = useState<Alert[]>(mockAlerts);
  const [filter, setFilter] = useState<'all' | 'unassigned' | 'assigned'>('all');

  const handleAcceptJob = (alertId: string) => {
    setAlerts((prev) =>
      prev.map((alert) =>
        alert.id === alertId
          ? { ...alert, status: 'assigned', assignedTo: 'Current User' }
          : alert
      )
    );
  };

  const getSeverityColor = (severity: AlertSeverity) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-100 border-red-300 dark:bg-red-900/20 dark:border-red-800';
      case 'high':
        return 'bg-orange-100 border-orange-300 dark:bg-orange-900/20 dark:border-orange-800';
      case 'medium':
        return 'bg-yellow-100 border-yellow-300 dark:bg-yellow-900/20 dark:border-yellow-800';
      case 'low':
        return 'bg-blue-100 border-blue-300 dark:bg-blue-900/20 dark:border-blue-800';
    }
  };

  const getSeverityBadgeColor = (severity: AlertSeverity) => {
    switch (severity) {
      case 'critical':
        return 'border-red-500 text-red-700 dark:text-red-400';
      case 'high':
        return 'border-orange-500 text-orange-700 dark:text-orange-400';
      case 'medium':
        return 'border-yellow-600 text-yellow-700 dark:text-yellow-400';
      case 'low':
        return 'border-blue-500 text-blue-700 dark:text-blue-400';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'offline':
        return 'border-red-500 text-red-700 dark:text-red-400';
      case 'degraded':
        return 'border-orange-500 text-orange-700 dark:text-orange-400';
      case 'warning':
        return 'border-yellow-600 text-yellow-700 dark:text-yellow-400';
      default:
        return 'border-green-500 text-green-700 dark:text-green-400';
    }
  };

  const filteredAlerts = alerts.filter((alert) => {
    if (filter === 'all') return true;
    if (filter === 'unassigned') return alert.status === 'unassigned';
    if (filter === 'assigned') return alert.status === 'assigned' || alert.status === 'in-progress';
    return true;
  });

  const unassignedCount = alerts.filter((a) => a.status === 'unassigned').length;
  const assignedCount = alerts.filter((a) => a.status === 'assigned' || a.status === 'in-progress').length;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-gray-900 dark:text-white">System Alerts</h2>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Active alerts requiring technician attention
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-2 border-red-200 dark:border-red-900">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Unassigned Alerts</p>
                <p className="text-gray-900 dark:text-white">{unassignedCount}</p>
              </div>
              <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-xl flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-red-600 dark:text-red-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-blue-200 dark:border-blue-900">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">My Assigned</p>
                <p className="text-gray-900 dark:text-white">{assignedCount}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-purple-200 dark:border-purple-900">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Avg Response Time</p>
                <p className="text-gray-900 dark:text-white">2.3 hrs</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filter Buttons */}
      <div className="flex flex-wrap gap-2">
        <Button
          variant={filter === 'all' ? 'default' : 'outline'}
          onClick={() => setFilter('all')}
          className={filter === 'all' ? 'bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600' : ''}
        >
          All Alerts ({alerts.length})
        </Button>
        <Button
          variant={filter === 'unassigned' ? 'default' : 'outline'}
          onClick={() => setFilter('unassigned')}
          className={filter === 'unassigned' ? 'bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600' : ''}
        >
          Unassigned ({unassignedCount})
        </Button>
        <Button
          variant={filter === 'assigned' ? 'default' : 'outline'}
          onClick={() => setFilter('assigned')}
          className={filter === 'assigned' ? 'bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600' : ''}
        >
          My Jobs ({assignedCount})
        </Button>
      </div>

      {/* Alert Cards */}
      <div className="space-y-4">
        {filteredAlerts.map((alert) => (
          <Card
            key={alert.id}
            className={`border-2 ${getSeverityColor(alert.severity)} transition-all hover:shadow-lg`}
          >
            <CardHeader>
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-12 h-12 bg-white dark:bg-gray-800 rounded-xl flex items-center justify-center border-2 border-gray-200 dark:border-gray-700">
                      <Building2 className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <CardTitle className="text-base">{alert.schoolName}</CardTitle>
                        <Badge variant="outline" className={getSeverityBadgeColor(alert.severity)}>
                          {alert.severity.toUpperCase()}
                        </Badge>
                        {alert.status === 'assigned' && (
                          <Badge variant="outline" className="border-blue-500 text-blue-700 dark:text-blue-400">
                            ASSIGNED
                          </Badge>
                        )}
                      </div>
                      <CardDescription className="text-xs flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {alert.location}
                      </CardDescription>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-3">
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Alert Type</p>
                      <p className="text-sm text-gray-900 dark:text-white">{alert.alertType}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">System Status</p>
                      <Badge variant="outline" className={getStatusColor(alert.systemStatus)}>
                        {alert.systemStatus.toUpperCase()}
                      </Badge>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Current Output</p>
                      <div className="flex items-center gap-1">
                        <Zap className="w-4 h-4 text-yellow-500" />
                        <p className="text-sm text-gray-900 dark:text-white">{alert.currentOutput} W</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Expected Output</p>
                      <div className="flex items-center gap-1">
                        <TrendingDown className="w-4 h-4 text-gray-500" />
                        <p className="text-sm text-gray-900 dark:text-white">{alert.expectedOutput} W</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 p-3 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Contact Person</p>
                      <p className="text-sm text-gray-900 dark:text-white">{alert.contactPerson}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Phone</p>
                      <p className="text-sm text-blue-600 dark:text-blue-400">{alert.contactNumber}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">System Size</p>
                      <p className="text-sm text-gray-900 dark:text-white">{alert.systemSize}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Last Maintenance</p>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-gray-500" />
                        <p className="text-sm text-gray-900 dark:text-white">{alert.lastMaintenance}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    Triggered: {alert.triggeredAt}
                  </div>
                </div>

                <div className="flex flex-row lg:flex-col gap-2">
                  {alert.status === 'unassigned' ? (
                    <Button
                      onClick={() => handleAcceptJob(alert.id)}
                      className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white w-full lg:w-auto"
                    >
                      Accept Job
                    </Button>
                  ) : alert.status === 'assigned' && alert.assignedTo === 'Current User' ? (
                    <Button
                      variant="outline"
                      className="border-blue-500 text-blue-600 dark:text-blue-400 w-full lg:w-auto"
                    >
                      Start Work
                    </Button>
                  ) : (
                    <Badge variant="outline" className="border-gray-500 text-gray-700 dark:text-gray-400">
                      Assigned to {alert.assignedTo}
                    </Badge>
                  )}
                  <Button variant="outline" className="w-full lg:w-auto">
                    View Details
                  </Button>
                </div>
              </div>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  );
};
