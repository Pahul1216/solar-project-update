import React from 'react';

interface DeviceDetailProps {
  deviceId: string;
  onBack: () => void;
}

const DeviceDetail: React.FC<DeviceDetailProps> = ({ deviceId, onBack }) => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <button 
          onClick={onBack}
          className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          ← Back to Device List
        </button>
        <h1 className="text-3xl font-bold">Device: {deviceId}</h1>
        <div></div>
      </div>
      
      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-xl font-bold mb-4">Device Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Details</h3>
            <ul className="space-y-2">
              <li className="flex justify-between">
                <span className="text-gray-600">Device ID:</span>
                <span className="font-medium">{deviceId}</span>
              </li>
              <li className="flex justify-between">
                <span className="text-gray-600">Status:</span>
                <span className="font-medium text-green-600">Online</span>
              </li>
              <li className="flex justify-between">
                <span className="text-gray-600">Last Seen:</span>
                <span className="font-medium">Just now</span>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Latest Readings</h3>
            <ul className="space-y-2">
              <li className="flex justify-between">
                <span className="text-gray-600">Voltage:</span>
                <span className="font-medium">12.4 V</span>
              </li>
              <li className="flex justify-between">
                <span className="text-gray-600">Current:</span>
                <span className="font-medium">2.1 A</span>
              </li>
              <li className="flex justify-between">
                <span className="text-gray-600">Power:</span>
                <span className="font-medium">26.0 W</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeviceDetail;