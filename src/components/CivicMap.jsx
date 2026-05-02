import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { cn } from '../utils';

// Fix for default marker icons in React-Leaflet
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

const CivicMap = ({ country }) => {
  return (
    <div className="w-full h-[600px] rounded-[3rem] overflow-hidden border border-slate-800 shadow-2xl relative">
      <div className="absolute top-6 left-6 z-[400] bg-slate-900/80 backdrop-blur-md p-4 rounded-2xl border border-slate-700 max-w-xs">
         <h3 className="font-bold text-sm mb-1">Interactive Vibe Map</h3>
         <p className="text-xs text-slate-400">Click markers to discover local voting history and "Vibe" facts.</p>
      </div>
      
      <MapContainer 
        center={country.mapCenter} 
        zoom={country.zoom} 
        style={{ height: '100%', width: '100%', background: '#020617' }}
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        />
        {country.markers.map(marker => (
          <Marker key={marker.id} position={marker.pos}>
            <Popup>
              <div className="p-2 min-w-[200px]">
                <h4 className="font-bold text-slate-900 text-lg mb-1">{marker.name}</h4>
                <div className="h-px bg-slate-200 mb-2" />
                <p className="text-slate-600 text-sm leading-relaxed">
                   <span className="font-bold text-blue-600 uppercase text-[10px] block mb-1">Vibe Fact</span>
                   {marker.fact}
                </p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default CivicMap;
