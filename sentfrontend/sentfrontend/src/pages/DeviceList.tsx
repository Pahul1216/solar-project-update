import React, { useState, useEffect } from 'react';
import DeviceDetail from './DeviceDetail';
import { useDeviceSocket } from '../components/DeviceSocketProvider';
import { Map, List } from 'lucide-react';
import { getDevices } from '../services/deviceService';

interface Device {
  _id: string;
  deviceId: string;
  firmware?: string;
  lastSeen?: string;
}

interface DeviceListProps {
  onViewDevice: (deviceId: string) => void;
  currentDeviceId: string;
}

const DeviceList: React.FC<DeviceListProps> = ({ onViewDevice, currentDeviceId }) => {
  const [devices, setDevices] = useState<Device[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedDeviceId, setSelectedDeviceId] = useState<string | null>(currentDeviceId || null);
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const { isConnected, deviceData } = useDeviceSocket();

  useEffect(() => {
    const fetchDevices = async () => {
      try {
        setLoading(true);
        const deviceData = await getDevices();
        setDevices(deviceData);
      } catch (err: any) {
        setError(err.message || 'Failed to fetch devices');
        console.error('Error fetching devices:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDevices();
    
    // Refresh devices every 30 seconds
    const interval = setInterval(fetchDevices, 30000);
    
    return () => {
      clearInterval(interval);
    };
  }, []);

  // Update device list when new data arrives
  useEffect(() => {
    if (deviceData) {
      // Update the lastSeen time for the device
      setDevices(prevDevices => 
        prevDevices.map(device => 
          device.deviceId === deviceData.deviceId
            ? { ...device, lastSeen: deviceData.data.receivedAt }
            : device
        )
      );
    }
  }, [deviceData]);

  const formatDate = (dateString?: string) => {
    if (!dateString) return 'Never';
    return new Date(dateString).toLocaleString();
  };

  const isDeviceOnline = (lastSeen?: string) => {
    if (!lastSeen) return false;
    const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);
    return new Date(lastSeen) > fiveMinutesAgo;
  };

  if (selectedDeviceId) {
    return <DeviceDetail deviceId={selectedDeviceId} onBack={() => setSelectedDeviceId(null)} />;
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
        <strong className="font-bold">Error: </strong>
        <span className="block sm:inline">{error}</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Devices</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Manage your IoT devices and view real-time data
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className={`flex items-center text-sm ${isConnected ? 'text-green-600' : 'text-red-600'}`}>
            <div className={`w-2 h-2 rounded-full mr-2 ${isConnected ? 'bg-green-500' : 'bg-red-500'}`}></div>
            {isConnected ? 'Connected' : 'Disconnected'}
          </div>
          <div className="flex border border-gray-300 dark:border-gray-600 rounded-lg overflow-hidden">
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 ${viewMode === 'list' ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'}`}
            >
              <List className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('map')}
              className={`p-2 ${viewMode === 'map' ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'}`}
            >
              <Map className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {viewMode === 'list' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {devices.map((device) => (
            <div 
              key={device._id} 
              className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => onViewDevice(device.deviceId)}
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">{device.deviceId}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Firmware: {device.firmware || 'Unknown'}
                  </p>
                </div>
                <div className={`px-2 py-1 rounded-full text-xs ${
                  isDeviceOnline(device.lastSeen) 
                    ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' 
                    : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                }`}>
                  {isDeviceOnline(device.lastSeen) ? 'Online' : 'Offline'}
                </div>
              </div>
              <div className="mt-3 text-sm text-gray-600 dark:text-gray-400">
                Last seen: {formatDate(device.lastSeen)}
              </div>
              {deviceData && deviceData.deviceId === device.deviceId && (
                <div className="mt-2 p-2 bg-blue-50 dark:bg-blue-900/30 rounded text-sm">
                  <div className="font-medium text-blue-700 dark:text-blue-300">Latest Reading</div>
                  <div className="grid grid-cols-2 gap-1 mt-1">
                    <div>Voltage: {deviceData.data.sensors.voltage_v?.toFixed(2)} V</div>
                    <div>Current: {deviceData.data.sensors.current_a?.toFixed(2)} A</div>
                    <div>Power: {deviceData.data.sensors.power_w?.toFixed(2)} W</div>
                    <div>Temperature: {deviceData.data.sensors.env?.temperature_c?.toFixed(1)} °C</div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-gray-100 dark:bg-gray-800 rounded-lg h-96 flex items-center justify-center">
          <p className="text-gray-500 dark:text-gray-400">Map view coming soon</p>
        </div>
      )}
    </div>
  );
};

export default DeviceList;