import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { GeoJSONFeatureCollection } from '../types/geojson';

interface MapViewProps {
  data: GeoJSONFeatureCollection | null;
}

export const MapView = ({ data }: MapViewProps) => {
  const mapRef = useRef<L.Map | null>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const geoJsonLayerRef = useRef<L.GeoJSON | null>(null);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapRef.current) {
      mapRef.current = L.map(mapContainerRef.current).setView([37.7749, -122.4194], 12);

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19,
      }).addTo(mapRef.current);
    }

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!mapRef.current || !data) return;

    if (geoJsonLayerRef.current) {
      mapRef.current.removeLayer(geoJsonLayerRef.current);
      geoJsonLayerRef.current = null;
    }

    if (data.features.length > 0) {
      geoJsonLayerRef.current = L.geoJSON(data, {
        pointToLayer: (feature, latlng) => {
          return L.circleMarker(latlng, {
            radius: 6,
            fillColor: '#3b82f6',
            color: '#fff',
            weight: 2,
            opacity: 1,
            fillOpacity: 0.8,
          });
        },
        style: (feature) => {
          if (feature?.geometry.type === 'LineString' || feature?.geometry.type === 'MultiLineString') {
            return {
              color: '#3b82f6',
              weight: 3,
              opacity: 0.8,
            };
          }
          return {
            fillColor: '#3b82f6',
            color: '#2563eb',
            weight: 2,
            opacity: 1,
            fillOpacity: 0.4,
          };
        },
        onEachFeature: (feature, layer) => {
          if (feature.properties) {
            const props = Object.entries(feature.properties)
              .map(([key, value]) => `<strong>${key}:</strong> ${value}`)
              .join('<br>');
            layer.bindPopup(`<div class="text-sm">${props}</div>`);
          }
        },
      }).addTo(mapRef.current);

      const bounds = geoJsonLayerRef.current.getBounds();
      if (bounds.isValid()) {
        mapRef.current.fitBounds(bounds, { padding: [50, 50] });
      }
    }
  }, [data]);

  return (
    <div className="relative h-full w-full">
      <div className="absolute inset-0 bg-gray-50 border-b border-gray-200 px-4 py-2 h-10 z-10">
        <h2 className="text-sm font-semibold text-gray-700">Map</h2>
      </div>
      <div ref={mapContainerRef} className="absolute inset-0 top-10" />
    </div>
  );
};
