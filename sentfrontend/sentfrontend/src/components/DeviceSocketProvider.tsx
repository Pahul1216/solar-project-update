import React, { createContext, useContext, useEffect, useState } from 'react';
import { io, Socket } from 'socket.io-client';

interface DeviceDataEvent {
  deviceId: string;
  data: {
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
  };
}

interface DeviceSocketContextType {
  isConnected: boolean;
  deviceData: DeviceDataEvent | null;
}

const DeviceSocketContext = createContext<DeviceSocketContextType | undefined>(undefined);

export const DeviceSocketProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isConnected, setIsConnected] = useState(false);
  const [deviceData, setDeviceData] = useState<DeviceDataEvent | null>(null);

  useEffect(() => {
    // Connect to socket server
    const socket: Socket = io('http://localhost:5000', {
      transports: ['websocket'],
    });

    socket.on('connect', () => {
      console.log('Connected to device socket');
      setIsConnected(true);
    });

    socket.on('disconnect', () => {
      console.log('Disconnected from device socket');
      setIsConnected(false);
    });

    // Listen for device data events
    socket.on('deviceData', (data: DeviceDataEvent) => {
      console.log('Received device data:', data);
      setDeviceData(data);
    });

    // Clean up on unmount
    return () => {
      socket.close();
    };
  }, []);

  return (
    <DeviceSocketContext.Provider value={{ isConnected, deviceData }}>
      {children}
    </DeviceSocketContext.Provider>
  );
};

export const useDeviceSocket = () => {
  const context = useContext(DeviceSocketContext);
  if (context === undefined) {
    throw new Error('useDeviceSocket must be used within a DeviceSocketProvider');
  }
  return context;
};