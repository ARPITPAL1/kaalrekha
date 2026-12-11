"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { placesOfResearch, ResearchPlace } from "@/data/placesOfResearch";
import {
  MapPin,
  Compass,
  ExternalLink,
  List,
  Map as MapIcon,
  ArrowRight,
  Globe,
  Search,
  Eye,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

type MapViewMode = "earth" | "streetview" | "map" | "table";

export default function PlacesMap() {
  const [selectedPlace, setSelectedPlace] = useState<ResearchPlace>(placesOfResearch[0]);
  const [viewMode, setViewMode] = useState<MapViewMode>("earth");
  const [searchInput, setSearchInput] = useState("");
  const [customSearchQuery, setCustomSearchQuery] = useState<string | null>(null);
  const [activeCoords, setActiveCoords] = useState<{ lat: number; lng: number }>({
    lat: placesOfResearch[0].coordinates.lat,
    lng: placesOfResearch[0].coordinates.lng,
  });
  const [searching, setSearching] = useState(false);
  const { language } = useLanguage();
  const isOdia = language === "or";

  const activeQuery = customSearchQuery || `${selectedPlace.name}, ${selectedPlace.modernCountry}`;

  const handleSelectPresetPlace = (place: ResearchPlace) => {
    setSelectedPlace(place);
    setCustomSearchQuery(null);
    setActiveCoords({ lat: place.coordinates.lat, lng: place.coordinates.lng });
  };

  const handleSearchPlace = async (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchInput.trim();
    if (!q) return;

    const matched = placesOfResearch.find(
      (p) =>
        p.name.toLowerCase().includes(q.toLowerCase()) ||
        p.ancientName.toLowerCase().includes(q.toLowerCase()) ||
        p.modernCountry.toLowerCase().includes(q.toLowerCase())
    );

    if (matched) {
      handleSelectPresetPlace(matched);
      if (viewMode === "table") setViewMode("earth");
      return;
    }

    setCustomSearchQuery(q);
    if (viewMode === "map" || viewMode === "table") {
      setViewMode("earth");
    }

    // Resolve coordinates via OpenStreetMap Nominatim so 360° Street View targets the exact searched spot
    setSearching(true);
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(q)}`
      );
      const results = await res.json();
      if (Array.isArray(results) && results.length > 0) {
        const lat = parseFloat(results[0].lat);
        const lng = parseFloat(results[0].lon);
        if (!Number.isNaN(lat) && !Number.isNaN(lng)) {
          setActiveCoords({ lat, lng });
        }
      }
    } catch {
      // Satellite embed still works by query string even if geocoder fails
    } finally {
      setSearching(false);
    }
  };

  const earthEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(activeQuery)}&t=k&z=16&ie=UTF8&iwloc=&output=embed`;
  const streetViewEmbedUrl = `https://maps.google.com/maps?layer=c&cbll=${activeCoords.lat},${activeCoords.lng}&cbp=12,0,0,0,0&output=svembed`;
  const googleEarthWebUrl = `https://earth.google.com/web/search/${encodeURIComponent(activeQuery)}`;

  return (
    <section className="relative w-full py-24 px-4 sm:px-6 lg:px-12 bg-museum-parchment/40 border-t border-museum-stone overflow-hidden text-museum-charcoal">
      <div className="max-w-[1680px] mx-auto">
        {/* Header with Search & View Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 pb-6 border-b border-museum-stone">
          <div>
            <span className="text-xs font-sans font-semibold uppercase tracking-widest text-[#8A3324] flex items-center gap-2">
              <span className="w-4 h-[2px] bg-[#8A3324]" />
              {isOdia ? "ଗୁଗଲ୍ ଆର୍ଥ୍, ୩୬୦° ଦୃଶ୍ୟ ଓ ମାନଚିତ୍ର" : "GOOGLE EARTH · 360° PANORAMA · WORLD MAP"}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-museum-charcoal mt-2">
              {isOdia ? "ଗବେଷଣା ସ୍ଥଳୀ ଓ ଗୁଗଲ୍ ଆର୍ଥ୍ ୩୬୦°" : "Explore Places on Google Earth & 360°"}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 border border-museum-stone rounded-xl overflow-hidden bg-museum-ivory p-1">
            <button
              onClick={() => setViewMode("earth")}
              className={`px-3 py-1.5 text-xs font-sans uppercase tracking-wider flex items-center gap-1.5 rounded-lg transition-all cursor-pointer ${
                viewMode === "earth"
                  ? "bg-[#8A3324] text-white font-semibold shadow-sm"
                  : "text-museum-charcoalLight hover:text-museum-charcoal"
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              {isOdia ? "ଗୁଗଲ୍ ଆର୍ଥ୍" : "Google Earth"}
            </button>
            <button
              onClick={() => setViewMode("streetview")}
              className={`px-3 py-1.5 text-xs font-sans uppercase tracking-wider flex items-center gap-1.5 rounded-lg transition-all cursor-pointer ${
                viewMode === "streetview"
                  ? "bg-[#8A3324] text-white font-semibold shadow-sm"
                  : "text-museum-charcoalLight hover:text-museum-charcoal"
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              {isOdia ? "୩୬୦° ଦୃଶ୍ୟ" : "360° View"}
            </button>
            <button
              onClick={() => setViewMode("map")}
              className={`px-3 py-1.5 text-xs font-sans uppercase tracking-wider flex items-center gap-1.5 rounded-lg transition-all cursor-pointer ${
                viewMode === "map"
                  ? "bg-[#8A3324] text-white font-semibold shadow-sm"
                  : "text-museum-charcoalLight hover:text-museum-charcoal"
              }`}
            >
              <MapIcon className="w-3.5 h-3.5" />
              {isOdia ? "ମାନଚିତ୍ର" : "World Map"}
            </button>
            <button
              onClick={() => setViewMode("table")}
              className={`px-3 py-1.5 text-xs font-sans uppercase tracking-wider flex items-center gap-1.5 rounded-lg transition-all cursor-pointer ${
                viewMode === "table"
                  ? "bg-[#8A3324] text-white font-semibold shadow-sm"
                  : "text-museum-charcoalLight hover:text-museum-charcoal"
              }`}
            >
              <List className="w-3.5 h-3.5" />
              {isOdia ? "ତାଲିକା" : "Index"}
            </button>
          </div>
        </div>

        {/* Live Place Search Bar */}
        <form onSubmit={handleSearchPlace} className="mb-8 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-museum-charcoalLight" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder={
                isOdia
                  ? "ଯେକୌଣସି ସ୍ଥାନ ଖୋଜନ୍ତୁ (ଉଦାହରଣ: Konark Sun Temple, Taj Mahal, Balasore, Rome)..."
                  : "Search any place on Earth for Satellite & 360° View (e.g. Konark Sun Temple, Taj Mahal, Balasore, Rome)..."
              }
              className="w-full pl-11 pr-4 py-3.5 bg-museum-ivory border border-museum-stone rounded-xl text-sm text-museum-charcoal focus:border-[#8A3324] focus:outline-none shadow-2xs"
            />
          </div>
          <button
            type="submit"
            disabled={searching}
            className="px-6 py-3.5 bg-[#8A3324] hover:bg-museum-mutedRed text-white rounded-xl text-xs font-sans font-bold uppercase tracking-wider transition-all shadow-sm cursor-pointer flex items-center justify-center gap-2 shrink-0"
          >
            <Globe className="w-4 h-4" />
            <span>{searching ? "Locating..." : isOdia ? "ଖୋଜନ୍ତୁ ଓ ଦେଖନ୍ତୁ" : "Search & View 360°"}</span>
          </button>
        </form>

        {/* Interactive Views */}
        {viewMode !== "table" ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Viewport: Google Earth / 360° Street View / Historical Map */}
            <div className="lg:col-span-8 relative bg-museum-ivory border border-museum-stone rounded-2xl overflow-hidden shadow-md flex flex-col justify-between min-h-[480px]">
              {viewMode === "earth" && (
                <div className="relative w-full h-[400px] sm:h-[480px] bg-museum-charcoal">
                  <iframe
                    key={`earth-${activeQuery}`}
                    src={earthEmbedUrl}
                    title={`Google Earth Satellite View - ${activeQuery}`}
                    className="w-full h-full border-0"
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                  <div className="absolute top-3 left-3 bg-museum-ivory/95 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-museum-stone text-[10px] font-mono text-museum-charcoal uppercase tracking-wider font-semibold shadow-xs flex items-center gap-2 pointer-events-none">
                    <Globe className="w-3.5 h-3.5 text-[#8A3324]" />
                    <span>GOOGLE EARTH SATELLITE · {customSearchQuery || selectedPlace.name}</span>
                  </div>
                </div>
              )}

              {viewMode === "streetview" && (
                <div className="relative w-full h-[400px] sm:h-[480px] bg-museum-charcoal">
                  <iframe
                    key={`sv-${activeCoords.lat}-${activeCoords.lng}`}
                    src={streetViewEmbedUrl}
                    title={`360° Street View - ${activeQuery}`}
                    className="w-full h-full border-0"
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                  <div className="absolute top-3 left-3 bg-museum-ivory/95 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-museum-stone text-[10px] font-mono text-museum-charcoal uppercase tracking-wider font-semibold shadow-xs flex items-center gap-2 pointer-events-none">
                    <Eye className="w-3.5 h-3.5 text-[#8A3324]" />
                    <span>360° STREET VIEW · {customSearchQuery || selectedPlace.name}</span>
                  </div>
                </div>
              )}

              {viewMode === "map" && (
                <div className="relative w-full h-[400px] sm:h-[480px]">
                  <Image
                    src="/images/kaalrekha_world_map.jpg"
                    alt="Kaalrekha Antique Historical World Map with trade routes and empires"
                    fill
                    priority
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-black/10 pointer-events-none" />
                  <div className="absolute top-4 left-4 bg-museum-ivory/95 backdrop-blur-sm px-3.5 py-1.5 rounded-lg border border-museum-stone text-[10px] font-mono text-museum-charcoal uppercase tracking-wider font-semibold shadow-xs flex items-center gap-2">
                    <Compass className="w-3.5 h-3.5 text-[#8A3324]" />
                    <span>{isOdia ? "ପ୍ରାଚୀନ ବାଣିଜ୍ୟ ପଥ ଓ ସଭ୍ୟତା ମାନଚିତ୍ର" : "HISTORICAL WORLD CARTOGRAPHY & TRADE ROUTES"}</span>
                  </div>
                </div>
              )}

              {/* Bottom Interactive Quick-Select Strip */}
              <div className="p-4 bg-museum-parchment/90 border-t border-museum-stone flex flex-wrap gap-2 items-center justify-between">
                <span className="text-[11px] font-mono text-museum-charcoalLight">
                  {isOdia ? "ପ୍ରମୁଖ ଗବେଷଣା କ୍ଷେତ୍ର:" : "FEATURED PLACES:"}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {placesOfResearch.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => handleSelectPresetPlace(p)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-sans transition-all cursor-pointer ${
                        !customSearchQuery && selectedPlace.id === p.id
                          ? "bg-[#8A3324] text-white font-semibold"
                          : "bg-museum-ivory text-museum-charcoal hover:bg-museum-stone/50 border border-museum-stone"
                      }`}
                    >
                      {p.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Selected Place Dossier Card */}
            <div className="lg:col-span-4 bg-museum-ivory border border-museum-stone p-8 rounded-2xl flex flex-col justify-between shadow-sm">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-museum-terracotta mb-3">
                  <MapPin className="w-3.5 h-3.5 text-museum-terracotta" />
                  <span>
                    {customSearchQuery
                      ? `${activeCoords.lat.toFixed(4)}°, ${activeCoords.lng.toFixed(4)}°`
                      : selectedPlace.coordinates.formatted}
                  </span>
                </div>

                <h3 className="font-serif text-3xl font-bold text-museum-charcoal mb-1">
                  {customSearchQuery || selectedPlace.name}
                </h3>
                <span className="text-xs font-serif italic text-museum-antiqueGold block mb-4">
                  {customSearchQuery
                    ? isOdia
                      ? "ଗୁଗଲ୍ ଆର୍ଥ୍ ଓ ୩୬୦° ଅନ୍ୱେଷଣ"
                      : "Live Google Earth & 360° Search"
                    : `${selectedPlace.ancientName} · ${selectedPlace.modernCountry}`}
                </span>

                <div className="p-3 bg-museum-parchment border border-museum-stone rounded-xl mb-5 text-[11px] font-mono">
                  <div className="text-museum-charcoalLight uppercase tracking-wider mb-1">
                    {customSearchQuery ? "VIEW MODE:" : "CHRONOLOGICAL WINDOW:"}
                  </div>
                  <div className="text-museum-charcoal font-semibold">
                    {customSearchQuery ? "Satellite Earth & Interactive 360° Panorama" : selectedPlace.period}
                  </div>
                </div>

                <p className="font-sans text-sm text-museum-charcoalLight leading-relaxed mb-6">
                  {customSearchQuery
                    ? `Viewing live satellite imagery and 360° street-level panorama for "${customSearchQuery}". Switch between Google Earth and 360° View above, or open directly in Google Earth 3D.`
                    : selectedPlace.relevance}
                </p>
              </div>

              {/* Action Links */}
              <div className="pt-6 border-t border-museum-stone space-y-3">
                <button
                  type="button"
                  onClick={() => setViewMode(viewMode === "streetview" ? "earth" : "streetview")}
                  className="w-full flex items-center justify-between p-3 bg-[#8A3324] hover:bg-museum-mutedRed text-white rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  <span>
                    {viewMode === "streetview"
                      ? isOdia
                        ? "ଗୁଗଲ୍ ଆର୍ଥ୍ ଉପଗ୍ରହ ଦୃଶ୍ୟ ଦେଖନ୍ତୁ"
                        : "Switch to Google Earth Satellite"
                      : isOdia
                      ? "୩୬୦° ଷ୍ଟ୍ରିଟ୍ ଭ୍ୟୁ ଦେଖନ୍ତୁ"
                      : "Switch to 360° Street View"}
                  </span>
                  <Eye className="w-3.5 h-3.5 flex-shrink-0" />
                </button>

                <a
                  href={googleEarthWebUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-3 bg-museum-parchment hover:bg-museum-stone/40 border border-museum-stone rounded-xl text-xs text-museum-charcoal hover:text-[#8A3324] transition-colors"
                >
                  <span className="truncate pr-2 font-medium">Open in Google Earth 3D</span>
                  <ExternalLink className="w-3.5 h-3.5 flex-shrink-0" />
                </a>

                <Link
                  href="/india"
                  className="flex items-center justify-between p-3 bg-museum-parchment hover:bg-museum-stone/40 border border-museum-stone rounded-xl text-xs text-museum-charcoal hover:text-[#8A3324] transition-colors"
                >
                  <span className="truncate pr-2 font-medium">India &amp; Odisha 360° Archive</span>
                  <ArrowRight className="w-3.5 h-3.5 flex-shrink-0" />
                </Link>
              </div>
            </div>
          </div>
        ) : (
          /* Accessible Table/List View */
          <div className="bg-museum-ivory border border-museum-stone rounded-2xl overflow-hidden shadow-sm">
            <div className="p-4 bg-museum-parchment border-b border-museum-stone text-xs text-museum-charcoalLight font-mono">
              COMPREHENSIVE GEOSPATIAL EXCAVATION &amp; SURVEY SITES
            </div>
            <div className="divide-y divide-museum-stone/70">
              {placesOfResearch.map((place) => (
                <div
                  key={place.id}
                  className="p-6 hover:bg-museum-parchment/50 transition-colors grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
                >
                  <div className="md:col-span-4">
                    <h4 className="font-serif text-xl font-bold text-museum-charcoal">{place.name}</h4>
                    <span className="text-xs text-museum-antiqueGold font-serif italic">
                      {place.ancientName} ({place.modernCountry})
                    </span>
                  </div>

                  <div className="md:col-span-2 font-mono text-xs text-museum-charcoalLight">
                    {place.coordinates.formatted}
                  </div>

                  <div className="md:col-span-4 text-xs text-museum-charcoalLight leading-relaxed font-sans">
                    {place.relevance}
                  </div>

                  <div className="md:col-span-2 flex justify-end gap-2">
                    <button
                      onClick={() => {
                        handleSelectPresetPlace(place);
                        setViewMode("streetview");
                      }}
                      className="px-3 py-1.5 text-[11px] font-sans uppercase tracking-wider text-[#8A3324] border border-[#8A3324]/30 hover:bg-[#8A3324] hover:text-white rounded-lg font-semibold transition-colors cursor-pointer"
                    >
                      360° VIEW
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
