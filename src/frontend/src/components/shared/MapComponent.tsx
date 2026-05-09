import { useCallback, useEffect, useRef, useState } from "react";
import { buildFallbackRoute } from "../../lib/mockData";
import type { Driver, LatLng } from "../../types";
import { MapSkeleton } from "./LoadingSkeleton";

const GWADAR_CENTER: LatLng = { lat: 25.1264, lng: 62.3225 };

const VEHICLE_EMOJIS: Record<string, string> = {
  Bike: "🏍️",
  Rickshaw: "🛺",
  RickshawSingle: "🛺",
  RickshawDouble: "🛺",
  RickshawTriple: "🛺",
  Car: "🚗",
  PremiumCar: "🚙",
};

export interface MapComponentProps {
  center?: LatLng;
  zoom?: number;
  userLocation?: LatLng | null;
  nearbyDrivers?: Driver[];
  pickupLocation?: LatLng | null;
  dropoffLocation?: LatLng | null;
  showRoute?: boolean;
  /** "blue" = driver-to-pickup, "green" = en-route-to-destination */
  routeColor?: "blue" | "green" | "gold";
  /** When provided the component animates a vehicle marker along this route */
  animatedDriverPos?: LatLng | null;
  vehicleEmoji?: string;
  className?: string;
  height?: string;
}

