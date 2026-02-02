import React, { useState, useEffect } from 'react';
import {
  Zap,
  Activity,
  Thermometer,
  Battery,
  TrendingUp,
  Camera,
  FileText,
  CheckCircle,
  AlertTriangle,
  MapPin,
  Clock,
  Upload,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Input } from './ui/input';
import { useLanguage } from '../contexts/LanguageContext';
import { useDeviceSocket } from './DeviceSocketProvider';
import { getDeviceData } from '../services/deviceService';

const generateHourlyData = () => {
  return Array.from({ length: 24 }, (_, i) => {
    const hour = i;
    const isDaylight = hour >= 6 && hour <= 18;
    return {
      time: `${hour}:00`,
      power: isDaylight ? Math.random() * 5 + 2 : 0,
      voltage: isDaylight ? 220 + Math.random() * 10 : 0,
      current: isDaylight ? 10 + Math.random() * 5 : 0,
    };
  });
};

const generateDailyData = () => {
  return Array.from({ length: 30 }, (_, i) => ({
    day: `${i + 1}`,
    energy: Math.random() * 50 + 30,
    efficiency: 85 + Math.random() * 10,
  }));
};

const diagnosticIssues = [
  {
    id: 1,
    component: 'Inverter A',
    issue: 'Overheating detected',
    severity: 'high',
    recommendation: 'Check cooling system and ventilation'
  },
  {
    id: 2,
    component: 'Panel Array 1',
    issue: 'Reduced output efficiency',
    severity: 'medium',
    recommendation: 'Clean panels and check for shading'
  },
  {
    id: 3,
    component: 'Battery Bank',
    issue: 'Charging cycle irregularity',
    severity: 'low',
    recommendation: 'Monitor charge controller settings'
  }
];

interface DeviceReading {
  _id: string;
  deviceId: string;
  sensors: {
    voltage_v: number;
    current_a: number;
    power_w: number;
    shunt_mV: number;
    env: {
      temperature_c: number;
      humidity_pct: number;
    };
  };
  gps: {
    lat: number;
    lng: number;
    hasFix: boolean;
  };
  receivedAt: string;
}

