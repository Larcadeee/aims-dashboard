// Imperative Plotly wrappers. Plotly is loaded as a global <script> in
// index.html, so we use the same `window.Plotly` API the original did —
// no `react-plotly.js` needed, which keeps the bundle small and the
// output visually identical to Draft - 2.

import { getElapsedSeconds, parseIncidentDate } from './time.js';
import { P1_REGEX, P2_REGEX, DISREGARDED_REGEX } from './filters.js';

// --- Metric counters -----------------------------------------------------

export function computeMetrics(data) {
  let p1 = 0;
  let p2 = 0;
  let disregarded = 0;
  let totalPatients = 0;

  data.forEach((row) => {
    const dispatch = row['Priority'] || '';
    if (P1_REGEX.test(dispatch)) p1 += 1;
    if (P2_REGEX.test(dispatch)) p2 += 1;
    if (DISREGARDED_REGEX.test(dispatch)) disregarded += 1;

    const patients = Number(row['No. of Patients']);
    if (Number.isFinite(patients) && patients > 0) {
      totalPatients += patients;
    }
  });

  return {
    total: data.length,
    totalPatients,
    incident: data.length - disregarded,
    p1,
    p2,
    disregarded,
  };
}

// --- Turn-around time trend ---------------------------------------------

export function renderTrendChart(elementId, data, theme = 'light') {
  const el = document.getElementById(elementId);
  if (!el) return;

  const points = data
    .map((row) => {
      const secs = getElapsedSeconds(
        row,
        'Notification Time',
        'Arrival to Base'
      );
      return {
        x: parseIncidentDate(row['Date']) || parseIncidentDate(row['Timestamp']),
        y: secs !== null ? secs / 60 : null,
      };
    })
    .filter((d) => d.x && !Number.isNaN(d.x.getTime()) && d.y !== null)
    .sort((a, b) => a.x - b.x);

  if (points.length === 0) {
    if (window.Plotly) window.Plotly.purge(elementId);
    el.innerHTML =
      "<div style='display:flex; align-items:center; justify-content:center; height:100%; color:#64748b; font-weight:500;'>.</div>";
    return;
  }

  const trace = {
    x: points.map((d) => d.x),
    y: points.map((d) => d.y),
    mode: 'lines',
    type: 'scatter',
    fill: 'tozeroy',
    fillcolor: 'rgba(37, 99, 235, 0.12)',
    line: { shape: 'spline', smoothing: 1.2, color: '#2563eb', width: 3 },
    name: 'Notification to Base',
    hovertemplate:
      '<b>%{y:.1f} mins</b><br>%{x|%b %d, %I:%M %p}<extra></extra>',
  };

  const layout = {
    margin: { t: 20, r: 20, l: 50, b: 40 },
    paper_bgcolor: 'rgba(0,0,0,0)',
    plot_bgcolor: 'rgba(0,0,0,0)',
    font: { family: 'inherit', color: theme === 'dark' ? '#cbd5e1' : '#64748b' },
    hovermode: 'x unified',
    yaxis: {
      title: 'Minutes to Base',
      gridcolor: theme === 'dark' ? '#334155' : '#e2e8f0',
      zerolinecolor: theme === 'dark' ? '#475569' : '#cbd5e1',
      zerolinewidth: 2,
    },
    xaxis: { title: '', showgrid: false, zeroline: false },
  };

  window.Plotly.newPlot(elementId, [trace], layout, {
    responsive: true,
    displayModeBar: false,
  });
}

// --- Barangay heat map (No API Key Required) -----------------------------

export function normalizeBarangayName(value) {
  return String(value || '')
    .toUpperCase()
    .trim()
    .replace(/\s*POBLACION\s*\(BARANGAY\s*\d+.*?\)\s*/g, '')
    .replace('PORT POYOHON', 'FORT POYOHON')
    .replace('JOSE RIZAL', 'J.P. RIZAL');
}