export function MapComponent({
  center = GWADAR_CENTER,
  zoom = 14,
  userLocation,
  nearbyDrivers = [],
  pickupLocation,
  dropoffLocation,
  showRoute = false,
  routeColor = "gold",
  animatedDriverPos,
  vehicleEmoji = "🚗",
  className = "",
  height = "300px",
}: MapComponentProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  // biome-ignore lint/suspicious/noExplicitAny: Leaflet dynamic import
  const mapInstanceRef = useRef<any>(null);
  // biome-ignore lint/suspicious/noExplicitAny: Leaflet dynamic import
  const markersRef = useRef<any[]>([]);
  // biome-ignore lint/suspicious/noExplicitAny: Leaflet dynamic import
  const animMarkerRef = useRef<any>(null);
  // biome-ignore lint/suspicious/noExplicitAny: Leaflet dynamic import
  const routeLayerRef = useRef<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [mapError, setMapError] = useState<string | null>(null);
  const [retryKey, setRetryKey] = useState(0);

  const handleRetry = useCallback(() => {
    setMapError(null);
    setIsLoading(true);
    setRetryKey((k) => k + 1);
  }, []);

  // Initialise map once on mount (retryKey forces re-init)
  // biome-ignore lint/correctness/useExhaustiveDependencies: intentional
  useEffect(() => {
    // biome-ignore lint/suspicious/noExplicitAny: Leaflet dynamic import
    let L: any;
    let cancelled = false;

    async function initMap() {
      try {
        L = await import("leaflet");
        await import("leaflet/dist/leaflet.css");

        if (cancelled || !mapRef.current || mapInstanceRef.current) return;

        // Fix default icon URLs in bundled apps
        L.Icon.Default.mergeOptions({
          iconUrl:
            "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
          iconRetinaUrl:
            "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
          shadowUrl:
            "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
        });

        const map = L.map(mapRef.current, {
          center: [center.lat, center.lng],
          zoom,
          zoomControl: true,
          attributionControl: true,
          scrollWheelZoom: true,
        });

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          maxZoom: 19,
          attribution: "\u00a9 OpenStreetMap contributors",
        }).addTo(map);

        mapInstanceRef.current = map;
        setIsLoading(false);
      } catch (err) {
        if (!cancelled) {
          setMapError("Map failed to load. Check your connection.");
          setIsLoading(false);
          console.error("Map init error:", err);
        }
      }
    }

    initMap();

    return () => {
      cancelled = true;
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
        markersRef.current = [];
        animMarkerRef.current = null;
        routeLayerRef.current = null;
      }
    };
  }, [retryKey]); // eslint-disable-line react-hooks/exhaustive-deps

  // Update static markers (user, nearby drivers, pickup, dropoff)
  useEffect(() => {
    async function updateMarkers() {
      if (!mapInstanceRef.current) return;
      const L = await import("leaflet");
      const map = mapInstanceRef.current;

      // Clear previous static markers
      for (const m of markersRef.current) m.remove();
      markersRef.current = [];

      // User GPS dot — blue pulsing
      if (userLocation) {
        const gpsDot = L.divIcon({
          html: `<div style="
            width:18px;height:18px;
            background:#3B82F6;
            border:3px solid white;
            border-radius:50%;
            box-shadow:0 0 0 5px rgba(59,130,246,0.35),0 0 0 10px rgba(59,130,246,0.15);
            animation:gps-pulse 2s ease-in-out infinite;
          "></div>`,
          iconSize: [18, 18],
          iconAnchor: [9, 9],
          className: "",
        });
        markersRef.current.push(
          L.marker([userLocation.lat, userLocation.lng], { icon: gpsDot })
            .addTo(map)
            .bindPopup("Your Location"),
        );
        // Pan smoothly to user location
        map.setView([userLocation.lat, userLocation.lng], zoom, {
          animate: true,
        });
      }

      // Nearby driver markers
      for (const driver of nearbyDrivers) {
        const emoji = VEHICLE_EMOJIS[driver.vehicleType] ?? "🚗";
        const icon = L.divIcon({
          html: `<div style="
            font-size:22px;
            filter:drop-shadow(0 2px 4px rgba(0,0,0,0.5));
            cursor:pointer;
          ">${emoji}</div>`,
          iconSize: [28, 28],
          iconAnchor: [14, 14],
          className: "",
        });
        markersRef.current.push(
          L.marker([driver.coords.lat, driver.coords.lng], { icon })
            .addTo(map)
            .bindPopup(
              `<b>${driver.name}</b><br/>\u2605 ${driver.rating} &bull; ${driver.vehicleModel}`,
            ),
        );
      }

      // Pickup marker — green pin
      if (pickupLocation) {
        const pickupIcon = L.divIcon({
          html: `<div style="position:relative">
            <div style="
              width:22px;height:22px;
              background:#22C55E;
              border:3px solid white;
              border-radius:50%;
              box-shadow:0 2px 8px rgba(34,197,94,0.6);
            "></div>
            <div style="
              position:absolute;bottom:-6px;left:50%;transform:translateX(-50%);
              width:0;height:0;
              border-left:5px solid transparent;
              border-right:5px solid transparent;
              border-top:8px solid #22C55E;
            "></div>
          </div>`,
          iconSize: [22, 30],
          iconAnchor: [11, 30],
          className: "",
        });
        markersRef.current.push(
          L.marker([pickupLocation.lat, pickupLocation.lng], {
            icon: pickupIcon,
          })
            .addTo(map)
            .bindPopup("<b>Pickup</b>"),
        );
      }

      // Dropoff marker — red pin
      if (dropoffLocation) {
        const dropoffIcon = L.divIcon({
          html: `<div style="position:relative">
            <div style="
              width:22px;height:22px;
              background:#EF4444;
              border:3px solid white;
              border-radius:50%;
              box-shadow:0 2px 8px rgba(239,68,68,0.6);
            "></div>
            <div style="
              position:absolute;bottom:-6px;left:50%;transform:translateX(-50%);
              width:0;height:0;
              border-left:5px solid transparent;
              border-right:5px solid transparent;
              border-top:8px solid #EF4444;
            "></div>
          </div>`,
          iconSize: [22, 30],
          iconAnchor: [11, 30],
          className: "",
        });
        markersRef.current.push(
          L.marker([dropoffLocation.lat, dropoffLocation.lng], {
            icon: dropoffIcon,
          })
            .addTo(map)
            .bindPopup("<b>Dropoff</b>"),
        );
      }
    }

    updateMarkers();
  }, [userLocation, nearbyDrivers, pickupLocation, dropoffLocation, zoom]);

  // Draw route polyline using OSRM → fallback to road waypoints
  useEffect(() => {
    if (!showRoute || !pickupLocation || !dropoffLocation) return;

    let cancelled = false;

    async function drawRoute() {
      if (!mapInstanceRef.current || !pickupLocation || !dropoffLocation)
        return;
      const L = await import("leaflet");
      const map = mapInstanceRef.current;

      // Remove old route layer
      if (routeLayerRef.current) {
        routeLayerRef.current.remove();
        routeLayerRef.current = null;
      }

      const lineColor =
        routeColor === "blue"
          ? "#3B82F6"
          : routeColor === "green"
            ? "#22C55E"
            : "#FFD700";

      let waypoints: LatLng[] = [];

      try {
        const osrmUrl = `https://router.project-osrm.org/route/v1/driving/${pickupLocation.lng},${pickupLocation.lat};${dropoffLocation.lng},${dropoffLocation.lat}?overview=full&geometries=geojson`;
        const res = await fetch(osrmUrl, { signal: AbortSignal.timeout(5000) });
        if (res.ok) {
          const data = await res.json();
          const coords = data?.routes?.[0]?.geometry?.coordinates as
            | [number, number][]
            | undefined;
          if (coords && coords.length > 1) {
            waypoints = coords.map(([lng, lat]) => ({ lat, lng }));
          }
        }
      } catch {
        // Network error — use fallback
      }

      if (waypoints.length < 2) {
        waypoints = buildFallbackRoute(pickupLocation, dropoffLocation);
      }

      if (cancelled) return;

      const latLngs = waypoints.map((p) => [p.lat, p.lng] as [number, number]);
      const poly = L.polyline(latLngs, {
        color: lineColor,
        weight: 5,
        opacity: 0.9,
        lineJoin: "round",
        lineCap: "round",
      }).addTo(map);

      routeLayerRef.current = poly;
      map.fitBounds(poly.getBounds(), { padding: [50, 50], animate: true });
    }

    drawRoute();
    return () => {
      cancelled = true;
    };
  }, [showRoute, pickupLocation, dropoffLocation, routeColor]);

  // Animate driver marker position along route
  useEffect(() => {
    async function updateAnimMarker() {
      if (!mapInstanceRef.current) return;
      const L = await import("leaflet");
      const map = mapInstanceRef.current;

      if (!animatedDriverPos) {
        if (animMarkerRef.current) {
          animMarkerRef.current.remove();
          animMarkerRef.current = null;
        }
        return;
      }

      const icon = L.divIcon({
        html: `<div style="
          font-size:28px;
          filter:drop-shadow(0 3px 6px rgba(0,0,0,0.5));
          animation:driver-pulse 1s ease-in-out infinite alternate;
        ">${vehicleEmoji}</div>`,
        iconSize: [36, 36],
        iconAnchor: [18, 18],
        className: "",
      });

      if (animMarkerRef.current) {
        animMarkerRef.current.setLatLng([
          animatedDriverPos.lat,
          animatedDriverPos.lng,
        ]);
      } else {
        animMarkerRef.current = L.marker(
          [animatedDriverPos.lat, animatedDriverPos.lng],
          { icon, zIndexOffset: 1000 },
        ).addTo(map);
      }

      // Smoothly pan map to keep driver in view
      map.panTo([animatedDriverPos.lat, animatedDriverPos.lng], {
        animate: true,
        duration: 0.8,
      });
    }

    updateAnimMarker();
  }, [animatedDriverPos, vehicleEmoji]);

  if (mapError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-muted/40 rounded-xl border border-border ${className}`}
        style={{ height }}
      >
        <div className="text-4xl mb-3">🗺️</div>
        <p className="text-sm font-medium text-foreground mb-1">
          Map unavailable
        </p>
        <p className="text-xs text-muted-foreground mb-4 text-center px-4">
          {mapError}
        </p>
        <button
          type="button"
          onClick={handleRetry}
          className="px-4 py-2 text-xs font-bold rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden rounded-xl ${className}`}
      style={{ height }}
    >
      {isLoading && (
        <div className="absolute inset-0 z-10">
          <MapSkeleton />
        </div>
      )}
      {/* The map div must always be in DOM for Leaflet to bind to */}
      <div ref={mapRef} className="w-full h-full" style={{ zIndex: 0 }} />
    </div>
  );
}

export default MapComponent;
