import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

interface DeviceMapProps {
  onLocationSelect?: (lat: number, lng: number) => void;
}

const DeviceMap: React.FC<DeviceMapProps> = ({ onLocationSelect }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const leafletMap = useRef<L.Map | null>(null);

  useEffect(() => {
    // Only create the map if it doesn't exist yet
    if (mapRef.current && !leafletMap.current) {
      // STEP 1: ADD maxZoom and worldCopyJump HERE
      leafletMap.current = L.map(mapRef.current, {
        maxZoom: 19,           // Allows zooming into house level
        scrollWheelZoom: true, // Ensures mouse wheel zooming works
      }).setView([-6.9175, 107.6191], 8);

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap',
        maxZoom: 19, // Must also set maxZoom on the tile layer
      }).addTo(leafletMap.current);

      // STEP 2: ADD CLICK LISTENER
      leafletMap.current.on('click', (e) => {
        const { lat, lng } = e.latlng;
        console.log(`Map clicked at: ${lat}, ${lng}`);
        
        // This sends the coordinates up to LandingPage
        if (onLocationSelect) {
          onLocationSelect(lat, lng);
        }
      });

      L.marker([-6.9175, 107.6191]).addTo(leafletMap.current)
        .bindPopup('Device Alpha - Active');

      fetch('/west_java.geojson')
        .then(res => res.json())
        .then(data => {
          if (leafletMap.current) {
            L.geoJSON(data).addTo(leafletMap.current);
          }
        })
        .catch(err => console.error("Map Data Error:", err));
    }

    return () => {
      if (leafletMap.current) {
        leafletMap.current.remove();
        leafletMap.current = null;
      }
    };
  }, [onLocationSelect]); // Re-run if prop changes

  return (
    <div 
      ref={mapRef} 
      style={{ height: '500px', width: '100%', borderRadius: '12px', border: '1px solid #ddd', zIndex: 1 }} 
    />
  );
};

export default DeviceMap;