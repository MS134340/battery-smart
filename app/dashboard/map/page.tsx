"use client";

import dynamic from "next/dynamic";
import { Loader2 } from "lucide-react";

const LeafletMap = dynamic(() => import("@/components/map/leaflet-map"), {
    ssr: false,
    loading: () => (
        <div className="w-full h-[calc(100vh-100px)] flex items-center justify-center bg-secondary/10 rounded-xl">
            <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
        </div>
    ),
});

export default function MapPage() {
    return (
        <div className="h-full w-full">
            <h1 className="text-2xl font-bold mb-4 md:hidden">Station Finder</h1>
            <LeafletMap />
        </div>
    );
}
