import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from 'react-leaflet';
import L from 'leaflet';
import { BusinessLocation } from '../types';

// Fix Leaflet icon issue
// @ts-ignore
import markerIcon from 'leaflet/dist/images/marker-icon.png';
// @ts-ignore
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

const DefaultIcon = L.icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

interface MapViewProps {
  center: [number, number];
  shops: BusinessLocation[];
  onLocationSelect: (lat: number, lng: number) => void;
  selectedLocation: [number, number] | null;
}

function ChangeView({ center }: { center: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, 15);
  }, [center, map]);
  return null;
}

function MapEvents({ onLocationSelect }: { onLocationSelect: (lat: number, lng: number) => void }) {
  const map = useMap();
  useEffect(() => {
    map.on('click', (e) => {
      onLocationSelect(e.latlng.lat, e.latlng.lng);
    });
  }, [map, onLocationSelect]);
  return null;
}

const getShopIcon = (type: string) => {
  const colors: Record<string, string> = {
    grocery: '#10b981',
    bakery: '#f59e0b',
    pharmacy: '#ef4444',
    restaurant: '#3b82f6',
    mobile: '#8b5cf6',
    service: '#ec4899',
  };
  
  return L.divIcon({
    className: 'custom-div-icon',
    html: `<div style="background-color: ${colors[type] || '#666'}; width: 12px; height: 12px; border-radius: 50%; border: 2px solid white; box-shadow: 0 0 5px rgba(0,0,0,0.3);"></div>`,
    iconSize: [12, 12],
    iconAnchor: [6, 6],
  });
};

export default function MapView({ center, shops, onLocationSelect, selectedLocation }: MapViewProps) {
  return (
    <div className="w-full h-full relative rounded-2xl overflow-hidden border border-white/5 shadow-2xl">
      <MapContainer center={center} zoom={15} style={{ height: '100%', width: '100%' }} zoomControl={false}>
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        />
        <ChangeView center={center} />
        <MapEvents onLocationSelect={onLocationSelect} />
        
        {/* Heatmap Simulation Layer */}
        {shops.map((shop) => (
          <Circle
            key={`heat-${shop.id}`}
            center={[shop.lat, shop.lng]}
            radius={200}
            pathOptions={{
              fillColor: shop.demandScore > 80 ? '#ef4444' : shop.demandScore > 60 ? '#f59e0b' : '#10b981',
              fillOpacity: 0.15,
              stroke: false,
            }}
          />
        ))}

        {/* Existing Shops */}
        {shops.map((shop) => (
          <Marker 
            key={shop.id} 
            position={[shop.lat, shop.lng]} 
            icon={getShopIcon(shop.type)}
          >
            <Popup className="custom-popup">
              <div className="p-2">
                <h3 className="font-bold text-zinc-900">{shop.name}</h3>
                <p className="text-xs text-zinc-500 capitalize">{shop.type}</p>
                <div className="mt-2 flex gap-2">
                  <span className="text-[10px] bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded">Demand: {shop.demandScore}</span>
                  <span className="text-[10px] bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded">Supply: {shop.supplyScore}</span>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}

        {/* Selected Location / Digital Twin Target */}
        {selectedLocation && (
          <Marker position={selectedLocation}>
            <Popup>
              <div className="p-1">
                <p className="font-bold text-emerald-600">Digital Twin Target</p>
                <p className="text-[10px] text-zinc-400">Analyzing potential...</p>
              </div>
            </Popup>
            <Circle 
              center={selectedLocation} 
              radius={100} 
              pathOptions={{ color: '#10b981', fillColor: '#10b981', fillOpacity: 0.2, dashArray: '5, 5' }} 
            />
          </Marker>
        )}
      </MapContainer>
      
      {/* Map Legend */}
      <div className="absolute bottom-6 left-6 bg-[#141414]/90 backdrop-blur-md border border-white/10 p-4 rounded-xl z-[1000] shadow-xl">
        <h4 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-3">Market Opportunity</h4>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500/30 border border-red-500/50" />
            <span className="text-xs text-zinc-300">High Opportunity</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-amber-500/30 border border-amber-500/50" />
            <span className="text-xs text-zinc-300">Moderate Growth</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-emerald-500/30 border border-emerald-500/50" />
            <span className="text-xs text-zinc-300">Saturated Zone</span>
          </div>
        </div>
      </div>
    </div>
  );
}
