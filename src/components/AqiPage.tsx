import React from 'react';
import {
  ArrowLeft,
  Wind,
  Droplets,
  CloudRain,
  Thermometer,
  ShieldAlert,
  ExternalLink,
  ShoppingBag,
  Activity,
  Database,
} from 'lucide-react';
import { TelemetryData } from '../hooks/useChandigarhWeather';
import { AMAZON_ASSOCIATE_TAG } from '../data/chandigarhBooks';

interface AqiPageProps {
  telemetry: TelemetryData;
  onBackHome: () => void;
}

const CLEAN_AIR_GEAR = [
  {
    id: 'air-purifier',
    title: 'HEPA Air Purifiers for Home & Bedroom',
    subtitle: 'True H13 HEPA filters for Chandigarh winter smog',
    query: 'HEPA air purifier India Philips Coway',
  },
  {
    id: 'n95-masks',
    title: 'N95 Anti-Pollution Face Masks',
    subtitle: 'For morning Sukhna Lake walks & two-wheeler commutes',
    query: 'N95 pollution mask 3M India',
  },
  {
    id: 'car-purifier',
    title: 'Car Cabin HEPA Air Purifier',
    subtitle: 'Keep your Gedi Route & highway drives fresh inside',
    query: 'car air purifier HEPA India',
  },
];

function getHealthAdvice(aqi: number): string {
  if (aqi <= 50) {
    return 'Clean Shivalik air! Ideal for Sukhna Lake walks, cycling, and outdoor cafes.';
  }
  if (aqi <= 100) {
    return 'Air quality is satisfactory. Great evening for Gedi Route and Sector 17 Plaza.';
  }
  if (aqi <= 150) {
    return 'Moderate air quality. Sensitive groups should avoid prolonged heavy outdoor exertion.';
  }
  if (aqi <= 200) {
    return 'Poor air quality. Consider an N95 mask for long outdoor walks and run an indoor air purifier.';
  }
  return 'Severe air quality. Limit outdoor exposure, keep car/home windows closed, and use HEPA filtration.';
}

function buildAmazonSearchLink(query: string): string {
  const params = new URLSearchParams({
    k: query,
    tag: AMAZON_ASSOCIATE_TAG,
  });
  return `https://www.amazon.in/s?${params.toString()}`;
}

