"use client";

import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useTheme } from "next-themes";
import { BatteryCharging, Navigation, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

// Mock Stations from Delhi/NCR
const STATIONS = [
    { id: "1", name: "Cyber City Station", lat: 28.4950, lng: 77.0895, status: "OPEN", available: 12, distance: "1.2 km" },
    { id: "2", name: "Sector 29 Market", lat: 28.4697, lng: 77.0603, status: "BUSY", available: 2, distance: "3.5 km" },
    { id: "3", name: "Udyog Vihar Phase 4", lat: 28.5020, lng: 77.0700, status: "OPEN", available: 8, distance: "2.1 km" },
    { id: "4", name: "MG Road Metro", lat: 28.4795, lng: 77.0803, status: "OFFLINE", available: 0, distance: "4.0 km" },
];

function createStationIcon(status: string) {
    const colorClass = status === 'OPEN' ? 'bg-green-500' : status === 'BUSY' ? 'bg-orange-500' : 'bg-gray-500';

    return L.divIcon({
        className: 'custom-icon',
        html: `<div class="${colorClass} w-8 h-8 rounded-full border-2 border-white shadow-lg flex items-center justify-center animate-pulse">
             <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12.6667 2L2 13.3333H12.2222L11.3333 24L22 12.6667H11.7778L12.6667 2Z"/></svg>
           </div>`,
        iconSize: [32, 32],
        iconAnchor: [16, 32],
        popupAnchor: [0, -32]
    });
}

function MapController({ selectedStation }: { selectedStation: typeof STATIONS[0] | null }) {
    const map = useMap();

    useEffect(() => {
        if (selectedStation) {
            map.flyTo([selectedStation.lat, selectedStation.lng], 15, {
                animate: true,
                duration: 1.5
            });
        }
    }, [selectedStation, map]);

    return null;
}

export default function LeafletMap() {
    const [selectedStation, setSelectedStation] = useState<typeof STATIONS[0] | null>(null);
    const { theme } = useTheme();
    const [mounted, setMounted] = useState(false);

    // Fix Leaflet icon issue in Next.js
    useEffect(() => {
        setMounted(true);
        // @ts-ignore
        delete L.Icon.Default.prototype._getIconUrl;
        L.Icon.Default.mergeOptions({
            iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
            iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
            shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
        });
    }, []);

    // Avoid hydration mismatch/theme flash
    if (!mounted) return null;

    const isDark = theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);

    const tileLayer = isDark
        ? "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        : "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png";

    return (
        <div className="w-full h-[calc(100vh-64px-4rem)] md:h-[calc(100vh-100px)] relative rounded-xl overflow-hidden border border-border">
            <MapContainer
                center={[28.4850, 77.0750]}
                zoom={12}
                style={{ height: '100%', width: '100%', zIndex: 0 }}
                className="z-0"
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url={tileLayer}
                />

                <MapController selectedStation={selectedStation} />

                {STATIONS.map((station) => (
                    <Marker
                        key={station.id}
                        position={[station.lat, station.lng]}
                        icon={createStationIcon(station.status)}
                        eventHandlers={{
                            click: () => setSelectedStation(station),
                        }}
                    />
                ))}
            </MapContainer>

            {/* Floating Panel for Selected Station */}
            <AnimatePresence>
                {selectedStation && (
                    <motion.div
                        initial={{ y: 100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 100, opacity: 0 }}
                        className="absolute bottom-4 left-4 right-4 z-[500]"
                    >
                        <Card className="bg-black/90 backdrop-blur-xl border-white/10 max-w-sm mx-auto shadow-2xl">
                            <CardContent className="p-4">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h3 className="text-lg font-bold text-white">{selectedStation.name}</h3>
                                        <p className="text-sm text-gray-400">{selectedStation.distance} away</p>
                                    </div>
                                    <div className={`px-2 py-1 rounded text-xs font-bold ${selectedStation.status === 'OPEN' ? 'bg-green-500/20 text-green-500' :
                                        selectedStation.status === 'BUSY' ? 'bg-orange-500/20 text-orange-500' : 'bg-gray-500/20 text-gray-400'
                                        }`}>
                                        {selectedStation.status}
                                    </div>
                                </div>

                                <div className="flex items-center gap-4 mb-4">
                                    <div className="flex items-center gap-2">
                                        <Zap className="w-4 h-4 text-yellow-400" />
                                        <span className="text-sm font-semibold text-white">{selectedStation.available} Batteries</span>
                                    </div>
                                </div>

                                <div className="flex gap-2">
                                    <Button className="flex-1" variant="default">
                                        Reserve
                                    </Button>
                                    <Button className="flex-1" variant="outline" onClick={() => window.open(`https://maps.google.com/?q=${selectedStation.lat},${selectedStation.lng}`)}>
                                        <Navigation className="w-4 h-4 mr-2" /> Navigate
                                    </Button>
                                    <Button size="icon" variant="ghost" className="shrink-0" onClick={(e) => { e.stopPropagation(); setSelectedStation(null); }}>
                                        X
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
