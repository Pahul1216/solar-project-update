import React, { useState } from 'react';
import {
  Calendar,
  Clock,
  MapPin,
  CheckCircle,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  List,
  Zap,
  User,
  Phone,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { useLanguage } from '../contexts/LanguageContext';

interface MaintenanceVisit {
  id: string;
  customer: string;
  location: string;
  date: string;
  time: string;
  type: 'routine' | 'preventive' | 'inspection' | 'cleaning';
  status: 'scheduled' | 'completed' | 'cancelled' | 'conflict';
  systemSize: string;
  contactPerson: string;
  contactPhone: string;
  notes?: string;
}

const maintenanceVisits: MaintenanceVisit[] = [
  {
    id: 'M-2024-1001',
    customer: 'SMA Negeri 1 Bandung',
    location: 'Jl. Ir. H. Juanda No.93, Bandung',
    date: '2024-11-25',
    time: '09:00 - 11:00',
    type: 'routine',
    status: 'scheduled',
    systemSize: '25 kWp',
    contactPerson: 'Ibu Siti Rahayu',
    contactPhone: '+62 812 3456 7890',
    notes: 'Quarterly maintenance check',
  },
  {
    id: 'M-2024-1002',
    customer: 'CV Mitra Jaya',
    location: 'Jl. Asia Afrika No.45, Bandung',
    date: '2024-11-25',
    time: '13:00 - 14:30',
    type: 'cleaning',
    status: 'scheduled',
    systemSize: '15 kWp',
    contactPerson: 'Pak Ahmad Wijaya',
    contactPhone: '+62 813 9876 5432',
  },
  {
    id: 'M-2024-1003',
    customer: 'SDN 3 Cianjur',
    location: 'Jl. Veteran No.12, Cianjur',
    date: '2024-11-26',
    time: '10:00 - 12:00',
    type: 'preventive',
    status: 'scheduled',
    systemSize: '18 kWp',
    contactPerson: 'Ibu Dewi Lestari',
    contactPhone: '+62 814 5566 7788',
  },
  {
    id: 'M-2024-1004',
    customer: 'SMK Negeri 2 Cimahi',
    location: 'Jl. Kamarung No.69, Cimahi',
    date: '2024-11-27',
    time: '08:00 - 10:00',
    type: 'inspection',
    status: 'scheduled',
    systemSize: '30 kWp',
    contactPerson: 'Pak Dedi Mulyadi',
    contactPhone: '+62 811 2233 4455',
  },
  {
    id: 'M-2024-0998',
    customer: 'UD Karya Mandiri',
    location: 'Jl. Soekarno-Hatta No.280, Bandung',
    date: '2024-11-23',
    time: '14:00 - 15:30',
    type: 'routine',
    status: 'completed',
    systemSize: '20 kWp',
    contactPerson: 'Pak Hendra Gunawan',
    contactPhone: '+62 815 1122 3344',
    notes: 'All systems checked. Minor adjustments made.',
  },
  {
    id: 'M-2024-0999',
    customer: 'Kantor Camat Lembang',
    location: 'Jl. Raya Lembang No.242, Lembang',
    date: '2024-11-24',
    time: '09:00 - 11:00',
    type: 'preventive',
    status: 'completed',
    systemSize: '12 kWp',
    contactPerson: 'Ibu Ratna Dewi',
    contactPhone: '+62 816 3344 5566',
  },
];

export const MaintenanceScheduler: React.FC = () => {
  const { t } = useLanguage();
  const [currentDate, setCurrentDate] = useState(new Date(2024, 10, 24)); // November 24, 2024

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'routine':
        return 'border-blue-500 text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20';
      case 'preventive':
        return 'border-green-500 text-green-700 dark:text-green-400 bg-green-50 dark:bg-green-900/20';
      case 'inspection':
        return 'border-purple-500 text-purple-700 dark:text-purple-400 bg-purple-50 dark:bg-purple-900/20';
      case 'cleaning':
        return 'border-cyan-500 text-cyan-700 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-900/20';
      default:
        return 'border-gray-500 text-gray-700 dark:text-gray-400 bg-gray-50 dark:bg-gray-900/20';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'border-green-500 text-green-700 dark:text-green-400';
      case 'scheduled':
        return 'border-blue-500 text-blue-700 dark:text-blue-400';
      case 'conflict':
        return 'border-red-500 text-red-700 dark:text-red-400';
      case 'cancelled':
        return 'border-gray-500 text-gray-700 dark:text-gray-400';
      default:
        return 'border-gray-500 text-gray-700 dark:text-gray-400';
    }
  };

  const upcomingVisits = maintenanceVisits.filter((v) => v.status === 'scheduled');
  const completedVisits = maintenanceVisits.filter((v) => v.status === 'completed');

  const generateCalendarDays = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    // Add actual days
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(day);
    }
    return days;
  };

  const getVisitsForDay = (day: number) => {
    const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return maintenanceVisits.filter((v) => v.date === dateStr);
  };

  const renderVisitCard = (visit: MaintenanceVisit) => (
    <Card key={visit.id} className="border-2 hover:border-blue-400 dark:hover:border-blue-600 transition-all">
      <CardContent className="pt-6">
        <div className="space-y-3">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <h3 className="text-sm text-gray-900 dark:text-white">{visit.customer}</h3>
                <Badge variant="outline" className={getTypeColor(visit.type)}>
                  {visit.type.toUpperCase()}
                </Badge>
                <Badge variant="outline" className={getStatusColor(visit.status)}>
                  {visit.status === 'completed' && <CheckCircle className="w-3 h-3 mr-1" />}
                  {visit.status === 'conflict' && <AlertCircle className="w-3 h-3 mr-1" />}
                  {visit.status.toUpperCase()}
                </Badge>
              </div>
              {visit.notes && (
                <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">{visit.notes}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
            <div className="flex items-center gap-2">
              <Calendar className="w-3 h-3 text-gray-500 dark:text-gray-400" />
              <span className="text-gray-900 dark:text-white">
                {new Date(visit.date).toLocaleDateString('id-ID', { 
                  weekday: 'short',
                  day: 'numeric',
                  month: 'short'
                })}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-3 h-3 text-gray-500 dark:text-gray-400" />
              <span className="text-gray-900 dark:text-white">{visit.time}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-3 h-3 text-gray-500 dark:text-gray-400" />
              <span className="text-gray-900 dark:text-white truncate">{visit.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-3 h-3 text-gray-500 dark:text-gray-400" />
              <span className="text-gray-900 dark:text-white">{visit.systemSize}</span>
            </div>
            <div className="flex items-center gap-2">
              <User className="w-3 h-3 text-gray-500 dark:text-gray-400" />
              <span className="text-gray-900 dark:text-white truncate">{visit.contactPerson}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-3 h-3 text-gray-500 dark:text-gray-400" />
              <a
                href={`tel:${visit.contactPhone}`}
                className="text-blue-600 dark:text-blue-400 hover:underline"
              >
                {visit.contactPhone}
              </a>
            </div>
          </div>

          {visit.status === 'scheduled' && (
            <div className="flex flex-wrap gap-2 pt-2">
              <Button variant="outline" size="sm" className="flex-1 md:flex-none">
                <MapPin className="w-3 h-3 mr-1" />
                Navigate
              </Button>
              <Button variant="outline" size="sm" className="flex-1 md:flex-none">
                Reschedule
              </Button>
              <Button size="sm" className="flex-1 md:flex-none bg-green-600 hover:bg-green-700 text-white">
                <CheckCircle className="w-3 h-3 mr-1" />
                Mark Complete
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div>
        <h1 className="text-gray-900 dark:text-white mb-2">Maintenance Scheduler</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Manage preventive maintenance visits and inspections
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        <Card className="border-2 border-blue-200 dark:border-blue-900">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
                <Calendar className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </div>
            </div>
            <p className="text-gray-900 dark:text-white mb-1">{upcomingVisits.length}</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">Scheduled Visits</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-green-200 dark:border-green-900">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
              </div>
            </div>
            <p className="text-gray-900 dark:text-white mb-1">{completedVisits.length}</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">Completed This Week</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-purple-200 dark:border-purple-900">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center">
                <Clock className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              </div>
            </div>
            <p className="text-gray-900 dark:text-white mb-1">3</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">This Week</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-red-200 dark:border-red-900">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 bg-red-100 dark:bg-red-900/30 rounded-xl flex items-center justify-center">
                <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400" />
              </div>
            </div>
            <p className="text-gray-900 dark:text-white mb-1">0</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">Conflicts</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="calendar" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="calendar">
            <Calendar className="w-4 h-4 mr-2" />
            Calendar View
          </TabsTrigger>
          <TabsTrigger value="list">
            <List className="w-4 h-4 mr-2" />
            List View
          </TabsTrigger>
        </TabsList>

        {/* Calendar View */}
        <TabsContent value="calendar">
          <Card className="border-2">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>
                  {currentDate.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })}
                </CardTitle>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentDate(new Date(currentDate.setMonth(currentDate.getMonth() - 1)))}
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => setCurrentDate(new Date())}>
                    Today
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentDate(new Date(currentDate.setMonth(currentDate.getMonth() + 1)))}
                  >
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-7 gap-2">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                  <div key={day} className="text-center text-xs text-gray-600 dark:text-gray-400 py-2">
                    {day}
                  </div>
                ))}
                {generateCalendarDays().map((day, index) => {
                  const visits = day ? getVisitsForDay(day) : [];
                  const isToday = day === 24 && currentDate.getMonth() === 10; // November 24
                  return (
                    <div
                      key={index}
                      className={`min-h-20 p-2 border rounded-lg ${
                        day
                          ? isToday
                            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                            : 'border-gray-200 dark:border-gray-700 hover:border-blue-400 dark:hover:border-blue-600'
                          : 'border-transparent'
                      } transition-colors`}
                    >
                      {day && (
                        <>
                          <div className="text-sm text-gray-900 dark:text-white mb-1">{day}</div>
                          <div className="space-y-1">
                            {visits.slice(0, 2).map((visit) => (
                              <div
                                key={visit.id}
                                className={`text-xs p-1 rounded truncate ${getTypeColor(visit.type)}`}
                              >
                                {visit.customer}
                              </div>
                            ))}
                            {visits.length > 2 && (
                              <div className="text-xs text-gray-600 dark:text-gray-400">
                                +{visits.length - 2} more
                              </div>
                            )}
                          </div>
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* List View */}
        <TabsContent value="list">
          <div className="space-y-6">
            <div>
              <h3 className="text-gray-900 dark:text-white mb-4">Upcoming Visits</h3>
              <div className="space-y-3">
                {upcomingVisits.length === 0 ? (
                  <Card className="border-2 border-dashed">
                    <CardContent className="py-12 text-center">
                      <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-900 dark:text-white mb-2">No Scheduled Visits</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Your maintenance schedule is clear
                      </p>
                    </CardContent>
                  </Card>
                ) : (
                  upcomingVisits.map(renderVisitCard)
                )}
              </div>
            </div>

            <div>
              <h3 className="text-gray-900 dark:text-white mb-4">Recently Completed</h3>
              <div className="space-y-3">
                {completedVisits.map(renderVisitCard)}
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};
