import React, { useState } from 'react';
import {
  Users,
  TrendingUp,
  Clock,
  Target,
  Star,
  CheckCircle,
  AlertTriangle,
  Wrench,
  Phone,
  Mail,
  MapPin,
  Award,
  Filter,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { useLanguage } from '../contexts/LanguageContext';

interface Technician {
  id: string;
  name: string;
  specialty: string;
  serviceArea: string;
  phone: string;
  email: string;
  status: 'available' | 'on-job' | 'off-duty';
  activeJobs: number;
  completedToday: number;
  completedWeek: number;
  rating: number;
  responseTime: string;
  resolutionRate: number;
  grade: 'senior' | 'intermediate' | 'junior';
}

const techniciansData: Technician[] = [
  {
    id: 'TECH-001',
    name: 'Budi Santoso',
    specialty: 'Inverters & Electronics',
    serviceArea: 'Bandung & Cimahi',
    phone: '+62 812 3456 7890',
    email: 'budi.santoso@powertrack.id',
    status: 'on-job',
    activeJobs: 3,
    completedToday: 2,
    completedWeek: 12,
    rating: 4.8,
    responseTime: '45m',
    resolutionRate: 94,
    grade: 'senior',
  },
  {
    id: 'TECH-002',
    name: 'Ahmad Hidayat',
    specialty: 'Panel Installation',
    serviceArea: 'Bandung',
    phone: '+62 813 9876 5432',
    email: 'ahmad.hidayat@powertrack.id',
    status: 'available',
    activeJobs: 0,
    completedToday: 3,
    completedWeek: 15,
    rating: 4.9,
    responseTime: '38m',
    resolutionRate: 96,
    grade: 'senior',
  },
  {
    id: 'TECH-003',
    name: 'Dedi Mulyadi',
    specialty: 'General Maintenance',
    serviceArea: 'Cimahi & Lembang',
    phone: '+62 814 5566 7788',
    email: 'dedi.mulyadi@powertrack.id',
    status: 'on-job',
    activeJobs: 2,
    completedToday: 1,
    completedWeek: 9,
    rating: 4.6,
    responseTime: '52m',
    resolutionRate: 88,
    grade: 'intermediate',
  },
  {
    id: 'TECH-004',
    name: 'Rina Susanti',
    specialty: 'Monitoring Systems',
    serviceArea: 'Bandung',
    phone: '+62 815 1122 3344',
    email: 'rina.susanti@powertrack.id',
    status: 'available',
    activeJobs: 0,
    completedToday: 2,
    completedWeek: 11,
    rating: 4.7,
    responseTime: '41m',
    resolutionRate: 92,
    grade: 'intermediate',
  },
  {
    id: 'TECH-005',
    name: 'Hendra Gunawan',
    specialty: 'Cable & Wiring',
    serviceArea: 'Cianjur & Sukabumi',
    phone: '+62 816 3344 5566',
    email: 'hendra.gunawan@powertrack.id',
    status: 'off-duty',
    activeJobs: 0,
    completedToday: 0,
    completedWeek: 8,
    rating: 4.5,
    responseTime: '55m',
    resolutionRate: 85,
    grade: 'junior',
  },
];

export const TechnicianAdminView: React.FC = () => {
  const { t } = useLanguage();
  const [selectedFilter, setSelectedFilter] = useState<string>('all');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'border-green-500 text-green-700 dark:text-green-400 bg-green-50 dark:bg-green-900/20';
      case 'on-job':
        return 'border-blue-500 text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20';
      case 'off-duty':
        return 'border-gray-500 text-gray-700 dark:text-gray-400 bg-gray-50 dark:bg-gray-900/20';
      default:
        return 'border-gray-500 text-gray-700 dark:text-gray-400';
    }
  };

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case 'senior':
        return 'border-purple-500 text-purple-700 dark:text-purple-400 bg-purple-50 dark:bg-purple-900/20';
      case 'intermediate':
        return 'border-blue-500 text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20';
      case 'junior':
        return 'border-cyan-500 text-cyan-700 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-900/20';
      default:
        return 'border-gray-500 text-gray-700 dark:text-gray-400';
    }
  };

  const filteredTechnicians = techniciansData.filter((tech) => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'available') return tech.status === 'available';
    if (selectedFilter === 'on-job') return tech.status === 'on-job';
    if (selectedFilter === 'senior') return tech.grade === 'senior';
    return true;
  });

  const totalActiveJobs = techniciansData.reduce((sum, tech) => sum + tech.activeJobs, 0);
  const totalCompletedToday = techniciansData.reduce((sum, tech) => sum + tech.completedToday, 0);
  const availableTechs = techniciansData.filter((t) => t.status === 'available').length;
  const avgRating = (
    techniciansData.reduce((sum, tech) => sum + tech.rating, 0) / techniciansData.length
  ).toFixed(1);

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div>
        <h1 className="text-gray-900 dark:text-white mb-2">Team Performance Dashboard</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Supervisor view of all technician activities and metrics
        </p>
      </div>

      {/* Overall Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        <Card className="border-2 border-blue-200 dark:border-blue-900">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
                <Wrench className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </div>
            </div>
            <p className="text-gray-900 dark:text-white mb-1">{totalActiveJobs}</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">Active Jobs</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-green-200 dark:border-green-900">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
              </div>
            </div>
            <p className="text-gray-900 dark:text-white mb-1">{totalCompletedToday}</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">Completed Today</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-purple-200 dark:border-purple-900">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center">
                <Users className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              </div>
            </div>
            <p className="text-gray-900 dark:text-white mb-1">{availableTechs}</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">Available Technicians</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-yellow-200 dark:border-yellow-900">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 bg-yellow-100 dark:bg-yellow-900/30 rounded-xl flex items-center justify-center">
                <Star className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
              </div>
            </div>
            <p className="text-gray-900 dark:text-white mb-1">{avgRating}</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">Avg Team Rating</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="border-2">
        <CardContent className="pt-6">
          <div className="flex flex-wrap gap-2">
            <Button
              variant={selectedFilter === 'all' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedFilter('all')}
              className={selectedFilter === 'all' ? 'bg-blue-600 hover:bg-blue-700' : ''}
            >
              <Filter className="w-4 h-4 mr-2" />
              All Technicians
            </Button>
            <Button
              variant={selectedFilter === 'available' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedFilter('available')}
              className={selectedFilter === 'available' ? 'bg-green-600 hover:bg-green-700 text-white' : 'border-green-500 text-green-600'}
            >
              Available ({availableTechs})
            </Button>
            <Button
              variant={selectedFilter === 'on-job' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedFilter('on-job')}
              className={selectedFilter === 'on-job' ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'border-blue-500 text-blue-600'}
            >
              On Job ({techniciansData.filter((t) => t.status === 'on-job').length})
            </Button>
            <Button
              variant={selectedFilter === 'senior' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedFilter('senior')}
              className={selectedFilter === 'senior' ? 'bg-purple-600 hover:bg-purple-700 text-white' : 'border-purple-500 text-purple-600'}
            >
              Senior Only
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Technician Cards */}
      <div className="space-y-4">
        {filteredTechnicians.map((tech) => (
          <Card key={tech.id} className="border-2 hover:border-blue-400 dark:hover:border-blue-600 transition-all">
            <CardContent className="pt-6">
              <div className="space-y-4">
                {/* Header */}
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <h3 className="text-gray-900 dark:text-white">{tech.name}</h3>
                      <Badge variant="outline" className={getGradeColor(tech.grade)}>
                        <Award className="w-3 h-3 mr-1" />
                        {tech.grade.toUpperCase()}
                      </Badge>
                      <Badge variant="outline" className={getStatusColor(tech.status)}>
                        {tech.status.replace('-', ' ').toUpperCase()}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                      {tech.specialty} • {tech.serviceArea}
                    </p>
                  </div>
                </div>

                {/* Performance Metrics */}
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
                  <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <Wrench className="w-3 h-3 text-blue-600 dark:text-blue-400" />
                      <span className="text-xs text-gray-600 dark:text-gray-400">Active</span>
                    </div>
                    <p className="text-sm text-gray-900 dark:text-white">{tech.activeJobs} jobs</p>
                  </div>

                  <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <CheckCircle className="w-3 h-3 text-green-600 dark:text-green-400" />
                      <span className="text-xs text-gray-600 dark:text-gray-400">Today</span>
                    </div>
                    <p className="text-sm text-gray-900 dark:text-white">{tech.completedToday} done</p>
                  </div>

                  <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <TrendingUp className="w-3 h-3 text-purple-600 dark:text-purple-400" />
                      <span className="text-xs text-gray-600 dark:text-gray-400">This Week</span>
                    </div>
                    <p className="text-sm text-gray-900 dark:text-white">{tech.completedWeek} done</p>
                  </div>

                  <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <Star className="w-3 h-3 text-yellow-600 dark:text-yellow-400" />
                      <span className="text-xs text-gray-600 dark:text-gray-400">Rating</span>
                    </div>
                    <p className="text-sm text-gray-900 dark:text-white">{tech.rating}/5</p>
                  </div>

                  <div className="p-3 bg-cyan-50 dark:bg-cyan-900/20 rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <Clock className="w-3 h-3 text-cyan-600 dark:text-cyan-400" />
                      <span className="text-xs text-gray-600 dark:text-gray-400">Response</span>
                    </div>
                    <p className="text-sm text-gray-900 dark:text-white">{tech.responseTime}</p>
                  </div>

                  <div className="p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <Target className="w-3 h-3 text-orange-600 dark:text-orange-400" />
                      <span className="text-xs text-gray-600 dark:text-gray-400">Resolution</span>
                    </div>
                    <p className="text-sm text-gray-900 dark:text-white">{tech.resolutionRate}%</p>
                  </div>
                </div>

                {/* Contact Info */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg text-xs">
                  <div className="flex items-center gap-2">
                    <Phone className="w-3 h-3 text-gray-500 dark:text-gray-400" />
                    <a href={`tel:${tech.phone}`} className="text-blue-600 dark:text-blue-400 hover:underline">
                      {tech.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-3 h-3 text-gray-500 dark:text-gray-400" />
                    <a href={`mailto:${tech.email}`} className="text-blue-600 dark:text-blue-400 hover:underline truncate">
                      {tech.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3 h-3 text-gray-500 dark:text-gray-400" />
                    <span className="text-gray-900 dark:text-white truncate">{tech.serviceArea}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap gap-2">
                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                  <Button variant="outline" size="sm">
                    View Jobs
                  </Button>
                  {tech.status === 'available' && (
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                      Assign Job
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
