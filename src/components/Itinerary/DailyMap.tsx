"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import "leaflet/dist/leaflet.css";
import { ActivityStop, DayItinerary, DiningCard } from "@/types/itinerary";
import { Navigation, ExternalLink } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  inferSpotCoordinates,
  isInsideMainlandChina,
  normalizeLatLng,
  resolveCityReferenceCenter,
  spreadOverlappingPins,
} from "@/lib/geo-utils";

interface DailyMapProps {
  day: DayItinerary;
  destinations?: string[];
}

interface MapPinEntry {
  kind: "activity" | "dining";
  lat: number;
  lng: number;
  rawLat: number;
  rawLng: number;
  badge: string;
  title: string;
  subtitle: string;
  detail: string;
  gmapsQuery: string;
}

function escapeHtml(str: string | undefined): string {
  if (!str) return "";
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export const DailyMap: React.FC<DailyMapProps> = ({ day, destinations }) => {
  const { locale, t } = useLanguage();
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<any>(null);
  const tileLayerRef = useRef<any>(null);

  const destinationStr =
    (destinations && destinations.length > 0
      ? destinations.join(" + ")
      : `${day.dateOrLabel || ""} ${day.theme || ""}`).trim();
  const cityRef = useMemo(
    () => resolveCityReferenceCenter(destinationStr),
    [destinationStr]
  );

  const normalizedDayCenter = useMemo(
    () => normalizeLatLng(day.mapConfig?.center, cityRef) || cityRef,
    [day.mapConfig?.center, cityRef]
  );

  const { pins, activityCoords, center } = useMemo(() => {
    const rawPins: MapPinEntry[] = [];
    const actCoordsList: [number, number][] = [];

    // 1. Collect all non-transit timeline stops (healing missing `type`, swapped [lng, lat], or missing coords)
    let actNum = 0;
    for (const item of day.timeline || []) {
      if (!item || item.type === "transit") continue;
      const act = item as ActivityStop;
      if (!act.name) continue;

      const resolved =
        normalizeLatLng(act.coordinates, normalizedDayCenter) ||
        inferSpotCoordinates(
          `${act.name} ${act.dropOffPoint || ""} ${act.description || ""}`,
          destinationStr,
          normalizedDayCenter
        );
      if (!resolved) continue;

      actNum += 1;
      actCoordsList.push(resolved);
      rawPins.push({
        kind: "activity",
        lat: resolved[0],
        lng: resolved[1],
        rawLat: resolved[0],
        rawLng: resolved[1],
        badge: String(actNum),
        title: `${actNum}. ${act.name}`,
        subtitle: act.timeSlot || "",
        detail: act.dropOffPoint || "",
        gmapsQuery: `${resolved[0]},${resolved[1]}`,
      });
    }

    // 2. Collect recommended diners (lunch / dinner / supper) when coordinates or neighborhood can be resolved
    const mealDefs: Array<{
      meal: DiningCard | undefined;
      badge: string;
      labelZh: string;
      labelEn: string;
    }> = [
      {
        meal: day.meals?.lunch,
        badge: locale === "en" ? "L" : "午",
        labelZh: "午餐",
        labelEn: "Lunch",
      },
      {
        meal: day.meals?.dinner,
        badge: locale === "en" ? "D" : "晚",
        labelZh: "晚餐",
        labelEn: "Dinner",
      },
      {
        meal: day.meals?.supperOrSnack,
        badge: locale === "en" ? "S" : "宵",
        labelZh: "夜宵 / 甜品",
        labelEn: "Supper / Cafe",
      },
    ];

    const fallbackAnchor =
      actCoordsList[0] || normalizedDayCenter || [35.6812, 139.7671];

    for (const { meal, badge, labelZh, labelEn } of mealDefs) {
      if (!meal || !meal.restaurantName) continue;
      const mealCoords =
        normalizeLatLng(meal.coordinates, fallbackAnchor) ||
        inferSpotCoordinates(
          `${meal.restaurantName} ${meal.addressOrDropOff || ""}`,
          destinationStr,
          null
        );
      if (!mealCoords) continue;

      rawPins.push({
        kind: "dining",
        lat: mealCoords[0],
        lng: mealCoords[1],
        rawLat: mealCoords[0],
        rawLng: mealCoords[1],
        badge,
        title: meal.restaurantName,
        subtitle: `${locale === "en" ? labelEn : labelZh} · ${meal.cuisineStyle || ""}`,
        detail: meal.addressOrDropOff || "",
        gmapsQuery: encodeURIComponent(
          `${meal.restaurantName} ${meal.addressOrDropOff || destinationStr}`.trim()
        ),
      });
    }

    const spreadPins = spreadOverlappingPins(rawPins);
    const effectiveCenter: [number, number] =
      actCoordsList[0] ||
      normalizedDayCenter ||
      (spreadPins[0] ? [spreadPins[0].lat, spreadPins[0].lng] : [35.6812, 139.7671]);

    return {
      pins: spreadPins,
      activityCoords: actCoordsList,
      center: effectiveCenter,
    };
  }, [day, destinationStr, normalizedDayCenter, locale]);

  // Accurately detect Mainland China (excluding Japan, Korea, Taiwan, HK, Macau)
  const isMainlandChina = isInsideMainlandChina(center[0], center[1]);

  const [mapLayer, setMapLayer] = useState<"amap" | "global">(
    isMainlandChina ? "amap" : "global"
  );

  useEffect(() => {
    setMapLayer(isMainlandChina ? "amap" : "global");
  }, [isMainlandChina, day.dayNumber]);

  // Construct Google Maps full day directions URL
  const googleMapsRouteUrl = (() => {
    if (activityCoords.length === 0) return null;
    if (activityCoords.length === 1) {
      const [lat, lng] = activityCoords[0];
      return `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
    }
    const origin = activityCoords[0];
    const dest = activityCoords[activityCoords.length - 1];
    const waypoints = activityCoords
      .slice(1, -1)
      .map((c) => `${c[0]},${c[1]}`)
      .join("|");

    let url = `https://www.google.com/maps/dir/?api=1&origin=${origin[0]},${origin[1]}&destination=${dest[0]},${dest[1]}&travelmode=driving`;
    if (waypoints) {
      url += `&waypoints=${encodeURIComponent(waypoints)}`;
    }
    return url;
  })();

  useEffect(() => {
    let isMounted = true;

    import("leaflet").then((L) => {
      if (!isMounted || !mapContainerRef.current) return;

      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }

      const zoom = day.mapConfig?.zoom || 13;

      const map = L.map(mapContainerRef.current, {
        center: [center[0], center[1]],
        zoom,
        zoomControl: true,
        attributionControl: false,
      });

      mapInstanceRef.current = map;

      let tileUrl = "";
      let subdomains = ["1", "2", "3", "4"];

      if (mapLayer === "amap") {
        tileUrl =
          "https://wprd01.is.autonavi.com/appmaptile?x={x}&y={y}&z={z}&lang=zh_cn&size=1&scl=1&style=7";
      } else {
        const cartoKey = process.env.NEXT_PUBLIC_CARTO_API_KEY;
        if (cartoKey) {
          tileUrl = `https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png?key=${cartoKey}`;
          subdomains = ["a", "b", "c", "d"];
        } else {
          tileUrl = "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";
          subdomains = ["a", "b", "c"];
        }
      }

      tileLayerRef.current = L.tileLayer(tileUrl, {
        maxZoom: 19,
        subdomains,
      }).addTo(map);

      const allBoundsPoints: [number, number][] = [];
      const activityRoutePoints: [number, number][] = [];

      pins.forEach((pin) => {
        allBoundsPoints.push([pin.lat, pin.lng]);
        if (pin.kind === "activity") {
          activityRoutePoints.push([pin.lat, pin.lng]);
        }

        const isActivity = pin.kind === "activity";
        const bgColor = isActivity ? "#18181B" : "#9E825A";
        const borderColor = isActivity ? "#C5A880" : "#FFFFFF";
        const size = isActivity ? 28 : 26;

        const customIcon = L.divIcon({
          className: "custom-leaflet-marker",
          html: `
            <div style="
              width: ${size}px;
              height: ${size}px;
              background-color: ${bgColor};
              color: #ffffff;
              border-radius: 50%;
              display: flex;
              align-items: center;
              justify-content: center;
              font-weight: 700;
              font-size: ${isActivity ? 12 : 11}px;
              border: 2px solid ${borderColor};
              box-shadow: 0 2px 8px rgba(0,0,0,0.35);
            ">${escapeHtml(pin.badge)}</div>
          `,
          iconSize: [size, size],
          iconAnchor: [size / 2, size / 2],
          popupAnchor: [0, -size / 2],
        });

        const gmapsLink = `https://www.google.com/maps/search/?api=1&query=${pin.gmapsQuery}`;
        const marker = L.marker([pin.lat, pin.lng], {
          icon: customIcon,
          zIndexOffset: isActivity ? 200 : 100,
        }).addTo(map);

        marker.bindPopup(`
          <div style="font-family: inherit; font-size: 13px; padding: 2px; min-width: 175px;">
            <strong style="color: #18181B; font-size: 14px;">${escapeHtml(pin.title)}</strong>
            ${
              pin.subtitle
                ? `<div style="color: #71717A; font-size: 11px; margin-top: 3px;">${escapeHtml(pin.subtitle)}</div>`
                : ""
            }
            ${
              pin.detail
                ? `<div style="color: #18181B; font-size: 11px; margin-top: 3px; font-weight: 500;">📍 ${escapeHtml(pin.detail)}</div>`
                : ""
            }
            <div style="margin-top: 8px; padding-top: 6px; border-top: 1px solid #E4E4E7;">
              <a href="${gmapsLink}" target="_blank" rel="noopener noreferrer" style="color: #2563EB; font-size: 11px; font-weight: 600; text-decoration: none; display: inline-flex; align-items: center; gap: 4px;">
                ${locale === "zh" ? "在 Google 地图中导航 ↗" : "Open in Google Maps ↗"}
              </a>
            </div>
          </div>
        `);
      });

      if (activityRoutePoints.length > 1) {
        L.polyline(activityRoutePoints, {
          color: "#18181B",
          weight: 3.5,
          opacity: 0.85,
          dashArray: "5, 7",
        }).addTo(map);
      }

      if (allBoundsPoints.length > 1) {
        map.fitBounds(L.latLngBounds(allBoundsPoints), {
          padding: [36, 36],
          maxZoom: 15,
        });
      } else if (allBoundsPoints.length === 1) {
        map.setView(allBoundsPoints[0], 14);
      }

      setTimeout(() => {
        if (mapInstanceRef.current) {
          mapInstanceRef.current.invalidateSize();
        }
      }, 250);
    });

    return () => {
      isMounted = false;
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [pins, center, day.mapConfig?.zoom, mapLayer, locale]);

  return (
    <div className="relative w-full h-64 sm:h-80 rounded-2xl overflow-hidden border border-stone-200 shadow-inner bg-stone-100 z-10 my-4">
      <div ref={mapContainerRef} className="w-full h-full" />

      {googleMapsRouteUrl && (
        <div className="absolute top-3 left-3 z-[400] flex items-center gap-2">
          <a
            href={googleMapsRouteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 rounded-full bg-white/95 hover:bg-white text-zinc-900 text-xs font-semibold shadow-md border border-stone-200/90 flex items-center gap-1.5 transition-transform active:scale-95 select-none"
            title="Open directions in Google Maps"
          >
            <Navigation className="w-3.5 h-3.5 text-blue-600 fill-blue-600" />
            <span>{t("navFullDayGoogle")}</span>
            <ExternalLink className="w-3 h-3 text-zinc-400" />
          </a>
        </div>
      )}

      <div className="absolute top-3 right-3 z-[400] flex items-center gap-1.5 bg-white/95 backdrop-blur-sm p-1 rounded-full text-[11px] font-medium text-zinc-700 shadow-md border border-stone-200/90">
        <button
          type="button"
          onClick={() => setMapLayer("amap")}
          className={`px-2.5 py-0.5 rounded-full transition-all ${
            mapLayer === "amap"
              ? "bg-zinc-900 text-white font-semibold shadow-2xs"
              : "text-zinc-600 hover:text-zinc-900 hover:bg-stone-100"
          }`}
          title="Switch to AutoNavi AMap tiles (China optimal)"
        >
          {locale === "en" ? "AMap" : "高德 AMap"}
        </button>
        <button
          type="button"
          onClick={() => setMapLayer("global")}
          className={`px-2.5 py-0.5 rounded-full transition-all ${
            mapLayer === "global"
              ? "bg-zinc-900 text-white font-semibold shadow-2xs"
              : "text-zinc-600 hover:text-zinc-900 hover:bg-stone-100"
          }`}
          title="Switch to Global OpenStreetMap tiles (Worldwide optimal)"
        >
          {locale === "en" ? "Global" : "全球 Global"}
        </button>
      </div>

      <div className="absolute bottom-2 right-2 z-[400] bg-white/80 backdrop-blur-xs px-2 py-0.5 rounded text-[10px] text-zinc-500 border border-stone-200 pointer-events-none">
        {mapLayer === "amap"
          ? locale === "en"
            ? "AMap Vector (China)"
            : "高德矢量底图 (中国)"
          : locale === "en"
          ? "OpenStreetMap (Global)"
          : "OpenStreetMap 全球底图"}
      </div>
    </div>
  );
};