export function renderMap(elementId, data, geoJson, theme = 'light') {
  const el = document.getElementById(elementId);
  if (!el || !geoJson || !window.Plotly) return;

  const counts = {};
  data.forEach((row) => {
    const bg = normalizeBarangayName(row['Barangay']);
    if (bg) {
      counts[bg] = (counts[bg] || 0) + 1;
    }
  });

  const locations = [];
  const zValues = [];
  geoJson.features.forEach((feature) => {
    const name = feature.properties.BRANGAY;
    if (name) {
      locations.push(name);
      zValues.push(counts[name] || 0);
    }
  });

  const trace = {
    type: 'choroplethmapbox',
    geojson: geoJson,
    locations,
    z: zValues,
    featureidkey: 'properties.BRANGAY',
    colorscale: 'Reds',
    showscale: false,
    hoverinfo: 'location+z',
    marker: {
      opacity: 0.75,
      line: { width: 0.8, color: '#cbd5e1' },
    },
  };

  // Uses 'white-bg' with free CARTO Positron raster tiles so Plotly
  // never requests a Mapbox access token.
 const layout = {
    mapbox: {
     style: theme === 'dark' ? 'carto-darkmatter' : 'open-street-map',
      center: { lat: 8.94, lon: 125.54 },
      zoom: 12.5,
    },
    margin: { t: 0, b: 0, l: 0, r: 0 },
    paper_bgcolor: 'rgba(0,0,0,0)',
    plot_bgcolor: 'rgba(0,0,0,0)',
  };

  window.Plotly.newPlot(elementId, [trace], layout, {
    responsive: true,
    scrollZoom: true,
    displayModeBar: false,
  });
}

// --- Donut charts (radius + incident type) ------------------------------

const SIDE_LEGEND = {
  orientation: 'v',
  y: 0.5,
  yanchor: 'middle',
  font: { size: 9, color: '#64748b' },
};

function tally(rows, column) {
  const out = {};
  rows.forEach((row) => {
    const v = row[column];
    if (v !== null && v !== undefined && String(v).trim() !== '') {
      const k = String(v).trim();
      out[k] = (out[k] || 0) + 1;
    }
  });
  return out;
}

const EMPTY_PLACEHOLDER =
  "<div style='display:flex; align-items:center; justify-content:center; height:100%; color:#64748b; font-size: 0.85rem;'>No data available</div>";

export function renderRadiusChart(elementId, data) {
  const el = document.getElementById(elementId);
  if (!el) return;

  const counts = tally(data, 'KM Radius');
  const keys = Object.keys(counts);
  if (keys.length === 0) {
    if (window.Plotly) window.Plotly.purge(elementId);
    el.innerHTML = EMPTY_PLACEHOLDER;
    return;
  }

  const trace = [
    {
      values: keys.map((k) => counts[k]),
      labels: keys,
      type: 'pie',
      hole: 0.6,
      marker: { colors: ['#2563eb', '#94a3b8'] },
      textinfo: 'none',
      hoverinfo: 'label+value+percent',
    },
  ];

  const layout = {
    margin: { t: 10, b: 10, l: 0, r: 0 },
    showlegend: true,
    legend: SIDE_LEGEND,
    paper_bgcolor: 'rgba(0,0,0,0)',
    plot_bgcolor: 'rgba(0,0,0,0)',
  };

  window.Plotly.newPlot(elementId, trace, layout, {
    responsive: true,
    displayModeBar: false,
  });
}

const TYPE_COLORS = [
  '#ef4444',
  '#f59e0b',
  '#10b981',
  '#3b82f6',
  '#8b5cf6',
  '#64748b',
];

export function renderTypeChart(elementId, data, theme = 'light') {
  const el = document.getElementById(elementId);
  if (!el) return;

  const counts = tally(data, 'Type of Incident');
  const keys = Object.keys(counts);
  if (keys.length === 0) {
    if (window.Plotly) window.Plotly.purge(elementId);
    el.innerHTML = EMPTY_PLACEHOLDER;
    return;
  }

  const shortLabels = keys.map((l) =>
    l.length > 22 ? `${l.substring(0, 22)}...` : l
  );

  const trace = [
    {
      values: keys.map((k) => counts[k]),
      labels: shortLabels,
      hovertext: keys,
      type: 'pie',
      hole: 0.6,
      marker: { colors: TYPE_COLORS },
      textinfo: 'none',
      hoverinfo: 'text+percent',
    },
  ];

  const layout = {
    margin: { t: 10, b: 10, l: 0, r: 0 },
    showlegend: true,
    legend: {
      ...SIDE_LEGEND,
      font: { ...SIDE_LEGEND.font, color: theme === 'dark' ? '#cbd5e1' : '#64748b' },
    },
    font: { color: theme === 'dark' ? '#cbd5e1' : '#64748b' },
    paper_bgcolor: 'rgba(0,0,0,0)',
    plot_bgcolor: 'rgba(0,0,0,0)',
  };

  window.Plotly.newPlot(elementId, trace, layout, {
    responsive: true,
    displayModeBar: false,
  });
}