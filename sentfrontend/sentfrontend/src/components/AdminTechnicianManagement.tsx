import React, { useState } from 'react';
import {
  Users,
  Star,
  CheckCircle,
  Clock,
  TrendingUp,
  MapPin,
  Wrench,
  AlertTriangle,
  UserPlus,
  Settings,
  BarChart3,
  Activity,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Avatar, AvatarFallback } from './ui/avatar';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { useLanguage } from '../contexts/LanguageContext';

interface Technician {
  id: string;
  name: string;
  grade: string;
  rating: number;
  totalJobs: number;
  activeJobs: number;
  region: string;
  specialization: string;
  responseTime: string;
  completionRate: number;
  status: 'available' | 'busy' | 'offline';
}

const technicians: Technician[] = [
  {
    id: 'TECH-001',
    name: 'Andi Wijaya',
    grade: 'A+',
    rating: 4.8,
    totalJobs: 187,
    activeJobs: 3,
    region: 'Bandung City',
    specialization: 'Inverter & Electrical',
    responseTime: '2.3 hrs',
    completionRate: 94,
    status: 'busy',
  },
  {
    id: 'TECH-002',
    name: 'Budi Santoso',
    grade: 'A',
    rating: 4.6,
    totalJobs: 142,
    activeJobs: 2,
    region: 'Bandung West',
    specialization: 'Panel Installation',
    responseTime: '2.8 hrs',
    completionRate: 91,
    status: 'available',
  },
  {
    id: 'TECH-003',
    name: 'Siti Rahayu',
    grade: 'A',
    rating: 4.7,
    totalJobs: 156,
    activeJobs: 4,
    region: 'Cimahi',
    specialization: 'System Diagnostics',
    responseTime: '2.5 hrs',
    completionRate: 93,
    status: 'busy',
  },
  {
    id: 'TECH-004',
    name: 'Dedi Kurniawan',
    grade: 'B+',
    rating: 4.4,
    totalJobs: 98,
    activeJobs: 1,
    region: 'Bandung East',
    specialization: 'Maintenance',
    responseTime: '3.2 hrs',
    completionRate: 88,
    status: 'available',
  },
  {
    id: 'TECH-005',
    name: 'Ahmad Hidayat',
    grade: 'A',
    rating: 4.5,
    totalJobs: 124,
    activeJobs: 2,
    region: 'Bandung South',
    specialization: 'Battery Systems',
    responseTime: '2.9 hrs',
    completionRate: 90,
    status: 'available',
  },
];

const regionStats = [
  { region: 'Bandung City', technicians: 8, activeCases: 24, avgResponse: '2.5 hrs', satisfaction: 93 },
  { region: 'Bandung West', technicians: 6, activeCases: 18, avgResponse: '2.8 hrs', satisfaction: 91 },
  { region: 'Bandung East', technicians: 5, activeCases: 15, avgResponse: '3.0 hrs', satisfaction: 89 },
  { region: 'Bandung South', technicians: 4, activeCases: 12, avgResponse: '2.7 hrs', satisfaction: 92 },
  { region: 'Cimahi', technicians: 7, activeCases: 21, avgResponse: '2.6 hrs', satisfaction: 94 },
];

const districtStats = {
  totalTechnicians: 30,
  activeTechnicians: 24,
  totalActiveJobs: 90,
  avgResponseTime: '2.7 hrs',
  overallSatisfaction: 92,
  pendingAlerts: 12,
};

