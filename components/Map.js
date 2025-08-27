import { useEffect, useState } from 'react';
import 'leaflet/dist/leaflet.css';

const Map = () => {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (isClient) {
      // Load Leaflet only on client side
      const L = require('leaflet');
      
      // Fix for default markers in Leaflet
      delete L.Icon.Default.prototype._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
        iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
      });

      // Initialize map
      const map = L.map('map').setView([40.7128, -74.0060], 13);

      // Add tile layer (OpenStreetMap)
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }).addTo(map);

      // Add markers for logistics centers
      const locations = [
        { lat: 40.7128, lng: -74.0060, title: 'New York Headquarters' },
        { lat: 40.7056, lng: -74.0081, title: 'NYC Distribution Center' },
        { lat: 40.7282, lng: -73.9842, title: 'Manhattan Warehouse' },
        { lat: 40.7421, lng: -73.9359, title: 'Queens Logistics Hub' },
        { lat: 40.8264, lng: -73.9231, title: 'Bronx Storage Facility' },
      ];

      locations.forEach(location => {
        L.marker([location.lat, location.lng])
          .addTo(map)
          .bindPopup(`<b>${location.title}</b><br>Global Logistics Center`);
      });

      // Clean up function
      return () => {
        map.remove();
      };
    }
  }, [isClient]);

  if (!isClient) {
    return (
      <div className="w-full h-96 rounded-lg bg-gray-200 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading map...</p>
        </div>
      </div>
    );
  }

  return <div id="map" className="w-full h-96 rounded-lg"></div>;
};

export default Map;