import React from 'react';
import {
  AlertTriangle,
  CheckCircle,
  Clock,
  TrendingUp,
  MapPin,
  Zap,
  Calendar,
  Package,
  ArrowRight,
  Wrench,
  Users,
  Target,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { useLanguage } from '../contexts/LanguageContext';

interface Job {
  id: string;
  customer: string;
  location: string;
  type: string;
  priority: 'critical' | 'high' | 'medium' | 'low';
  assignedTime: string;
  status: 'accepted' | 'en-route' | 'on-site' | 'pending';
  systemSize: string;
  estimatedDuration: string;
}

const todaysJobs: Job[] = [
  {
    id: 'J-2024-1147',
    customer: 'SMA Negeri 1 Bandung',
    location: 'Jl. Ir. H. Juanda No.93, Bandung',
    type: 'Inverter Fault',
    priority: 'critical',
    assignedTime: '08:30',
    status: 'accepted',
    systemSize: '25 kWp',
    estimatedDuration: '2-3 hours',
  },
  {
    id: 'J-2024-1148',
    customer: 'CV Mitra Jaya',
    location: 'Jl. Asia Afrika No.45, Bandung',
    type: 'Panel Cleaning',
    priority: 'medium',
    assignedTime: '13:00',
    status: 'pending',
    systemSize: '15 kWp',
    estimatedDuration: '1 hour',
  },
  {
    id: 'J-2024-1149',
    customer: 'SDN 3 Cianjur',
    location: 'Jl. Veteran No.12, Cianjur',
    type: 'Routine Maintenance',
    priority: 'low',
    assignedTime: '15:30',
    status: 'pending',
    systemSize: '18 kWp',
    estimatedDuration: '1.5 hours',
  },
];

const unassignedAlerts = [
  {
    id: 'A-2024-3421',
    customer: 'SMK Negeri 2 Cimahi',
    location: 'Jl. Kamarung No.69, Cimahi',
    type: 'Voltage Drop',
    priority: 'high' as const,
    triggeredTime: '25 minutes ago',
    systemSize: '30 kWp',
    hasPhotos: true,
  },
  {
    id: 'A-2024-3422',
    customer: 'UD Karya Mandiri',
    location: 'Jl. Soekarno-Hatta No.280, Bandung',
    type: 'Temperature Alert',
    priority: 'medium' as const,
    triggeredTime: '1 hour ago',
    systemSize: '20 kWp',
    hasPhotos: false,
  },
  {
    id: 'A-2024-3423',
    customer: 'Kantor Camat Lembang',
    location: 'Jl. Raya Lembang No.242, Lembang',
    type: 'Communication Error',
    priority: 'medium' as const,
    triggeredTime: '2 hours ago',
    systemSize: '12 kWp',
    hasPhotos: false,
  },
];

export const TechnicianHome: React.FC = () => {
  const { t } = useLanguage();

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical':
        return 'border-red-500 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400';
      case 'high':
        return 'border-orange-500 bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-400';
      case 'medium':
        return 'border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400';
      default:
        return 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'on-site':
        return 'border-purple-500 text-purple-700 dark:text-purple-400 bg-purple-50 dark:bg-purple-900/20';
      case 'en-route':
        return 'border-blue-500 text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20';
      case 'accepted':
        return 'border-cyan-500 text-cyan-700 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-900/20';
      default:
        return 'border-gray-500 text-gray-700 dark:text-gray-400 bg-gray-50 dark:bg-gray-900/20';
    }
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-blue-900 dark:to-cyan-900 rounded-2xl p-6 md:p-8 text-white">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="mb-2">Good Morning, Budi! 👋</h1>
            <p className="text-blue-100 dark:text-blue-200">
              You have 3 jobs scheduled today and 3 new alerts to review
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="secondary"
              className="bg-white/20 hover:bg-white/30 text-white border-white/30"
            >
              <Calendar className="w-4 h-4 mr-2" />
              View Schedule
            </Button>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        <Card className="border-2 border-blue-200 dark:border-blue-900">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
                <Wrench className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </div>
            </div>
            <p className="text-gray-900 dark:text-white mb-1">3</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">Active Jobs</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-red-200 dark:border-red-900">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 bg-red-100 dark:bg-red-900/30 rounded-xl flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400" />
              </div>
            </div>
            <p className="text-gray-900 dark:text-white mb-1">1</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">Overdue Tasks</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-green-200 dark:border-green-900">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center">
                <Clock className="w-5 h-5 text-green-600 dark:text-green-400" />
              </div>
            </div>
            <p className="text-gray-900 dark:text-white mb-1">45m</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">Avg Response</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-purple-200 dark:border-purple-900">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center">
                <Target className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              </div>
            </div>
            <p className="text-gray-900 dark:text-white mb-1">94%</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">Resolution Rate</p>
          </CardContent>
        </Card>
      </div>

      {/* My Tasks Section */}
      <Card className="border-2">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Wrench className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                My Tasks Today
              </CardTitle>
              <CardDescription>Assigned jobs for November 24, 2024</CardDescription>
            </div>
            <Button variant="ghost" size="sm" className="text-blue-600 dark:text-blue-400">
              View All
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {todaysJobs.map((job) => (
              <div
                key={job.id}
                className="p-4 border-2 rounded-xl hover:border-blue-400 dark:hover:border-blue-600 transition-all cursor-pointer bg-white dark:bg-gray-900"
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="text-sm text-gray-900 dark:text-white">{job.customer}</span>
                      <Badge variant="outline" className={getPriorityColor(job.priority)}>
                        {job.priority.toUpperCase()}
                      </Badge>
                      <Badge variant="outline" className={getStatusColor(job.status)}>
                        {job.status.replace('-', ' ').toUpperCase()}
                      </Badge>
                    </div>
                    <div className="flex flex-col gap-1 text-xs text-gray-600 dark:text-gray-400">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {job.location}
                      </div>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="flex items-center gap-1">
                          <AlertTriangle className="w-3 h-3" />
                          {job.type}
                        </span>
                        <span className="flex items-center gap-1">
                          <Zap className="w-3 h-3" />
                          {job.systemSize}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          Assigned: {job.assignedTime}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button size="sm" variant="outline">
                      <MapPin className="w-3 h-3 mr-1" />
                      Navigate
                    </Button>
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                      View Details
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Unassigned Alerts Section */}
      <Card className="border-2">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                Unassigned Alerts
              </CardTitle>
              <CardDescription>New alerts waiting for technician assignment</CardDescription>
            </div>
            <Button variant="ghost" size="sm" className="text-orange-600 dark:text-orange-400">
              View All
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {unassignedAlerts.map((alert) => (
              <div
                key={alert.id}
                className="p-4 border-2 border-dashed border-orange-300 dark:border-orange-700 rounded-xl hover:border-orange-500 dark:hover:border-orange-500 transition-all bg-orange-50/50 dark:bg-orange-900/10"
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="text-sm text-gray-900 dark:text-white">{alert.customer}</span>
                      <Badge variant="outline" className={getPriorityColor(alert.priority)}>
                        {alert.priority.toUpperCase()}
                      </Badge>
                      {alert.hasPhotos && (
                        <Badge variant="outline" className="border-blue-500 text-blue-700 dark:text-blue-400">
                          📷 PHOTOS
                        </Badge>
                      )}
                    </div>
                    <div className="flex flex-col gap-1 text-xs text-gray-600 dark:text-gray-400">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {alert.location}
                      </div>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="flex items-center gap-1">
                          <AlertTriangle className="w-3 h-3" />
                          {alert.type}
                        </span>
                        <span className="flex items-center gap-1">
                          <Zap className="w-3 h-3" />
                          {alert.systemSize}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {alert.triggeredTime}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button size="sm" variant="outline">
                      View Details
                    </Button>
                    <Button
                      size="sm"
                      className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white"
                    >
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Accept Job
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        <Button
          variant="outline"
          className="h-auto py-6 flex-col gap-2 border-2 hover:border-blue-500 dark:hover:border-blue-500"
        >
          <Package className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          <span className="text-sm">Inventory</span>
        </Button>
        <Button
          variant="outline"
          className="h-auto py-6 flex-col gap-2 border-2 hover:border-purple-500 dark:hover:border-purple-500"
        >
          <Calendar className="w-6 h-6 text-purple-600 dark:text-purple-400" />
          <span className="text-sm">Schedule</span>
        </Button>
        <Button
          variant="outline"
          className="h-auto py-6 flex-col gap-2 border-2 hover:border-green-500 dark:hover:border-green-500"
        >
          <TrendingUp className="w-6 h-6 text-green-600 dark:text-green-400" />
          <span className="text-sm">Performance</span>
        </Button>
        <Button
          variant="outline"
          className="h-auto py-6 flex-col gap-2 border-2 hover:border-cyan-500 dark:hover:border-cyan-500"
        >
          <Users className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
          <span className="text-sm">Team</span>
        </Button>
      </div>
    </div>
  );
};
