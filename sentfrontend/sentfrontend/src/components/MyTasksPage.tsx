import React, { useState } from 'react';
import {
  MapPin,
  Clock,
  Zap,
  Navigation,
  MessageSquare,
  MoreVertical,
  CheckCircle,
  Play,
  Pause,
  FileText,
  Phone,
  AlertTriangle,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { useLanguage } from '../contexts/LanguageContext';

interface Task {
  id: string;
  customer: string;
  location: string;
  type: string;
  priority: 'critical' | 'high' | 'medium' | 'low';
  status: 'accepted' | 'en-route' | 'on-site' | 'paused' | 'completed';
  assignedTime: string;
  startTime?: string;
  estimatedCompletion?: string;
  systemSize: string;
  distance: string;
  currentOutput?: string;
  temperature?: string;
  contactPerson: string;
  contactPhone: string;
  notes?: string;
}

const activeTasks: Task[] = [
  {
    id: 'J-2024-1147',
    customer: 'SMA Negeri 1 Bandung',
    location: 'Jl. Ir. H. Juanda No.93, Bandung',
    type: 'Inverter Fault',
    priority: 'critical',
    status: 'on-site',
    assignedTime: '08:30',
    startTime: '09:15',
    estimatedCompletion: '11:30',
    systemSize: '25 kWp',
    distance: '5.2 km',
    currentOutput: '18.5 kW',
    temperature: '42°C',
    contactPerson: 'Ibu Siti Rahayu',
    contactPhone: '+62 812 3456 7890',
    notes: 'Inverter C showing high temperature warnings',
  },
  {
    id: 'J-2024-1148',
    customer: 'CV Mitra Jaya',
    location: 'Jl. Asia Afrika No.45, Bandung',
    type: 'Panel Cleaning',
    priority: 'medium',
    status: 'accepted',
    assignedTime: '13:00',
    systemSize: '15 kWp',
    distance: '8.7 km',
    currentOutput: '11.2 kW',
    temperature: '38°C',
    contactPerson: 'Pak Ahmad Wijaya',
    contactPhone: '+62 813 9876 5432',
  },
  {
    id: 'J-2024-1149',
    customer: 'SDN 3 Cianjur',
    location: 'Jl. Veteran No.12, Cianjur',
    type: 'Routine Maintenance',
    priority: 'low',
    status: 'accepted',
    assignedTime: '15:30',
    systemSize: '18 kWp',
    distance: '15.3 km',
    currentOutput: '14.1 kW',
    temperature: '36°C',
    contactPerson: 'Ibu Dewi Lestari',
    contactPhone: '+62 814 5566 7788',
  },
];

const completedTasks: Task[] = [
  {
    id: 'J-2024-1145',
    customer: 'SMK Negeri 4 Bandung',
    location: 'Jl. Kliningan No.6, Bandung',
    type: 'Cable Replacement',
    priority: 'high',
    status: 'completed',
    assignedTime: '07:00',
    startTime: '07:30',
    estimatedCompletion: '09:00',
    systemSize: '20 kWp',
    distance: '6.8 km',
    contactPerson: 'Pak Dedi Mulyadi',
    contactPhone: '+62 811 2233 4455',
    notes: 'Replaced damaged DC cables in String A. System now operating normally.',
  },
  {
    id: 'J-2024-1142',
    customer: 'UD Sejahtera Abadi',
    location: 'Jl. Soekarno-Hatta No.100, Bandung',
    type: 'Monitoring System Update',
    priority: 'medium',
    status: 'completed',
    assignedTime: '10:00',
    startTime: '10:30',
    estimatedCompletion: '11:00',
    systemSize: '12 kWp',
    distance: '4.1 km',
    contactPerson: 'Ibu Rina Susanti',
    contactPhone: '+62 815 1122 3344',
    notes: 'Updated firmware and recalibrated sensors. All systems operational.',
  },
];

export const MyTasksPage: React.FC = () => {
  const { t } = useLanguage();
  const [tasks, setTasks] = useState(activeTasks);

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
      case 'paused':
        return 'border-orange-500 text-orange-700 dark:text-orange-400 bg-orange-50 dark:bg-orange-900/20';
      case 'completed':
        return 'border-green-500 text-green-700 dark:text-green-400 bg-green-50 dark:bg-green-900/20';
      default:
        return 'border-gray-500 text-gray-700 dark:text-gray-400 bg-gray-50 dark:bg-gray-900/20';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'on-site':
        return <AlertTriangle className="w-4 h-4" />;
      case 'en-route':
        return <Navigation className="w-4 h-4" />;
      case 'accepted':
        return <CheckCircle className="w-4 h-4" />;
      case 'paused':
        return <Pause className="w-4 h-4" />;
      case 'completed':
        return <CheckCircle className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const renderTaskCard = (task: Task) => (
    <Card key={task.id} className="border-2 hover:border-blue-400 dark:hover:border-blue-600 transition-all">
      <CardContent className="pt-6">
        <div className="space-y-4">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-3">
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <h3 className="text-gray-900 dark:text-white">{task.customer}</h3>
                <Badge variant="outline" className={getPriorityColor(task.priority)}>
                  {task.priority.toUpperCase()}
                </Badge>
                <Badge variant="outline" className={getStatusColor(task.status)}>
                  <span className="flex items-center gap-1">
                    {getStatusIcon(task.status)}
                    {task.status.replace('-', ' ').toUpperCase()}
                  </span>
                </Badge>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{task.type}</p>
              {task.notes && (
                <p className="text-xs text-gray-500 dark:text-gray-400 italic">{task.notes}</p>
              )}
            </div>
          </div>

          {/* System Metrics */}
          {task.currentOutput && task.temperature && (
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <Zap className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span className="text-xs text-gray-600 dark:text-gray-400">Current Output</span>
                </div>
                <p className="text-sm text-gray-900 dark:text-white">{task.currentOutput}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{task.systemSize} capacity</p>
              </div>
              <div className="p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <AlertTriangle className="w-4 h-4 text-red-600 dark:text-red-400" />
                  <span className="text-xs text-gray-600 dark:text-gray-400">Temperature</span>
                </div>
                <p className="text-sm text-gray-900 dark:text-white">{task.temperature}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {parseInt(task.temperature) > 40 ? 'Above normal' : 'Normal range'}
                </p>
              </div>
            </div>
          )}

          {/* Job Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl text-sm">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-gray-500 dark:text-gray-400" />
              <div className="flex-1">
                <p className="text-xs text-gray-500 dark:text-gray-400">Location</p>
                <p className="text-gray-900 dark:text-white text-xs">{task.location}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-gray-500 dark:text-gray-400" />
              <div className="flex-1">
                <p className="text-xs text-gray-500 dark:text-gray-400">Assigned</p>
                <p className="text-gray-900 dark:text-white text-xs">
                  {task.assignedTime}
                  {task.startTime && ` • Started ${task.startTime}`}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-gray-500 dark:text-gray-400" />
              <div className="flex-1">
                <p className="text-xs text-gray-500 dark:text-gray-400">Contact</p>
                <p className="text-gray-900 dark:text-white text-xs">{task.contactPerson}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Navigation className="w-4 h-4 text-gray-500 dark:text-gray-400" />
              <div className="flex-1">
                <p className="text-xs text-gray-500 dark:text-gray-400">Distance</p>
                <p className="text-gray-900 dark:text-white text-xs">{task.distance}</p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-2">
            {task.status === 'accepted' && (
              <Button size="sm" className="flex-1 md:flex-none bg-blue-600 hover:bg-blue-700 text-white">
                <Play className="w-4 h-4 mr-2" />
                Start Job
              </Button>
            )}
            {task.status === 'on-site' && (
              <>
                <Button size="sm" variant="outline" className="flex-1 md:flex-none">
                  <Pause className="w-4 h-4 mr-2" />
                  Pause
                </Button>
                <Button
                  size="sm"
                  className="flex-1 md:flex-none bg-green-600 hover:bg-green-700 text-white"
                >
                  <FileText className="w-4 h-4 mr-2" />
                  Complete Report
                </Button>
              </>
            )}
            <Button size="sm" variant="outline" className="flex-1 md:flex-none">
              <Navigation className="w-4 h-4 mr-2" />
              Navigate
            </Button>
            <Button size="sm" variant="outline" className="flex-1 md:flex-none">
              <MessageSquare className="w-4 h-4 mr-2" />
              Chat
            </Button>
            <Button size="sm" variant="outline" className="flex-1 md:flex-none">
              View System
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div>
        <h1 className="text-gray-900 dark:text-white mb-2">My Tasks</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Track and manage all your assigned jobs
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        <Card className="border-2 border-purple-200 dark:border-purple-900">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              </div>
            </div>
            <p className="text-gray-900 dark:text-white mb-1">1</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">On Site</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-blue-200 dark:border-blue-900">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
                <Navigation className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </div>
            </div>
            <p className="text-gray-900 dark:text-white mb-1">0</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">En Route</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-cyan-200 dark:border-cyan-900">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 bg-cyan-100 dark:bg-cyan-900/30 rounded-xl flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
              </div>
            </div>
            <p className="text-gray-900 dark:text-white mb-1">2</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">Accepted</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-green-200 dark:border-green-900">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
              </div>
            </div>
            <p className="text-gray-900 dark:text-white mb-1">2</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">Completed Today</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="active" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="active">Active Jobs ({activeTasks.length})</TabsTrigger>
          <TabsTrigger value="completed">Completed Today ({completedTasks.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="active" className="space-y-4">
          {activeTasks.length === 0 ? (
            <Card className="border-2 border-dashed">
              <CardContent className="py-12 text-center">
                <CheckCircle className="w-12 h-12 text-green-600 dark:text-green-400 mx-auto mb-4" />
                <p className="text-gray-900 dark:text-white mb-2">No Active Jobs</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Check unassigned alerts to accept new jobs
                </p>
              </CardContent>
            </Card>
          ) : (
            activeTasks.map(renderTaskCard)
          )}
        </TabsContent>

        <TabsContent value="completed" className="space-y-4">
          {completedTasks.length === 0 ? (
            <Card className="border-2 border-dashed">
              <CardContent className="py-12 text-center">
                <Clock className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-900 dark:text-white mb-2">No Completed Jobs</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Completed jobs will appear here
                </p>
              </CardContent>
            </Card>
          ) : (
            completedTasks.map(renderTaskCard)
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};