export const AdminTechnicianManagement: React.FC = () => {
  const { t } = useLanguage();
  const [selectedRegion, setSelectedRegion] = useState<string>('all');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'bg-green-100 border-green-300 text-green-700 dark:bg-green-900/20 dark:border-green-800 dark:text-green-400';
      case 'busy':
        return 'bg-yellow-100 border-yellow-300 text-yellow-700 dark:bg-yellow-900/20 dark:border-yellow-800 dark:text-yellow-400';
      case 'offline':
        return 'bg-gray-100 border-gray-300 text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400';
      default:
        return '';
    }
  };

  const getGradeColor = (grade: string) => {
    if (grade.startsWith('A')) {
      return 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white';
    } else if (grade.startsWith('B')) {
      return 'bg-gradient-to-r from-blue-400 to-cyan-500 text-white';
    } else {
      return 'bg-gradient-to-r from-gray-400 to-gray-500 text-white';
    }
  };

  const filteredTechnicians = selectedRegion === 'all'
    ? technicians
    : technicians.filter((t) => t.region === selectedRegion);

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h2 className="text-gray-900 dark:text-white">Technician Management</h2>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Monitor and manage field technicians across West Java
          </p>
        </div>
        <Button className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white">
          <UserPlus className="w-4 h-4 mr-2" />
          Add Technician
        </Button>
      </div>

      {/* District-Wide Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card className="border-2 border-blue-200 dark:border-blue-900">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Technicians</p>
                <p className="text-gray-900 dark:text-white">{districtStats.totalTechnicians}</p>
                <p className="text-xs text-green-600 dark:text-green-400 mt-1">
                  {districtStats.activeTechnicians} active
                </p>
              </div>
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
                <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-orange-200 dark:border-orange-900">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Active Jobs</p>
                <p className="text-gray-900 dark:text-white">{districtStats.totalActiveJobs}</p>
                <p className="text-xs text-red-600 dark:text-red-400 mt-1">
                  {districtStats.pendingAlerts} pending alerts
                </p>
              </div>
              <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-xl flex items-center justify-center">
                <Wrench className="w-6 h-6 text-orange-600 dark:text-orange-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-purple-200 dark:border-purple-900">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Avg Response Time</p>
                <p className="text-gray-900 dark:text-white">{districtStats.avgResponseTime}</p>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                  {districtStats.overallSatisfaction}% satisfaction
                </p>
              </div>
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Regional Statistics */}
      <Card className="border-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            Regional Performance
          </CardTitle>
          <CardDescription>Performance metrics by region</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {regionStats.map((region, index) => (
              <div
                key={index}
                className="p-4 border-2 border-gray-200 dark:border-gray-700 rounded-xl"
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-3">
                      <MapPin className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                      <p className="text-sm text-gray-900 dark:text-white">{region.region}</p>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      <div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Technicians</p>
                        <p className="text-sm text-gray-900 dark:text-white">{region.technicians}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Active Cases</p>
                        <p className="text-sm text-gray-900 dark:text-white">{region.activeCases}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Avg Response</p>
                        <p className="text-sm text-gray-900 dark:text-white">{region.avgResponse}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Satisfaction</p>
                        <div className="flex items-center gap-2">
                          <p className="text-sm text-gray-900 dark:text-white">{region.satisfaction}%</p>
                          <Progress value={region.satisfaction} className="h-1 flex-1" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Technician List */}
      <Card className="border-2">
        <CardHeader>
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                Technician Directory
              </CardTitle>
              <CardDescription>Manage technician assignments and performance</CardDescription>
            </div>
            <Select value={selectedRegion} onValueChange={setSelectedRegion}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Filter by region" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Regions</SelectItem>
                <SelectItem value="Bandung City">Bandung City</SelectItem>
                <SelectItem value="Bandung West">Bandung West</SelectItem>
                <SelectItem value="Bandung East">Bandung East</SelectItem>
                <SelectItem value="Bandung South">Bandung South</SelectItem>
                <SelectItem value="Cimahi">Cimahi</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {filteredTechnicians.map((tech) => (
              <div
                key={tech.id}
                className="p-4 border-2 border-gray-200 dark:border-gray-700 rounded-xl hover:border-blue-400 dark:hover:border-blue-600 transition-all"
              >
                <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-12 h-12 border-2 border-gray-200 dark:border-gray-700">
                      <AvatarFallback className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white">
                        {tech.name.split(' ').map((n) => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <p className="text-sm text-gray-900 dark:text-white">{tech.name}</p>
                        <Badge className={getGradeColor(tech.grade)} variant="outline">
                          {tech.grade}
                        </Badge>
                        <Badge variant="outline" className={getStatusColor(tech.status)}>
                          {tech.status.toUpperCase()}
                        </Badge>
                      </div>
                      <p className="text-xs text-gray-600 dark:text-gray-400">{tech.id}</p>
                    </div>
                  </div>

                  <div className="flex-1 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Region</p>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-gray-500" />
                        <p className="text-xs text-gray-900 dark:text-white">{tech.region}</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Rating</p>
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                        <p className="text-xs text-gray-900 dark:text-white">{tech.rating}</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Active Jobs</p>
                      <p className="text-xs text-gray-900 dark:text-white">{tech.activeJobs}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Total Jobs</p>
                      <p className="text-xs text-gray-900 dark:text-white">{tech.totalJobs}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Response</p>
                      <p className="text-xs text-gray-900 dark:text-white">{tech.responseTime}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Completion</p>
                      <p className="text-xs text-gray-900 dark:text-white">{tech.completionRate}%</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <Button variant="outline" size="sm">
                      <Settings className="w-3 h-3 mr-1" />
                      Assign
                    </Button>
                    <Button variant="outline" size="sm">
                      View
                    </Button>
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400">
                    <Wrench className="w-3 h-3" />
                    Specialization: {tech.specialization}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
