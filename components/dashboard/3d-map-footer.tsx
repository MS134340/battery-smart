"use client";

import { useEffect, useState } from "react";
import { MapContainer, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useTheme } from "next-themes";

export function ThreeDMapFooter() {
    const { theme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    const isDark = theme === "dark" || (theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);

    // CartoCDN tiles (Light vs Dark Matter) - purely monochrome
    const tileUrl = isDark
        ? "https://{s}.basemaps.cartocdn.com/dark_nolabels/{z}/{x}/{y}{r}.png"
        : "https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}{r}.png";

    return (
        <div className="w-full h-[400px] relative overflow-hidden mt-12 group perspective-1000">
            {/* 3D Tilt Container */}
            <div
                className="w-full h-[120%] absolute -top-[10%] left-0 transition-transform duration-700 ease-out group-hover:rotate-x-12 opacity-80 hover:opacity-100"
                style={{
                    transform: "rotateX(60deg) scale(1.5)",
                    perspective: "1000px"
                }}
            >
                <MapContainer
                    center={[28.6139, 77.2090]} // New Delhi (example)
                    zoom={13}
                    scrollWheelZoom={false}
                    zoomControl={false}
                    dragging={false}
                    attributionControl={false}
                    className="w-full h-full grayscale contrast-125"
                >
                    <TileLayer url={tileUrl} />
                </MapContainer>
            </div>

            {/* Gradient Overlay to fade edges */}
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background/50 pointer-events-none" />

            {/* Label */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-center pointer-events-none z-10">
                <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground font-semibold">Live Network Coverage</p>
            </div>
        </div>
    );
}