export const AqiPage: React.FC<AqiPageProps> = ({ telemetry, onBackHome }) => {
  const pollutants = [
    { label: 'PM2.5', value: `${telemetry.pm25} µg/m³`, desc: 'Fine particles' },
    { label: 'PM10', value: `${telemetry.pm10} µg/m³`, desc: 'Coarse dust' },
    { label: 'NO₂', value: `${telemetry.no2} µg/m³`, desc: 'Traffic emissions' },
    { label: 'Ozone (O₃)', value: `${telemetry.ozone} µg/m³`, desc: 'Ground-level ozone' },
    { label: 'CO', value: `${telemetry.co} µg/m³`, desc: 'Carbon monoxide' },
  ];

  return (
    <section className="relative z-20 flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 py-4 sm:py-6 flex flex-col">
      {/* Top Action Bar */}
      <div className="flex items-center justify-between gap-3 mb-5">
        <button
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 bg-black/60 hover:bg-black/80 backdrop-blur-md border border-white/15 text-stone-200 hover:text-amber-300 text-xs font-bold px-3.5 py-2 rounded-full transition-all shadow-md"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Cassette</span>
        </button>

        <div className="inline-flex items-center gap-1.5 bg-black/60 border border-white/10 px-3 py-1.5 rounded-full text-[11px] font-mono text-stone-300">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>{telemetry.isLive ? `LIVE • ${telemetry.updatedAt}` : 'SYNCING'}</span>
        </div>
      </div>

      {/* Heading */}
      <div className="text-center max-w-2xl mx-auto mb-6">
        <div className="inline-flex items-center gap-1.5 bg-black/50 border border-amber-400/30 px-3 py-1 rounded-full text-[11px] font-mono text-amber-300 uppercase tracking-widest mb-2">
          <Activity className="w-3.5 h-3.5 text-emerald-400" />
          <span>Chandigarh • Mohali • Panchkula</span>
        </div>

        <h1 className="font-yatra text-3xl sm:text-5xl text-[#fff3dc] drop-shadow-[3px_3px_0_#d62828] leading-tight">
          Chandigarh AQI Today • Live Air Quality
        </h1>
        <p className="font-mukta text-xs sm:text-base text-stone-200/90 mt-2 drop-shadow">
          Real-time Air Quality Index (US AQI), PM2.5, weather, and rainfall conditions across the Tricity.
        </p>
      </div>

      {/* Main Live AQI + Weather Hero Card */}
      <div className="bg-black/65 backdrop-blur-xl border border-white/15 rounded-2xl p-5 sm:p-6 shadow-2xl mb-5">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Left: Big AQI Number */}
          <div className="flex items-center gap-4 text-left">
            <div className="bg-stone-950/80 border border-white/10 rounded-2xl px-5 py-3 text-center min-w-[115px]">
              <div className="text-[10px] font-mono uppercase tracking-widest text-stone-400">
                US AQI
              </div>
              <div className="text-4xl sm:text-5xl font-black font-mono text-white mt-0.5">
                {telemetry.aqi}
              </div>
              <span
                className={`inline-block mt-1.5 text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${telemetry.aqiColor}`}
              >
                {telemetry.aqiLabel}
              </span>
            </div>

            <div className="space-y-1.5 max-w-sm">
              <div className="flex items-center gap-1.5 text-xs font-bold text-amber-300">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <span>Tricity Health Advisory</span>
              </div>
              <p className="text-xs sm:text-sm text-stone-200 leading-relaxed">
                {getHealthAdvice(telemetry.aqi)}
              </p>
            </div>
          </div>

          {/* Right: Live Weather Grid */}
          <div className="grid grid-cols-2 gap-2.5 w-full sm:w-auto shrink-0">
            <div className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 flex items-center gap-2">
              <Thermometer className="w-4 h-4 text-amber-400 shrink-0" />
              <div className="text-left">
                <div className="text-[10px] text-stone-400 font-mono">TEMP</div>
                <div className="text-xs sm:text-sm font-bold text-white">{telemetry.temp}°C</div>
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 flex items-center gap-2">
              <Droplets className="w-4 h-4 text-sky-400 shrink-0" />
              <div className="text-left">
                <div className="text-[10px] text-stone-400 font-mono">HUMIDITY</div>
                <div className="text-xs sm:text-sm font-bold text-white">{telemetry.humidity}%</div>
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 flex items-center gap-2">
              <Wind className="w-4 h-4 text-emerald-400 shrink-0" />
              <div className="text-left">
                <div className="text-[10px] text-stone-400 font-mono">WIND</div>
                <div className="text-xs sm:text-sm font-bold text-white">{telemetry.windSpeed} km/h</div>
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 flex items-center gap-2">
              <CloudRain className="w-4 h-4 text-indigo-300 shrink-0" />
              <div className="text-left">
                <div className="text-[10px] text-stone-400 font-mono">RAIN</div>
                <div className="text-xs sm:text-sm font-bold text-white">{telemetry.rain} mm</div>
              </div>
            </div>
          </div>
        </div>

        {/* Pollutant Breakdown */}
        <div className="mt-5 pt-4 border-t border-white/10 grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {pollutants.map((p) => (
            <div
              key={p.label}
              className="bg-stone-950/60 border border-white/10 rounded-xl p-2.5 text-center"
            >
              <div className="text-[10px] font-mono text-amber-300 font-bold">{p.label}</div>
              <div className="text-xs sm:text-sm font-bold text-white mt-0.5">{p.value}</div>
              <div className="text-[10px] text-stone-400 mt-0.5">{p.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Clean Air Essentials (Amazon Associates) */}
      <div className="bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl p-4 sm:p-5 mb-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-bold text-sm sm:text-base text-amber-300">
            Clean Air Essentials for Chandigarh Winters
          </h2>
          <span className="text-[10px] font-mono text-stone-400 uppercase">Amazon.in Picks</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {CLEAN_AIR_GEAR.map((item) => (
            <div
              key={item.id}
              className="bg-white/5 border border-white/10 rounded-xl p-3.5 flex flex-col justify-between text-left"
            >
              <div>
                <h3 className="font-bold text-xs sm:text-sm text-white">{item.title}</h3>
                <p className="text-[11px] text-stone-300/85 mt-1 leading-relaxed">
                  {item.subtitle}
                </p>
              </div>
              <a
                href={buildAmazonSearchLink(item.query)}
                target="_blank"
                rel="nofollow sponsored noopener noreferrer"
                className="mt-3 inline-flex items-center justify-center gap-1.5 bg-gradient-to-r from-[#ff9900] to-amber-400 hover:from-[#ffad33] hover:to-amber-300 text-stone-950 font-black text-xs px-3 py-1.5 rounded-lg shadow transition-all"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>View on Amazon.in</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Data Source & SEO Info */}
      <div className="bg-black/55 backdrop-blur-md border border-white/10 rounded-2xl p-4 text-left space-y-2">
        <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-300">
          <Database className="w-3.5 h-3.5" />
          <span>Where This Live Data Comes From</span>
        </div>
        <p className="text-xs text-stone-300/90 leading-relaxed">
          Chandigarh Adda pulls live atmospheric and air quality telemetry for <strong className="text-white">Chandigarh (30.7333° N, 76.7794° E)</strong> from the <strong className="text-white">Open-Meteo Air Quality &amp; Weather APIs</strong>, powered by the <strong className="text-white">Copernicus Atmosphere Monitoring Service (CAMS)</strong> and regional meteorological models, refreshing automatically every 10 minutes.
        </p>
      </div>

      <div className="mt-4 bg-black/50 backdrop-blur-md border border-white/10 rounded-xl px-4 py-2.5 text-center text-[11px] text-stone-400">
        <span className="font-semibold text-stone-300">Affiliate Disclosure:</span>{' '}
        As an Amazon Associate, Chandigarh Adda earns from qualifying purchases at no extra cost to you.
      </div>
    </section>
  );
};
