import React, { useEffect, useRef, useState } from 'react';
import * as maplibregl from 'maplibre-gl';
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url';
import 'maplibre-gl/dist/maplibre-gl.css';
import { Clock, ExternalLink, MapPin, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

maplibregl.setWorkerUrl(workerUrl);

// Av. Federico Lacroze 810, Grand Bourg, Salta ([lng, lat] for MapLibre)
const STORE_COORDS: [number, number] = [-65.4484151, -24.7808572];
const OPENFREEMAP_STYLE = 'https://tiles.openfreemap.org/styles/positron';

function safePaint(
  map: maplibregl.Map,
  layerId: string,
  prop: Parameters<maplibregl.Map['setPaintProperty']>[1],
  value: Parameters<maplibregl.Map['setPaintProperty']>[2]
) {
  if (!map.getLayer(layerId)) return;
  try {
    map.setPaintProperty(layerId, prop, value);
  } catch {
    // Ignore incompatible paint properties on style updates
  }
}

function applyTopaBrandStyle(map: maplibregl.Map) {
  // Base land & blocks (warm semolina cream)
  safePaint(map, 'background', 'background-color', '#F6EFE2');
  safePaint(map, 'landuse_residential', 'fill-color', '#EFE4D0');
  safePaint(map, 'landuse_residential', 'fill-opacity', 0.72);
  safePaint(map, 'aeroway-area', 'fill-color', '#EDE2CD');

  // Parks & greenery (Topa sage green)
  safePaint(map, 'park', 'fill-color', '#C5D4BE');
  safePaint(map, 'park', 'fill-opacity', 0.9);
  safePaint(map, 'landcover_wood', 'fill-color', '#B4C7AC');
  safePaint(map, 'landcover_wood', 'fill-opacity', 0.75);

  // Water (harmonious muted sage-slate)
  safePaint(map, 'water', 'fill-color', '#9BB5AA');
  safePaint(map, 'waterway', 'line-color', '#8BA79B');

  // Buildings (warm sand with subtle outline)
  safePaint(map, 'building', 'fill-color', '#E8DCC6');
  safePaint(map, 'building', 'fill-outline-color', '#DCD0B8');
  safePaint(map, 'building', 'fill-opacity', 0.92);

  // Minor streets & paths (clean cream)
  safePaint(map, 'highway_minor', 'line-color', '#FFFDF8');
  safePaint(map, 'highway_path', 'line-color', '#D5C6AB');

  // Major avenues & motorways (signature terracotta ragú)
  safePaint(map, 'highway_major_casing', 'line-color', '#F6EFE2');
  safePaint(map, 'highway_major_inner', 'line-color', '#C2492B');
  safePaint(map, 'highway_major_subtle', 'line-color', '#D46E4E');
  safePaint(map, 'highway_motorway_casing', 'line-color', '#F6EFE2');
  safePaint(map, 'highway_motorway_inner', 'line-color', '#A93A1E');
  safePaint(map, 'highway_motorway_subtle', 'line-color', '#C2492B');
  safePaint(map, 'highway_motorway_bridge_casing', 'line-color', '#F6EFE2');
  safePaint(map, 'highway_motorway_bridge_inner', 'line-color', '#A93A1E');
  safePaint(map, 'tunnel_motorway_casing', 'line-color', '#EFE4D0');
  safePaint(map, 'tunnel_motorway_inner', 'line-color', '#D47B61');

  // Subtle railways & boundaries
  safePaint(map, 'railway', 'line-color', '#C6B79E');
  safePaint(map, 'railway_dashline', 'line-color', '#F6EFE2');
  safePaint(map, 'railway_service', 'line-color', '#C6B79E');
  safePaint(map, 'boundary_2', 'line-color', '#B7A78D');
  safePaint(map, 'boundary_3', 'line-color', '#C9B99F');

  // Typography colors matching brand ink & cream halo
  const labelLayers = [
    'highway-name-minor',
    'highway-name-path',
    'label_other',
    'label_village',
    'label_town',
    'label_city',
    'label_city_capital',
    'label_state',
  ];
  labelLayers.forEach((id) => {
    safePaint(map, id, 'text-color', '#243127');
    safePaint(map, id, 'text-halo-color', '#FAF5EB');
    safePaint(map, id, 'text-halo-width', 1.6);
  });

  safePaint(map, 'highway-name-major', 'text-color', '#8F3118');
  safePaint(map, 'highway-name-major', 'text-halo-color', '#FAF5EB');
  safePaint(map, 'highway-name-major', 'text-halo-width', 1.8);

  ['waterway_line_label', 'water_name_point_label', 'water_name_line_label'].forEach((id) => {
    safePaint(map, id, 'text-color', '#3E5A4F');
    safePaint(map, id, 'text-halo-color', '#FAF5EB');
  });
}

export const TopaCustomMap: React.FC = () => {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markerElRef = useRef<HTMLButtonElement | null>(null);
  const [showCard, setShowCard] = useState(false);
  const [pinDropped, setPinDropped] = useState(false);
  const [mapReady, setMapReady] = useState(false);

  // Trigger playful bounce-drop when map scrolls into view
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setPinDropped(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = new maplibregl.Map({
      container: mapContainerRef.current,
      style: OPENFREEMAP_STYLE,
      center: STORE_COORDS,
      zoom: 15.6,
      pitch: 0,
      bearing: 0,
      attributionControl: false,
      cooperativeGestures: false,
    });

    map.addControl(
      new maplibregl.NavigationControl({ showCompass: false }),
      'top-right'
    );
    map.addControl(
      new maplibregl.AttributionControl({
        compact: true,
      }),
      'bottom-right'
    );

    // Custom circular marker with inner wrapper so drop animation never overrides MapLibre transform
    const markerBtn = document.createElement('button');
    markerBtn.type = 'button';
    markerBtn.className = 'topa-map-marker';
    markerBtn.setAttribute('aria-label', 'Topa Caserita — Av. Federico Lacroze 810');
    markerBtn.innerHTML = `
      <span class="topa-map-marker-inner">
        <span class="topa-map-marker-pulse" aria-hidden="true"></span>
        <span class="topa-map-marker-circle">
          <img src="/images/sorrentinos-rellenos.jpg" alt="Topa Caserita" />
        </span>
        <span class="topa-map-marker-tip" aria-hidden="true"></span>
      </span>
    `;

    markerBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setShowCard((prev) => !prev);
      map.easeTo({ center: STORE_COORDS, duration: 450 });
    });
    markerBtn.addEventListener('mouseenter', () => {
      setShowCard(true);
    });

    markerElRef.current = markerBtn;

    new maplibregl.Marker({ element: markerBtn, anchor: 'bottom' })
      .setLngLat(STORE_COORDS)
      .addTo(map);

    map.on('load', () => {
      applyTopaBrandStyle(map);
      setMapReady(true);
    });

    map.on('click', () => {
      setShowCard(false);
    });

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      markerElRef.current = null;
    };
  }, []);

  // Apply bounce drop animation class once in view and map is loaded
  useEffect(() => {
    const el = markerElRef.current;
    if (!el) return;
    if (pinDropped && mapReady) {
      el.classList.add('is-dropped');
    }
  }, [pinDropped, mapReady]);

  return (
    <div
      ref={wrapperRef}
      className="topa-map-shell relative w-full h-full min-h-[380px] sm:min-h-[430px] rounded-2xl overflow-hidden border-2 border-[#E2D6C0] shadow-md bg-[#F6EFE2]"
    >
      {/* Interactive MapLibre Canvas */}
      <div
        ref={mapContainerRef}
        className="absolute inset-0 w-full h-full"
        aria-label="Mapa interactivo de Topa Caserita en Av. Federico Lacroze 810, Grand Bourg, Salta"
      />

      {/* Minimal Top-Left Brand Badge + Palette Legend (clear of attribution) */}
      <div className="pointer-events-none absolute top-3.5 left-3.5 z-10 flex flex-col items-start gap-2">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FAF5EB]/95 backdrop-blur-sm border border-[#DFD2BA] shadow-sm">
          <MapPin className="w-3.5 h-3.5 text-[#C2492B]" />
          <span className="font-serif-display font-bold text-xs text-[#18231C]">
            Grand Bourg · Salta
          </span>
        </div>

        <div className="hidden sm:inline-flex items-center gap-2.5 px-2.5 py-1 rounded-full bg-[#FAF5EB]/90 backdrop-blur-sm border border-[#DFD2BA] text-[10px] font-mono font-semibold text-[#3C483E]">
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#C2492B]" />
            Avenidas
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#C5D4BE] border border-[#9EB296]" />
            Parques
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#F6EFE2] border border-[#CFC0A5]" />
            Fondo
          </span>
        </div>
      </div>

      {/* Editorial Info Card (opens on hover or click of the marker) */}
      {showCard && (
        <div
          className="animate-soft-fade absolute left-3.5 right-3.5 sm:right-auto sm:w-[290px] bottom-10 z-20 rounded-2xl bg-[#18231C] text-white border border-[#F4CA55]/45 shadow-2xl overflow-hidden"
          role="dialog"
          aria-label="Datos de Topa Caserita"
        >
          <div className="p-4 space-y-2.5">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <img
                  src="/images/sorrentinos-rellenos.jpg"
                  alt="Topa Caserita"
                  className="w-10 h-10 rounded-full object-cover border-2 border-[#F4CA55] shrink-0"
                />
                <div className="min-w-0">
                  <p className="font-serif-display italic font-bold text-base leading-tight text-white truncate">
                    Topa Caserita
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#F4CA55] font-bold">
                    Lacroze 810
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowCard(false)}
                className="p-1 rounded-lg text-[#C6D1C4] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Cerrar tarjeta del mapa"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="text-xs text-[#D6E0D4] space-y-1">
              <p className="font-semibold text-white">{BUSINESS_INFO.address}</p>
              <p className="text-[11px] text-[#B9C5B7]">{BUSINESS_INFO.addressLandmark}</p>
              <p className="inline-flex items-center gap-1.5 text-[11px] text-[#F4CA55] pt-0.5">
                <Clock className="w-3.5 h-3.5 shrink-0" />
                <span>Mar–Sáb 10–14 / 18–22 · Dom 10–14</span>
              </p>
            </div>

            <a
              href={BUSINESS_INFO.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#C2492B] hover:bg-[#D65434] text-white text-xs font-bold transition-colors"
            >
              <span>Cómo llegar</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}
    </div>
  );
};
