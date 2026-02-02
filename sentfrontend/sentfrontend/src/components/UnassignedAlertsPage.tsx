import React, { useState } from 'react';
import {
  AlertTriangle,
  MapPin,
  Clock,
  Zap,
  Camera,
  MessageSquare,
  CheckCircle,
  Filter,
  Search,
  Phone,
  Mail,
  Building,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { useLanguage } from '../contexts/LanguageContext';

interface Alert {
  id: string;
  customer: string;
  location: string;
  type: string;
  priority: 'critical' | 'high' | 'medium' | 'low';
  triggeredTime: string;
  systemSize: string;
  hasPhotos: boolean;
  photoCount?: number;
  description: string;
  contactName: string;
  contactPhone: string;
  contactEmail: string;
  organizationType: 'school' | 'sme' | 'government';
  distance: string;
}

const initialAlerts: Alert[] = [
  {
    id: 'A-2024-3421',
    customer: 'SMK Negeri 2 Cimahi',
    location: 'Jl. Kamarung No.69, Cimahi',
    type: 'Voltage Drop',
    priority: 'critical',
    triggeredTime: '25 minutes ago',
    systemSize: '30 kWp',
    hasPhotos: true,
    photoCount: 3,
    description: 'Sudden voltage drop detected in Panel String B. System performance decreased by 40%.',
    contactName: 'Ibu Siti Nurhaliza',
    contactPhone: '+62 812 3456 7890',
    contactEmail: 'siti@smkn2-cimahi.sch.id',
    organizationType: 'school',
    distance: '5.2 km',
  },
  {
    id: 'A-2024-3422',
    customer: 'UD Karya Mandiri',
    location: 'Jl. Soekarno-Hatta No.280, Bandung',
    type: 'Temperature Alert',
    priority: 'high',
    triggeredTime: '1 hour ago',
    systemSize: '20 kWp',
    hasPhotos: false,
    description: 'Inverter temperature exceeded 65°C threshold. Automatic cooling activated.',
    contactName: 'Pak Ahmad Hidayat',
    contactPhone: '+62 813 9876 5432',
    contactEmail: 'ahmad@udkaryamandiri.com',
    organizationType: 'sme',
    distance: '8.7 km',
  },
  {
    id: 'A-2024-3423',
    customer: 'Kantor Camat Lembang',
    location: 'Jl. Raya Lembang No.242, Lembang',
    type: 'Communication Error',
    priority: 'medium',
    triggeredTime: '2 hours ago',
    systemSize: '12 kWp',
    hasPhotos: false,
    description: 'Lost connection with monitoring system. Last data received 2 hours ago.',
    contactName: 'Pak Dedi Sutrisno',
    contactPhone: '+62 811 2233 4455',
    contactEmail: 'dedi.sutrisno@lembang.go.id',
    organizationType: 'government',
    distance: '15.3 km',
  },
  {
    id: 'A-2024-3424',
    customer: 'SMA Negeri 5 Bandung',
    location: 'Jl. Belitung No.8, Bandung',
    type: 'Low Output',
    priority: 'medium',
    triggeredTime: '3 hours ago',
    systemSize: '22 kWp',
    hasPhotos: true,
    photoCount: 2,
    description: 'System output 30% below expected for current sunlight conditions.',
    contactName: 'Ibu Ratna Dewi',
    contactPhone: '+62 814 5566 7788',
    contactEmail: 'ratna@sman5-bandung.sch.id',
    organizationType: 'school',
    distance: '6.8 km',
  },
  {
    id: 'A-2024-3425',
    customer: 'CV Mandiri Sejahtera',
    location: 'Jl. Buah Batu No.150, Bandung',
    type: 'Panel Fault',
    priority: 'high',
    triggeredTime: '4 hours ago',
    systemSize: '18 kWp',
    hasPhotos: true,
    photoCount: 5,
    description: 'Multiple panels in String C showing zero output. Possible physical damage.',
    contactName: 'Pak Budi Santoso',
    contactPhone: '+62 815 1122 3344',
    contactEmail: 'budi@cvmandirisejahtera.co.id',
    organizationType: 'sme',
    distance: '4.1 km',
  },
];

export const UnassignedAlertsPage: React.FC = () => {
  const { t } = useLanguage();
  const [alerts, setAlerts] = useState(initialAlerts);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPriority, setSelectedPriority] = useState<string>('all');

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

  const getOrgTypeIcon = (type: string) => {
    switch (type) {
      case 'school':
        return '🏫';
      case 'sme':
        return '🏢';
      case 'government':
        return '🏛️';
      default:
        return '🏢';
    }
  };

  const handleAcceptJob = (alertId: string) => {
    setAlerts(alerts.filter((alert) => alert.id !== alertId));
    // Show success notification
  };

  const filteredAlerts = alerts.filter((alert) => {
    const matchesSearch =
      alert.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      alert.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      alert.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPriority = selectedPriority === 'all' || alert.priority === selectedPriority;
    return matchesSearch && matchesPriority;
  });

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div>
        <h1 className="text-gray-900 dark:text-white mb-2">Unassigned Alerts</h1>
        <p className="text-gray-600 dark:text-gray-400">
          {filteredAlerts.length} alerts waiting for technician assignment
        </p>
      </div>

      {/* Search and Filter */}
      <Card className="border-2">
        <CardContent className="pt-6">
          <div className="flex flex-col lg:flex-row gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search by customer, location, or alert type..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <Button
                variant={selectedPriority === 'all' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedPriority('all')}
                className={selectedPriority === 'all' ? 'bg-blue-600 hover:bg-blue-700' : ''}
              >
                All
              </Button>
              <Button
                variant={selectedPriority === 'critical' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedPriority('critical')}
                className={
                  selectedPriority === 'critical'
                    ? 'bg-red-600 hover:bg-red-700 text-white'
                    : 'border-red-300 text-red-600'
                }
              >
                Critical
              </Button>
              <Button
                variant={selectedPriority === 'high' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedPriority('high')}
                className={
                  selectedPriority === 'high'
                    ? 'bg-orange-600 hover:bg-orange-700 text-white'
                    : 'border-orange-300 text-orange-600'
                }
              >
                High
              </Button>
              <Button
                variant={selectedPriority === 'medium' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedPriority('medium')}
                className={
                  selectedPriority === 'medium'
                    ? 'bg-yellow-600 hover:bg-yellow-700 text-white'
                    : 'border-yellow-300 text-yellow-600'
                }
              >
                Medium
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Alert Cards */}
      <div className="space-y-4">
        {filteredAlerts.length === 0 ? (
          <Card className="border-2 border-dashed">
            <CardContent className="py-12 text-center">
              <CheckCircle className="w-12 h-12 text-green-600 dark:text-green-400 mx-auto mb-4" />
              <p className="text-gray-900 dark:text-white mb-2">No Unassigned Alerts</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                All alerts have been assigned or no new alerts match your filters
              </p>
            </CardContent>
          </Card>
        ) : (
          filteredAlerts.map((alert) => (
            <Card key={alert.id} className="border-2 hover:border-orange-400 dark:hover:border-orange-600 transition-all">
              <CardContent className="pt-6">
                <div className="space-y-4">
                  {/* Header Row */}
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-3">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className="text-lg">{getOrgTypeIcon(alert.organizationType)}</span>
                        <h3 className="text-gray-900 dark:text-white">{alert.customer}</h3>
                        <Badge variant="outline" className={getPriorityColor(alert.priority)}>
                          {alert.priority.toUpperCase()}
                        </Badge>
                        {alert.hasPhotos && (
                          <Badge variant="outline" className="border-blue-500 text-blue-700 dark:text-blue-400">
                            <Camera className="w-3 h-3 mr-1" />
                            {alert.photoCount} PHOTOS
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{alert.description}</p>
                    </div>
                  </div>

                  {/* Info Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-gray-500 dark:text-gray-400 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Location</p>
                        <p className="text-sm text-gray-900 dark:text-white">{alert.location}</p>
                        <p className="text-xs text-blue-600 dark:text-blue-400 mt-0.5">{alert.distance} away</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 text-gray-500 dark:text-gray-400 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Alert Type</p>
                        <p className="text-sm text-gray-900 dark:text-white">{alert.type}</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5">{alert.triggeredTime}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <Zap className="w-4 h-4 text-gray-500 dark:text-gray-400 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-xs text-gray-500 dark:text-gray-400">System Size</p>
                        <p className="text-sm text-gray-900 dark:text-white">{alert.systemSize}</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5">
                          {alert.organizationType.toUpperCase()}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Contact Info */}
                  <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">Contact Person</p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                      <div className="flex items-center gap-2">
                        <Building className="w-3 h-3 text-blue-600 dark:text-blue-400" />
                        <span className="text-sm text-gray-900 dark:text-white">{alert.contactName}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="w-3 h-3 text-blue-600 dark:text-blue-400" />
                        <a
                          href={`tel:${alert.contactPhone}`}
                          className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
                        >
                          {alert.contactPhone}
                        </a>
                      </div>
                      <div className="flex items-center gap-2">
                        <Mail className="w-3 h-3 text-blue-600 dark:text-blue-400" />
                        <a
                          href={`mailto:${alert.contactEmail}`}
                          className="text-sm text-blue-600 dark:text-blue-400 hover:underline truncate"
                        >
                          {alert.contactEmail}
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-2">
                    <Button variant="outline" size="sm" className="flex-1 md:flex-none">
                      <MapPin className="w-4 h-4 mr-2" />
                      View Map
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1 md:flex-none">
                      <MessageSquare className="w-4 h-4 mr-2" />
                      Open Chat
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1 md:flex-none">
                      View Details
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => handleAcceptJob(alert.id)}
                      className="flex-1 md:flex-none bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white"
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Accept Job
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};
