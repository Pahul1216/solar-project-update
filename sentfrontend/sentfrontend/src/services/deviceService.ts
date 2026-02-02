import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

interface Device {
  _id: string;
  deviceId: string;
  firmware?: string;
  lastSeen?: string;
}

interface SensorData {
  voltage_v: number;
  current_a: number;
  power_w: number;
  shunt_mV: number;
  env: {
    temperature_c: number;
    humidity_pct: number;
  };
}

interface GPSData {
  lat: number;
  lng: number;
  hasFix: boolean;
}

interface DeviceData {
  _id: string;
  deviceId: string;
  firmware?: string;
  sensors: SensorData;
  gps: GPSData;
  ts_device: number;
  localMillis: number;
  receivedAt: string;
}

// Get list of devices
export const getDevices = async (): Promise<Device[]> => {
  try {
    const response = await axios.get(`${API_BASE_URL}/devices`);
    return response.data;
  } catch (error) {
    console.error('Error fetching devices:', error);
    throw error;
  }
};

// Get device data with optional time range
export const getDeviceData = async (deviceId: string, from?: string, to?: string): Promise<DeviceData[]> => {
  try {
    const params: Record<string, string> = {};
    if (from) params.from = from;
    if (to) params.to = to;
    
    const response = await axios.get(`${API_BASE_URL}/devices/${deviceId}/data`, { params });
    return response.data;
  } catch (error) {
    console.error('Error fetching device data:', error);
    throw error;
  }
};

// Create a new device (admin only)
export const createDevice = async (deviceId: string): Promise<any> => {
  try {
    const response = await axios.post(`${API_BASE_URL}/devices`, { deviceId });
    return response.data;
  } catch (error) {
    console.error('Error creating device:', error);
    throw error;
  }
};

// Delete a device (admin only)
export const deleteDevice = async (deviceId: string): Promise<any> => {
  try {
    const response = await axios.delete(`${API_BASE_URL}/devices/${deviceId}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting device:', error);
    throw error;
  }
};

// Rotate device secret (admin only)
export const rotateDeviceSecret = async (deviceId: string): Promise<any> => {
  try {
    const response = await axios.post(`${API_BASE_URL}/devices/rotate-secret`, { deviceId });
    return response.data;
  } catch (error) {
    console.error('Error rotating device secret:', error);
    throw error;
  }
};