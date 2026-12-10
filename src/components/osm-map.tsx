import { ExternalLink, MapPin, Navigation } from "lucide-react";
import { useState } from "react";
import { coordsForCity, formatPropertyPrice, type Property } from "@/lib/market/catalog";
import { cn } from "@/lib/utils";

function osmEmbedUrl(lat: number, lng: number, zoomSpan = 0.028) {
  const minLon = (lng - zoomSpan).toFixed(5);
  const minLat = (lat - zoomSpan).toFixed(5);
  const maxLon = (lng + zoomSpan).toFixed(5);
  const maxLat = (lat + zoomSpan).toFixed(5);
  return `https://www.openstreetmap.org/export/embed.html?bbox=${minLon}%2C${minLat}%2C${maxLon}%2C${maxLat}&layer=mapnik&marker=${lat.toFixed(5)}%2C${lng.toFixed(5)}`;
}

export function OsmDiscoveryMap({
  properties,
  selected,
  fallbackCity,
  onSelect,
}: {
  properties: Property[];
  selected: Property | undefined;
  fallbackCity: string;
  onSelect: (id: string) => void;
}) {
  const center = selected
    ? { lat: selected.lat, lng: selected.lng }
    : coordsForCity(fallbackCity === "All India" ? "Mumbai" : fallbackCity);

  return (
    <div className="space-y-3">
      <div className="overflow-hidden rounded-card border border-line bg-surface">
        <div className="flex items-center justify-between border-b border-line bg-surface px-4 py-2.5 text-xs">
          <span className="flex items-center gap-1.5 font-semibold text-navy">
            <Navigation className="size-3.5" /> OpenStreetMap Discovery
          </span>
          <span className="font-mono text-[11px] text-muted tabular-nums">
            {center.lat.toFixed(4)}°N, {center.lng.toFixed(4)}°E
          </span>
        </div>

        <div className="relative aspect-4/3 w-full bg-[#e8eef4]">
          <iframe
            title={selected ? `OpenStreetMap view of ${selected.title}` : "OpenStreetMap India"}
            src={osmEmbedUrl(center.lat, center.lng)}
            className="h-full w-full border-0"
            loading="lazy"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line bg-paper px-3.5 py-2 text-[11px] text-muted">
          <span>© OpenStreetMap contributors</span>
          <a
            href={`https://www.openstreetmap.org/?mlat=${center.lat.toFixed(5)}&mlon=${center.lng.toFixed(5)}#map=15/${center.lat.toFixed(5)}/${center.lng.toFixed(5)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-navy hover:underline"
          >
            Open full map <ExternalLink className="size-3" />
          </a>
        </div>
      </div>

      {properties.length > 0 ? (
        <div className="rounded-card border border-line bg-surface p-3">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-muted">
            Geo-pinned properties ({properties.length})
          </p>
          <div className="max-h-44 space-y-1.5 overflow-y-auto pr-1">
            {properties.map((p) => {
              const active = selected?.id === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => onSelect(p.id)}
                  className={cn(
                    "flex w-full items-center justify-between gap-2 rounded-control border px-2.5 py-2 text-left text-xs transition-colors",
                    active
                      ? "border-navy bg-brand-soft text-navy"
                      : "border-line bg-paper text-ink hover:border-navy/40",
                  )}
                >
                  <span className="flex min-w-0 items-center gap-1.5">
                    <MapPin className="size-3.5 shrink-0" />
                    <span className="truncate font-semibold">
                      {p.locality}, {p.city}
                    </span>
                  </span>
                  <span className="shrink-0 font-mono text-[11px] font-bold tabular-nums">
                    {formatPropertyPrice(p)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
}

export function OsmLocationPicker({
  city,
  locality,
  lat,
  lng,
  onChange,
}: {
  city: string;
  locality: string;
  lat: number;
  lng: number;
  onChange: (coords: { lat: number; lng: number }) => void;
}) {
  const [lookingUp, setLookingUp] = useState(false);
  const [status, setStatus] = useState("");

  const lookupAddress = async () => {
    const query = [locality.trim(), city.trim(), "India"].filter(Boolean).join(", ");
    if (!query) return;
    setLookingUp(true);
    setStatus("");
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(query)}`,
        { headers: { Accept: "application/json" } },
      );
      if (res.ok) {
        const data = (await res.json()) as Array<{ lat: string; lon: string; display_name?: string }>;
        if (data[0]) {
          const nextLat = Number(Number(data[0].lat).toFixed(5));
          const nextLng = Number(Number(data[0].lon).toFixed(5));
          if (Number.isFinite(nextLat) && Number.isFinite(nextLng)) {
            onChange({ lat: nextLat, lng: nextLng });
            setStatus(`Matched via OpenStreetMap (${nextLat}, ${nextLng})`);
            return;
          }
        }
      }
      const fallback = coordsForCity(city);
      onChange(fallback);
      setStatus(`Centered on ${city} coordinates — fine-tune below if needed.`);
    } catch {
      const fallback = coordsForCity(city);
      onChange(fallback);
      setStatus(`Centered on ${city} coordinates (offline fallback).`);
    } finally {
      setLookingUp(false);
    }
  };

  return (
    <div className="space-y-2 rounded-control border border-line bg-paper p-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-ink">Geographic Coordinates (OpenStreetMap)</span>
        <button
          type="button"
          onClick={() => void lookupAddress()}
          disabled={lookingUp}
          className="rounded-control border border-navy/30 bg-surface px-2.5 py-1 text-xs font-semibold text-navy hover:bg-brand-soft"
        >
          {lookingUp ? "Locating…" : "Locate from locality"}
        </button>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <label className="text-[11px] font-medium text-muted">
          Latitude
          <input
            type="number"
            step="0.0001"
            min={-90}
            max={90}
            value={lat}
            onChange={(e) => {
              const v = Number(e.target.value);
              if (Number.isFinite(v)) onChange({ lat: v, lng });
            }}
            className="mt-1 h-9 w-full rounded-control border border-line bg-surface px-2.5 font-mono text-xs text-ink"
          />
        </label>
        <label className="text-[11px] font-medium text-muted">
          Longitude
          <input
            type="number"
            step="0.0001"
            min={-180}
            max={180}
            value={lng}
            onChange={(e) => {
              const v = Number(e.target.value);
              if (Number.isFinite(v)) onChange({ lat, lng: v });
            }}
            className="mt-1 h-9 w-full rounded-control border border-line bg-surface px-2.5 font-mono text-xs text-ink"
          />
        </label>
      </div>
      {status ? <p className="text-[11px] text-navy">{status}</p> : null}
    </div>
  );
}
