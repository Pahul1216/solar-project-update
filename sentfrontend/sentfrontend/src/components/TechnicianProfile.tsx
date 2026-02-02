import React from 'react';
import {
  User,
  Star,
  TrendingUp,
  Clock,
  CheckCircle,
  Award,
  MapPin,
  Phone,
  Mail,
  Calendar,
  Briefcase,
  MessageSquare,
  Wrench,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { useLanguage } from '../contexts/LanguageContext';

interface JobHistoryItem {
  id: string;
  site: string;
  type: string;
  date: string;
  status: 'completed' | 'in-progress' | 'scheduled';
  rating?: number;
  duration: string;
  notes: string;
}

const jobHistory: JobHistoryItem[] = [
  {
    id: 'JOB-045',
    site: 'SMA Negeri 1 Bandung',
    type: 'Emergency Repair',
    date: '2024-11-23',
    status: 'completed',
    rating: 5,
    duration: '2.5 hrs',
    notes: 'Replaced faulty inverter module. System restored to full operation.',
  },
  {
    id: 'JOB-044',
    site: 'Green Energy SME',
    type: 'Quarterly Maintenance',
    date: '2024-11-22',
    status: 'completed',
    rating: 5,
    duration: '1.5 hrs',
    notes: 'Routine maintenance completed. All systems operating normally.',
  },
  {
    id: 'JOB-043',
    site: 'Tech Solutions Ltd',
    type: 'System Inspection',
    date: '2024-11-21',
    status: 'completed',
    rating: 4,
    duration: '1 hr',
    notes: 'Inspection completed. Recommended panel cleaning.',
  },
  {
    id: 'JOB-042',
    site: 'SMK Negeri 5 Cimahi',
    type: 'Installation Support',
    date: '2024-11-20',
    status: 'completed',
    rating: 5,
    duration: '3 hrs',
    notes: 'Assisted with expansion installation. System commissioned successfully.',
  },
  {
    id: 'JOB-041',
    site: 'SMA Negeri 3 Bandung',
    type: 'Performance Check',
    date: '2024-11-19',
    status: 'completed',
    rating: 5,
    duration: '1 hr',
    notes: 'Performance analysis completed. System efficiency within normal range.',
  },
];

const performanceMetrics = {
  grade: 'A+',
  averageRating: 4.8,
  totalRatings: 142,
  firstTimeResolution: 92,
  totalJobsCompleted: 187,
  averageResponseTime: '2.3 hrs',
  customerSatisfaction: 96,
  onTimeCompletion: 94,
};

const specializations = [
  'Inverter Repair & Replacement',
  'Panel Installation',
  'System Diagnostics',
  'Electrical Troubleshooting',
  'Battery Systems',
  'Grid Integration',
];

export const TechnicianProfile: React.FC = () => {
  const { t } = useLanguage();

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'border-green-500 text-green-700 dark:text-green-400 bg-green-50 dark:bg-green-900/20';
      case 'in-progress':
        return 'border-blue-500 text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20';
      case 'scheduled':
        return 'border-purple-500 text-purple-700 dark:text-purple-400 bg-purple-50 dark:bg-purple-900/20';
      default:
        return '';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-gray-900 dark:text-white">Technician Profile</h2>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Performance metrics and professional information
        </p>
      </div>

      {/* Profile Header */}
      <Card className="border-2 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20">
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <Avatar className="w-24 h-24 border-4 border-white dark:border-gray-800">
              <AvatarFallback className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-2xl">
                AW
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <h3 className="text-gray-900 dark:text-white">Andi Wijaya</h3>
                <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white border-0">
                  <Award className="w-3 h-3 mr-1" />
                  Grade {performanceMetrics.grade}
                </Badge>
                <Badge variant="outline" className="border-blue-500 text-blue-700 dark:text-blue-400">
                  Senior Technician
                </Badge>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-sm">
                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                  <Mail className="w-4 h-4" />
                  andi.wijaya@powertrack.id
                </div>
                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                  <Phone className="w-4 h-4" />
                  +62 812-3456-7890
                </div>
                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                  <MapPin className="w-4 h-4" />
                  Bandung Region
                </div>
                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                  <Calendar className="w-4 h-4" />
                  Joined: Jan 2022
                </div>
                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                  <Briefcase className="w-4 h-4" />
                  ID: TECH-001
                </div>
                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                  <Clock className="w-4 h-4" />
                  Mon-Sat, 08:00-17:00
                </div>
              </div>
            </div>
            <Button className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white">
              <MessageSquare className="w-4 h-4 mr-2" />
              Open Support Inbox
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-2 border-yellow-200 dark:border-yellow-900">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Customer Rating</p>
                <div className="flex items-center gap-2">
                  <p className="text-gray-900 dark:text-white">{performanceMetrics.averageRating}</p>
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(performanceMetrics.averageRating)
                            ? 'fill-yellow-400 text-yellow-400'
                            : 'text-gray-300 dark:text-gray-600'
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  {performanceMetrics.totalRatings} ratings
                </p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900/30 rounded-xl flex items-center justify-center">
                <Star className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-green-200 dark:border-green-900">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">First-Time Fix</p>
                <p className="text-gray-900 dark:text-white">{performanceMetrics.firstTimeResolution}%</p>
              </div>
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-blue-200 dark:border-blue-900">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Jobs Completed</p>
                <p className="text-gray-900 dark:text-white">{performanceMetrics.totalJobsCompleted}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
                <Wrench className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-purple-200 dark:border-purple-900">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Avg Response</p>
                <p className="text-gray-900 dark:text-white">{performanceMetrics.averageResponseTime}</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              Performance Indicators
            </CardTitle>
            <CardDescription>Key performance metrics</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-gray-900 dark:text-white">Customer Satisfaction</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {performanceMetrics.customerSatisfaction}%
                </p>
              </div>
              <Progress value={performanceMetrics.customerSatisfaction} className="h-2" />
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-gray-900 dark:text-white">On-Time Completion</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {performanceMetrics.onTimeCompletion}%
                </p>
              </div>
              <Progress value={performanceMetrics.onTimeCompletion} className="h-2" />
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-gray-900 dark:text-white">First-Time Resolution</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {performanceMetrics.firstTimeResolution}%
                </p>
              </div>
              <Progress value={performanceMetrics.firstTimeResolution} className="h-2" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              Specializations
            </CardTitle>
            <CardDescription>Technical expertise areas</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {specializations.map((spec, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800"
                >
                  <CheckCircle className="w-4 h-4 text-purple-600 dark:text-purple-400 flex-shrink-0" />
                  <span className="text-sm text-gray-900 dark:text-white">{spec}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Job History */}
      <Card className="border-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            Job History
          </CardTitle>
          <CardDescription>Recent completed and ongoing work</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {jobHistory.map((job) => (
              <div
                key={job.id}
                className="p-4 border-2 border-gray-200 dark:border-gray-700 rounded-xl hover:border-blue-400 dark:hover:border-blue-600 transition-all"
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <p className="text-sm text-gray-900 dark:text-white">{job.id}</p>
                      <Badge variant="outline" className={getStatusColor(job.status)}>
                        {job.status.toUpperCase().replace('-', ' ')}
                      </Badge>
                      {job.rating && (
                        <div className="flex items-center gap-1">
                          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                          <span className="text-xs text-gray-600 dark:text-gray-400">{job.rating}.0</span>
                        </div>
                      )}
                    </div>
                    <p className="text-sm text-gray-700 dark:text-gray-300 mb-1">{job.site}</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">{job.notes}</p>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500 dark:text-gray-400">
                      <div className="flex items-center gap-1">
                        <Wrench className="w-3 h-3" />
                        {job.type}
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {job.date}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {job.duration}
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
    </div>
  );
};
