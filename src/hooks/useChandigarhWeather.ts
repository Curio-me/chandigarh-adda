import { useState, useEffect } from 'react';

export interface TelemetryData {
  temp: number;
  aqi: number;
  aqiLabel: 'GOOD' | 'SATISFACTORY' | 'MODERATE' | 'POOR' | 'SEVERE';
  aqiColor: string;
  pm25: number;
  pm10: number;
  no2: number;
  ozone: number;
  co: number;
  humidity: number;
  windSpeed: number;
  rain: number;
  updatedAt: string;
  isLive: boolean;
}

const CACHE_KEY = 'chd_telemetry_cache_v2';
const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes

function getAQILabel(aqi: number): TelemetryData['aqiLabel'] {
  if (aqi <= 50) return 'GOOD';
  if (aqi <= 100) return 'SATISFACTORY';
  if (aqi <= 150) return 'MODERATE';
  if (aqi <= 200) return 'POOR';
  return 'SEVERE';
}

function getAQIColor(label: TelemetryData['aqiLabel']): string {
  switch (label) {
    case 'GOOD':
      return 'text-emerald-300 bg-emerald-500/20 border-emerald-500/40';
    case 'SATISFACTORY':
      return 'text-lime-300 bg-lime-500/20 border-lime-500/40';
    case 'MODERATE':
      return 'text-amber-300 bg-amber-500/20 border-amber-500/40';
    case 'POOR':
      return 'text-orange-400 bg-orange-500/20 border-orange-500/40';
    case 'SEVERE':
      return 'text-red-400 bg-red-500/20 border-red-500/40';
    default:
      return 'text-amber-300 bg-amber-500/20 border-amber-500/40';
  }
}

export function useChandigarhWeather(): TelemetryData {
  const [data, setData] = useState<TelemetryData>(() => {
    try {
      const cached = sessionStorage.getItem(CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Date.now() - parsed.timestamp < CACHE_TTL_MS) {
          const label = getAQILabel(parsed.aqi);
          return {
            temp: parsed.temp,
            aqi: parsed.aqi,
            aqiLabel: label,
            aqiColor: getAQIColor(label),
            pm25: parsed.pm25 ?? 45,
            pm10: parsed.pm10 ?? 60,
            no2: parsed.no2 ?? 22,
            ozone: parsed.ozone ?? 80,
            co: parsed.co ?? 650,
            humidity: parsed.humidity ?? 60,
            windSpeed: parsed.windSpeed ?? 5,
            rain: parsed.rain ?? 0,
            updatedAt: parsed.updatedAt ?? 'Just now',
            isLive: true,
          };
        }
      }
    } catch {
      // ignore
    }

    return {
      temp: 20,
      aqi: 120,
      aqiLabel: 'MODERATE',
      aqiColor: 'text-amber-300 bg-amber-500/20 border-amber-500/40',
      pm25: 45,
      pm10: 60,
      no2: 22,
      ozone: 80,
      co: 650,
      humidity: 60,
      windSpeed: 5,
      rain: 0,
      updatedAt: 'Syncing...',
      isLive: false,
    };
  });

  useEffect(() => {
    let isMounted = true;

    async function fetchLiveTelemetry() {
      try {
        const [weatherRes, aqiRes] = await Promise.all([
          fetch(
            'https://api.open-meteo.com/v1/forecast?latitude=30.7333&longitude=76.7794&current=temperature_2m,relative_humidity_2m,wind_speed_10m,rain'
          ),
          fetch(
            'https://air-quality-api.open-meteo.com/v1/air-quality?latitude=30.7333&longitude=76.7794&current=us_aqi,pm2_5,pm10,nitrogen_dioxide,ozone,carbon_monoxide'
          ),
        ]);

        if (!weatherRes.ok || !aqiRes.ok) return;

        const weatherJson = await weatherRes.json();
        const aqiJson = await aqiRes.json();

        const liveTemp = Math.round(weatherJson?.current?.temperature_2m ?? 20);
        const liveHumidity = Math.round(weatherJson?.current?.relative_humidity_2m ?? 60);
        const liveWind = Number((weatherJson?.current?.wind_speed_10m ?? 5).toFixed(1));
        const liveRain = Number((weatherJson?.current?.rain ?? 0).toFixed(2));

        const liveAqi = Math.round(aqiJson?.current?.us_aqi ?? 120);
        const livePm25 = Number((aqiJson?.current?.pm2_5 ?? 45).toFixed(1));
        const livePm10 = Number((aqiJson?.current?.pm10 ?? 60).toFixed(1));
        const liveNo2 = Number((aqiJson?.current?.nitrogen_dioxide ?? 22).toFixed(1));
        const liveOzone = Number((aqiJson?.current?.ozone ?? 80).toFixed(1));
        const liveCo = Math.round(aqiJson?.current?.carbon_monoxide ?? 650);

        const label = getAQILabel(liveAqi);
        const color = getAQIColor(label);
        const updatedAt = new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        });

        if (isMounted) {
          setData({
            temp: liveTemp,
            aqi: liveAqi,
            aqiLabel: label,
            aqiColor: color,
            pm25: livePm25,
            pm10: livePm10,
            no2: liveNo2,
            ozone: liveOzone,
            co: liveCo,
            humidity: liveHumidity,
            windSpeed: liveWind,
            rain: liveRain,
            updatedAt,
            isLive: true,
          });

          try {
            sessionStorage.setItem(
              CACHE_KEY,
              JSON.stringify({
                temp: liveTemp,
                aqi: liveAqi,
                pm25: livePm25,
                pm10: livePm10,
                no2: liveNo2,
                ozone: liveOzone,
                co: liveCo,
                humidity: liveHumidity,
                windSpeed: liveWind,
                rain: liveRain,
                updatedAt,
                timestamp: Date.now(),
              })
            );
          } catch {
            // ignore
          }
        }
      } catch (err) {
        console.warn('Live telemetry fetch fallback:', err);
      }
    }

    fetchLiveTelemetry();
    const interval = setInterval(fetchLiveTelemetry, CACHE_TTL_MS);
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  return data;
}
