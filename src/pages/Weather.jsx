import { useEffect, useState } from "react";
import { SkeletonCard, SkeletonNotice } from "../components/Skeletons.jsx";

const WEATHER_API_URL =
  "https://api.openweathermap.org/data/2.5/weather?lat=8.9515&lon=125.5277&appid=969ca531fbd4c3fb820d95765b142485&units=metric";

function formatWindDirection(degrees) {
  if (!Number.isFinite(degrees)) return "—";
  const directions = [
    "N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE",
    "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW",
  ];
  const normalized = ((degrees % 360) + 360) % 360;
  return directions[Math.round(normalized / 22.5) % directions.length];
}

// Current conditions refresh every five minutes; Windy provides the interactive map.
export default function Weather({ darkMode = false, onToggleTheme }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const [overlay, setOverlay] = useState("rain");
  const [zoom, setZoom] = useState(8);
  const [syncedAt, setSyncedAt] = useState(
    "Syncing live meteorological data...",
  );

  async function fetchWeather() {
    setRefreshing(true);
    setSyncedAt("Syncing live meteorological data...");
    try {
      const curRes = await fetch(WEATHER_API_URL);
      if (!curRes.ok) {
        throw new Error(`Weather request failed (${curRes.status}).`);
      }
      const json = await curRes.json();
      if (json.cod && Number(json.cod) !== 200) {
        throw new Error(json.message || "Weather service returned an error.");
      }
      setData(json);
      setError(null);

      const now = new Date();
      const opts = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      };
      setSyncedAt(`Last synced: ${now.toLocaleDateString("en-US", opts)}`);
    } catch (err) {
      console.error("Failed to fetch weather data:", err);
      setError(err);
      setSyncedAt("System Offline: Unable to reach servers.");
    } finally {
      setRefreshing(false);
    }
  }

  useEffect(() => {
    fetchWeather();
    const interval = setInterval(fetchWeather, 300000); // 5 min
    return () => clearInterval(interval);
  }, []);


  const tempC =
    data && typeof data.main?.temp === "number"
      ? Math.round(data.main.temp)
      : null;
  const feelsLikeC =
    data && typeof data.main?.feels_like === "number"
      ? Math.round(data.main.feels_like)
      : null;
  const iconCode = data?.weather?.[0]?.icon;
  const description =
    data?.weather?.[0]?.description ||
    (error ? "Weather unavailable" : "Loading weather...");
  const isLoading = !data && !error;
  const rainfallValue = data
    ? typeof data.rain?.["1h"] === "number"
      ? `${data.rain["1h"]} mm/h`
      : typeof data.rain?.["3h"] === "number"
        ? `${data.rain["3h"]} mm / 3h`
        : "No rain reported"
    : "Unavailable";
  const metrics = [
    { label: "Rainfall", value: rainfallValue },
    {
      label: "Wind",
      value: data
        ? `${data.wind.speed} m/s · ${formatWindDirection(data.wind.deg)}`
        : "Unavailable",
    },
    {
      label: "Humidity",
      value: data ? `${data.main.humidity}%` : "Unavailable",
    },
    {
      label: "Pressure",
      value: data ? `${data.main.pressure} hPa` : "Unavailable",
    },
  ];

  return (
    <div className="wx-page">
      <div className="wx-map" data-section="weather-map">
        <iframe
          id="windy-iframe"
          title="Windy Live Weather Monitoring"
          src={windyMapUrl(overlay, zoom)}
          className="wx-map-frame"
          frameBorder={0}
          allowFullScreen
        />
      </div>

      <div className="wx-overlay">
        <header className="wx-topbar">
          <div className="wx-heading">
            <div>
              <h1 className="wx-title">Hazard map</h1>
              <p id="curr-date" className="wx-sync">
                Butuan City · Windy map
              </p>
              <span className="wx-update-status" aria-live="polite">
                {syncedAt}
              </span>
            </div>
          </div>

          <div className="wx-layer-tabs" role="tablist" aria-label="Weather map layers">
            {WX_LAYERS.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={overlay === item.id}
                onClick={() => setOverlay(item.id)}
              >
                <i className={`fa-solid ${item.icon}`} aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            ))}
          </div>

          <button
            id="btn-refresh"
            className="btn btn-primary"
            onClick={fetchWeather}
            disabled={refreshing}
          >
            <i className={`fa-solid fa-rotate-right ${refreshing ? "fa-spin" : ""}`} />{" "}
            {refreshing ? "Refreshing…" : "Refresh"}
          </button>
          <button
            type="button"
            className="wx-theme-toggle"
            onClick={onToggleTheme}
            aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
          >
            <i className={`fa-solid ${darkMode ? "fa-sun" : "fa-moon"}`} aria-hidden="true" />
          </button>
        </header>

        {refreshing && data && <SkeletonNotice>Refreshing weather data</SkeletonNotice>}
        {error && (
          <div className="wx-error" role="status">
            Latest weather update failed: {error.message}
            {data && " Showing the last available reading."}
          </div>
        )}

        <div className="wx-content-stack">
          {isLoading ? (
            <SkeletonCard variant="panel" />
          ) : (
            <section className="wx-card wx-hero" aria-label="Butuan City weather">
              <div className="wx-hero-head">
                <h2 id="loc-name" className="wx-loc">Butuan City</h2>
                <div className="wx-icon-box">
                  {iconCode ? (
                    <img
                      id="w-icon"
                      src={`https://openweathermap.org/img/wn/${iconCode}@2x.png`}
                      alt={description}
                    />
                  ) : (
                    <i className="fa-solid fa-cloud-sun" aria-hidden="true" />
                  )}
                </div>
              </div>

              <div className="wx-temp-row">
                <p id="curr-temp" className="wx-temp">
                  {tempC !== null ? `${tempC}°C` : "--°C"}
                </p>
                <span id="w-desc" className="wx-desc">
                  {description}
                </span>
              </div>
              <p className="wx-feels">
                Feels like{" "}
                <strong id="feels-like">
                  {feelsLikeC !== null ? `${feelsLikeC}°C` : "--°C"}
                </strong>
              </p>
            </section>
          )}

          {isLoading ? (
            <SkeletonCard variant="panel" />
          ) : (
            <div className="wx-bento-grid" aria-label="Current atmospheric information">
              {metrics.map((metric) => (
                <section className="wx-metric-card" key={metric.label}>
                  <span className="wx-metric-label">{metric.label}</span>
                  <strong className="wx-metric-value">{metric.value}</strong>
                </section>
              ))}
            </div>
          )}
        </div>

        <div className="wx-zoom-controls" aria-label="Map zoom controls">
          <button
            type="button"
            aria-label="Zoom in"
            onClick={() => setZoom((value) => Math.min(14, value + 1))}
            disabled={zoom >= 14}
          >
            <i className="fa-solid fa-plus" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Zoom out"
            onClick={() => setZoom((value) => Math.max(4, value - 1))}
            disabled={zoom <= 4}
          >
            <i className="fa-solid fa-minus" aria-hidden="true" />
          </button>
        </div>

        {overlay === "rain" && (
          <div className="wx-rain-scale" aria-label="Rainfall scale in millimeters per hour">
            <span>mm/h</span>
            {[
              ["1.5", "rain-low"],
              ["3", "rain-light"],
              ["7", "rain-medium"],
              ["15", "rain-heavy"],
              ["30", "rain-severe"],
            ].map(([label, color]) => (
              <span className="wx-rain-stop" key={label}>
                <i className={color} />
                {label}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const WX_LAYERS = [
  { id: "rain", label: "Rain", icon: "fa-cloud-rain" },
  { id: "wind", label: "Wind", icon: "fa-wind" },
  { id: "temp", label: "Temp", icon: "fa-temperature-half" },
  { id: "waves", label: "Waves", icon: "fa-water" },
  { id: "pressure", label: "Cyclones", icon: "fa-hurricane" },
  { id: "radar", label: "Now", icon: "fa-clock" },
];

// Same Windy embed as before, centred on Butuan City; only the overlay changes.
function windyMapUrl(overlay, zoom) {
  const params = new URLSearchParams({
    type: "map",
    location: "coordinates",
    metricRain: "mm",
    metricTemp: "°C",
    metricWind: "km/h",
    zoom: String(zoom),
    overlay,
    product: "ecmwf",
    level: "surface",
    lat: "8.9475",
    lon: "125.5406",
    detailLat: "8.9475",
    detailLon: "125.5406",
    marker: "true",
    message: "true",
  });
  return `https://embed.windy.com/embed.html?${params.toString()}`;
}
