import React from 'react';
import {
  User,
  MapPin,
  Clock,
  Award,
  Star,
  TrendingUp,
  CheckCircle,
  Target,
  Calendar,
  Wrench,
  Phone,
  Mail,
  Briefcase,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { useLanguage } from '../contexts/LanguageContext';

interface JobHistory {
  id: string;
  customer: string;
  type: string;
  date: string;
  status: 'completed' | 'cancelled';
  rating?: number;
  duration: string;
}

const jobHistory: JobHistory[] = [
  {
    id: 'J-2024-1145',
    customer: 'SMK Negeri 4 Bandung',
    type: 'Cable Replacement',
    date: '2024-11-24',
    status: 'completed',
    rating: 5,
    duration: '1.5 hours',
  },
  {
    id: 'J-2024-1142',
    customer: 'UD Sejahtera Abadi',
    type: 'Monitoring System Update',
    date: '2024-11-23',
    status: 'completed',
    rating: 5,
    duration: '0.5 hours',
  },
  {
    id: 'J-2024-1138',
    customer: 'SMA Negeri 3 Cimahi',
    type: 'Panel Installation',
    date: '2024-11-22',
    status: 'completed',
    rating: 4,
    duration: '3 hours',
  },
  {
    id: 'J-2024-1135',
    customer: 'CV Mitra Sejahtera',
    type: 'Inverter Repair',
    date: '2024-11-21',
    status: 'completed',
    rating: 5,
    duration: '2 hours',
  },
  {
    id: 'J-2024-1132',
    customer: 'SDN 2 Bandung',
    type: 'Routine Maintenance',
    date: '2024-11-20',
    status: 'completed',
    rating: 5,
    duration: '1 hour',
  },
];

export const TechnicianProfilePage: React.FC = () => {
  const { t } = useLanguage();

  const completedJobs = jobHistory.filter((j) => j.status === 'completed').length;
  const averageRating = (
    jobHistory
      .filter((j) => j.rating)
      .reduce((sum, j) => sum + (j.rating || 0), 0) / jobHistory.filter((j) => j.rating).length
  ).toFixed(1);

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div>
        <h1 className="text-gray-900 dark:text-white mb-2">Technician Profile</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Your performance metrics, certifications, and job history
        </p>
      </div>

      {/* Profile Card */}
      <Card className="border-2">
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-6">
            {/* Avatar */}
            <div className="flex-shrink-0">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center">
                <User className="w-12 h-12 text-white" />
              </div>
            </div>

            {/* Profile Info */}
            <div className="flex-1">
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-4">
                <div>
                  <h2 className="text-gray-900 dark:text-white mb-2">Budi Santoso</h2>
                  <div className="flex flex-wrap items-center gap-3 text-sm">
                    <Badge variant="outline" className="border-blue-500 text-blue-700 dark:text-blue-400">
                      <Award className="w-3 h-3 mr-1" />
                      SENIOR TECHNICIAN
                    </Badge>
                    <Badge variant="outline" className="border-green-500 text-green-700 dark:text-green-400">
                      CERTIFIED PV INSTALLER
                    </Badge>
                  </div>
                </div>
                <Button variant="outline">
                  Edit Profile
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Phone</p>
                    <p className="text-gray-900 dark:text-white">+62 812 3456 7890</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Email</p>
                    <p className="text-gray-900 dark:text-white">budi.santoso@powertrack.id</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Service Area</p>
                    <p className="text-gray-900 dark:text-white">Bandung & Cimahi</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Specialization</p>
                    <p className="text-gray-900 dark:text-white">Inverters & Electronics</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Working Hours</p>
                    <p className="text-gray-900 dark:text-white">08:00 - 17:00</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Joined</p>
                    <p className="text-gray-900 dark:text-white">January 2023</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Performance Metrics */}
      <div>
        <h3 className="text-gray-900 dark:text-white mb-4">Performance Metrics</h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          <Card className="border-2 border-green-200 dark:border-green-900">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-3">
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
                </div>
              </div>
              <p className="text-gray-900 dark:text-white mb-1">{completedJobs}</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">Jobs Completed</p>
              <p className="text-xs text-green-600 dark:text-green-400 mt-1">+5 this week</p>
            </CardContent>
          </Card>

          <Card className="border-2 border-yellow-200 dark:border-yellow-900">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-3">
                <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900/30 rounded-xl flex items-center justify-center">
                  <Star className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
                </div>
              </div>
              <p className="text-gray-900 dark:text-white mb-1">{averageRating}</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">Customer Rating</p>
              <div className="flex items-center gap-1 mt-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-3 h-3 ${
                      star <= parseFloat(averageRating)
                        ? 'fill-yellow-500 text-yellow-500'
                        : 'text-gray-300 dark:text-gray-600'
                    }`}
                  />
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-blue-200 dark:border-blue-900">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-3">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
                  <Target className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
              </div>
              <p className="text-gray-900 dark:text-white mb-1">94%</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">First-Time Resolution</p>
              <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">Above target</p>
            </CardContent>
          </Card>

          <Card className="border-2 border-purple-200 dark:border-purple-900">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-3">
                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center">
                  <Clock className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                </div>
              </div>
              <p className="text-gray-900 dark:text-white mb-1">45m</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">Avg Response Time</p>
              <p className="text-xs text-green-600 dark:text-green-400 mt-1">15% faster</p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Certifications & Skills */}
      <Card className="border-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            Certifications & Skills
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-xl border-2 border-green-200 dark:border-green-900">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-900 dark:text-white mb-1">
                    NABCEP PV Installation Professional
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">Certified • Valid until Dec 2025</p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-xl border-2 border-green-200 dark:border-green-900">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-900 dark:text-white mb-1">
                    Solar System Design & Installation
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">Certified • Valid until Jun 2026</p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border-2 border-blue-200 dark:border-blue-900">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Wrench className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-900 dark:text-white mb-1">Inverter Troubleshooting</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">Advanced Level</p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border-2 border-blue-200 dark:border-blue-900">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Wrench className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-900 dark:text-white mb-1">Electrical Safety & Compliance</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">Expert Level</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Job History */}
      <Card className="border-2">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
              Recent Job History
            </CardTitle>
            <Button variant="ghost" size="sm" className="text-blue-600 dark:text-blue-400">
              View All
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {jobHistory.map((job) => (
              <div
                key={job.id}
                className="p-4 border-2 rounded-xl hover:border-blue-400 dark:hover:border-blue-600 transition-all"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="text-sm text-gray-900 dark:text-white">{job.customer}</span>
                      <Badge
                        variant="outline"
                        className={
                          job.status === 'completed'
                            ? 'border-green-500 text-green-700 dark:text-green-400'
                            : 'border-gray-500 text-gray-700 dark:text-gray-400'
                        }
                      >
                        {job.status.toUpperCase()}
                      </Badge>
                      {job.rating && (
                        <div className="flex items-center gap-1">
                          <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                          <span className="text-xs text-gray-600 dark:text-gray-400">{job.rating}/5</span>
                        </div>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-gray-600 dark:text-gray-400">
                      <span className="flex items-center gap-1">
                        <Wrench className="w-3 h-3" />
                        {job.type}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(job.date).toLocaleDateString('id-ID')}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {job.duration}
                      </span>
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

      {/* Performance Trend */}
      <Card className="border-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-green-600 dark:text-green-400" />
            Performance Trend
          </CardTitle>
          <CardDescription>Your performance over the last 6 months</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-xl">
              <TrendingUp className="w-6 h-6 text-green-600 dark:text-green-400 mx-auto mb-2" />
              <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Jobs/Month</p>
              <p className="text-sm text-gray-900 dark:text-white">+18%</p>
            </div>
            <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-xl">
              <TrendingUp className="w-6 h-6 text-green-600 dark:text-green-400 mx-auto mb-2" />
              <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Customer Rating</p>
              <p className="text-sm text-gray-900 dark:text-white">+0.3</p>
            </div>
            <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-xl">
              <TrendingUp className="w-6 h-6 text-green-600 dark:text-green-400 mx-auto mb-2" />
              <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Resolution Rate</p>
              <p className="text-sm text-gray-900 dark:text-white">+5%</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