export const TechnicianSystemDetail: React.FC = () => {
  const { t } = useLanguage();
  const [hourlyData] = useState(generateHourlyData());
  const [dailyData] = useState(generateDailyData());
  const [report, setReport] = useState('');
  const [photos, setPhotos] = useState<File[]>([]);
  const { deviceData } = useDeviceSocket();
  const [latestReading, setLatestReading] = useState<DeviceReading | null>(null);
  const [historicalData, setHistoricalData] = useState<DeviceReading[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch device data on component mount
  useEffect(() => {
    const fetchDeviceData = async () => {
      try {
        setLoading(true);
        // In a real implementation, you would pass the actual device ID
        // const data = await getDeviceData('ESP32_001');
        // setHistoricalData(data);
      } catch (error) {
        console.error('Error fetching device data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDeviceData();
    
    // Refresh data every 30 seconds
    const interval = setInterval(fetchDeviceData, 30000);
    
    return () => {
      clearInterval(interval);
    };
  }, []);

  // Update latest reading when real-time data arrives
  useEffect(() => {
    if (deviceData) {
      const reading: DeviceReading = {
        _id: '',
        deviceId: deviceData.deviceId,
        sensors: deviceData.data.sensors,
        gps: deviceData.data.gps,
        receivedAt: deviceData.data.receivedAt
      };
      setLatestReading(reading);
    }
  }, [deviceData]);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newPhotos = Array.from(e.target.files);
      setPhotos(prev => [...prev, ...newPhotos]);
    }
  };

  const removePhoto = (index: number) => {
    setPhotos(prev => prev.filter((_, i) => i !== index));
  };

  // Use real-time data if available, otherwise use mock data
  const currentPower = latestReading?.sensors.power_w ?? 4850;
  const currentVoltage = latestReading?.sensors.voltage_v ?? 225.3;
  const currentTemperature = latestReading?.sensors.env.temperature_c ?? 45.2;
  const batteryLevel = 85; // This would come from the device data in a real implementation

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">SMKN 1 Cimahi - Solar System</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Detailed view of installation performance and diagnostics
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Badge variant="outline" className="border-green-500 text-green-700 dark:text-green-400">
            Active
          </Badge>
          <Badge variant="outline" className="border-blue-500 text-blue-700 dark:text-blue-400">
            25 kWp System
          </Badge>
        </div>
      </div>

      {/* Live Data Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-2 border-yellow-200 dark:border-yellow-900">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Current Generation</p>
                <p className="text-gray-900 dark:text-white">{(currentPower / 1000).toFixed(2)} kW</p>
                <p className="text-xs text-green-600 dark:text-green-400 flex items-center gap-1 mt-1">
                  <TrendingUp className="w-3 h-3" />
                  +12% from avg
                </p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900/30 rounded-xl flex items-center justify-center">
                <Zap className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-blue-200 dark:border-blue-900">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Voltage</p>
                <p className="text-gray-900 dark:text-white">{currentVoltage.toFixed(1)} V</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  DC: 380V / AC: {currentVoltage.toFixed(0)}V
                </p>
              </div>
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
                <Activity className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-red-200 dark:border-red-900">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Temperature</p>
                <p className="text-gray-900 dark:text-white">{currentTemperature.toFixed(1)}°C</p>
                <p className="text-xs text-orange-600 dark:text-orange-400 flex items-center gap-1 mt-1">
                  <AlertTriangle className="w-3 h-3" />
                  {currentTemperature > 40 ? 'Above normal' : 'Normal'}
                </p>
              </div>
              <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-xl flex items-center justify-center">
                <Thermometer className="w-6 h-6 text-red-600 dark:text-red-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-green-200 dark:border-green-900">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Battery Status</p>
                <p className="text-gray-900 dark:text-white">{batteryLevel}%</p>
                <p className="text-xs text-green-600 dark:text-green-400 mt-1">
                  Charging
                </p>
              </div>
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center">
                <Battery className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="live" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4">
          <TabsTrigger value="live">Live Data</TabsTrigger>
          <TabsTrigger value="history">Historical</TabsTrigger>
          <TabsTrigger value="diagnostics">Diagnostics</TabsTrigger>
          <TabsTrigger value="report">Field Report</TabsTrigger>
        </TabsList>

        {/* Live Data Tab */}
        <TabsContent value="live" className="space-y-4">
          <Card className="border-2">
            <CardHeader>
              <CardTitle>Real-Time Performance</CardTitle>
              <CardDescription>Live power generation and system metrics</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={hourlyData.slice(-12)}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-700" />
                  <XAxis dataKey="time" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(255, 255, 255, 0.95)',
                      border: '1px solid #e5e7eb',
                      borderRadius: '0.5rem',
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="power"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    name="Power (kW)"
                    dot={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="voltage"
                    stroke="#10b981"
                    strokeWidth={2}
                    name="Voltage (V)"
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card className="border-2">
              <CardHeader>
                <CardTitle>System Status</CardTitle>
                <CardDescription>Current operational parameters</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Current</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        {latestReading?.sensors.current_a?.toFixed(2) ?? '12.4'} A
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Frequency</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">50.2 Hz</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Power Factor</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">0.98</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Humidity</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        {latestReading?.sensors.env.humidity_pct?.toFixed(1) ?? '65.2'}%
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Location</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">Cimahi</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Last Update</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        {latestReading ? new Date(latestReading.receivedAt).toLocaleTimeString() : 'Just now'}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardHeader>
                <CardTitle>Environmental Conditions</CardTitle>
                <CardDescription>Weather and environmental data</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <div className="flex items-center">
                    <MapPin className="w-5 h-5 text-blue-600 dark:text-blue-400 mr-3" />
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">GPS Location</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {latestReading?.gps.lat?.toFixed(6) ?? '-6.8455'}, {latestReading?.gps.lng?.toFixed(6) ?? '107.4845'}
                      </p>
                    </div>
                  </div>
                  <Badge variant="secondary" className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                    {latestReading?.gps.hasFix ? 'Fix Acquired' : 'No Fix'}
                  </Badge>
                </div>
                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <p className="text-sm text-gray-600 dark:text-gray-400">Irradiance</p>
                    <p className="text-lg font-semibold text-gray-900 dark:text-white">820 W/m²</p>
                  </div>
                  <div className="p-3 bg-amber-50 dark:bg-amber-900/20 rounded-lg">
                    <p className="text-sm text-gray-600 dark:text-gray-400">Wind Speed</p>
                    <p className="text-lg font-semibold text-gray-900 dark:text-white">3.2 m/s</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Historical Data Tab */}
        <TabsContent value="history" className="space-y-4">
          <Card className="border-2">
            <CardHeader>
              <CardTitle>30-Day Energy Production</CardTitle>
              <CardDescription>Historical performance data</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={dailyData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-700" />
                  <XAxis dataKey="day" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(255, 255, 255, 0.95)',
                      border: '1px solid #e5e7eb',
                      borderRadius: '0.5rem',
                    }}
                  />
                  <Legend />
                  <Bar dataKey="energy" fill="#3b82f6" name="Energy (kWh)" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="border-2">
            <CardHeader>
              <CardTitle>Efficiency Trends</CardTitle>
              <CardDescription>Panel performance over time</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={dailyData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-700" />
                  <XAxis dataKey="day" className="text-xs" />
                  <YAxis domain={[80, 100]} className="text-xs" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(255, 255, 255, 0.95)',
                      border: '1px solid #e5e7eb',
                      borderRadius: '0.5rem',
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="efficiency"
                    stroke="#10b981"
                    strokeWidth={2}
                    dot={{ r: 4 }}
                    name="Efficiency (%)"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Diagnostics Tab */}
        <TabsContent value="diagnostics" className="space-y-4">
          <Card className="border-2">
            <CardHeader>
              <CardTitle>System Diagnostics</CardTitle>
              <CardDescription>Identified issues and recommendations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {diagnosticIssues.map((issue) => (
                  <div 
                    key={issue.id} 
                    className={`p-4 rounded-lg border-l-4 ${
                      issue.severity === 'high' 
                        ? 'border-red-500 bg-red-50 dark:bg-red-900/20' 
                        : issue.severity === 'medium' 
                          ? 'border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20' 
                          : 'border-green-500 bg-green-50 dark:bg-green-900/20'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-medium text-gray-900 dark:text-white">{issue.component}</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{issue.issue}</p>
                        <p className="text-sm mt-2">{issue.recommendation}</p>
                      </div>
                      <Badge 
                        variant="secondary" 
                        className={
                          issue.severity === 'high' 
                            ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' 
                            : issue.severity === 'medium' 
                              ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' 
                              : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                        }
                      >
                        {issue.severity.charAt(0).toUpperCase() + issue.severity.slice(1)}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="border-2">
              <CardHeader>
                <CardTitle>Maintenance Schedule</CardTitle>
                <CardDescription>Upcoming service dates</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <div className="flex items-center">
                      <Clock className="w-5 h-5 text-blue-600 dark:text-blue-400 mr-3" />
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">Panel Cleaning</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Every 3 months</p>
                      </div>
                    </div>
                    <Badge variant="outline">Due in 12 days</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <div className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 mr-3" />
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">Inverter Check</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Completed</p>
                      </div>
                    </div>
                    <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                      Completed
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardHeader>
                <CardTitle>System Logs</CardTitle>
                <CardDescription>Recent system events</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">System started</span>
                    <span className="text-gray-900 dark:text-white">2024-01-15 06:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Max output reached</span>
                    <span className="text-gray-900 dark:text-white">2024-01-15 12:30</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Diagnostic scan</span>
                    <span className="text-gray-900 dark:text-white">2024-01-15 14:15</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Grid connection</span>
                    <span className="text-gray-900 dark:text-white">2024-01-15 06:05</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Field Report Tab */}
        <TabsContent value="report" className="space-y-4">
          <Card className="border-2">
            <CardHeader>
              <CardTitle>Field Service Report</CardTitle>
              <CardDescription>Document maintenance activities and findings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="technician">Technician Name</Label>
                  <Input id="technician" placeholder="Enter technician name" />
                </div>
                <div>
                  <Label htmlFor="date">Service Date</Label>
                  <Input id="date" type="date" />
                </div>
              </div>

              <div>
                <Label htmlFor="report">Service Report</Label>
                <Textarea 
                  id="report" 
                  placeholder="Describe the service performed, findings, and any corrective actions taken..." 
                  rows={6}
                  value={report}
                  onChange={(e) => setReport(e.target.value)}
                />
              </div>

              <div>
                <Label>Photos</Label>
                <div className="mt-2">
                  <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-gray-50 dark:bg-gray-800 border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <Upload className="w-8 h-8 mb-4 text-gray-500 dark:text-gray-400" />
                      <p className="mb-2 text-sm text-gray-500 dark:text-gray-400">
                        <span className="font-semibold">Click to upload</span> or drag and drop
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        PNG, JPG, GIF up to 10MB
                      </p>
                    </div>
                    <Input 
                      type="file" 
                      className="hidden" 
                      multiple 
                      accept="image/*" 
                      onChange={handlePhotoUpload}
                    />
                  </label>
                </div>
                
                {photos.length > 0 && (
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    {photos.map((photo, index) => (
                      <div key={index} className="relative group">
                        <img 
                          src={URL.createObjectURL(photo)} 
                          alt={`Uploaded ${index}`} 
                          className="w-full h-24 object-cover rounded-lg"
                        />
                        <button
                          onClick={() => removePhoto(index)}
                          className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex justify-end">
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <FileText className="w-4 h-4 mr-2" />
                  Submit Report
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};