import { useEffect, useMemo, useRef, useState } from 'react';
import { Ship } from 'lucide-react';

import { SkeletonNotice } from '../components/Skeletons.jsx';
import { normalizeBarangayName } from '../utils/chart.js';

const RES_SHEET_ID = '1AtMv03PDmXNgj9IkQVXX8iZjjEMduzHKRk4fY_8DN1A';
const RES_GID = '1800080155';
const RES_CSV_URL = `https://docs.google.com/spreadsheets/d/${RES_SHEET_ID}/export?format=csv&gid=${RES_GID}`;
const GEOJSON_URL = `${import.meta.env.BASE_URL}data/Boundary.json`;

// Availability categories used for marker colour, chips and summary counts.
const AVAILABILITY = {
  available: { key: 'available', label: 'Available', color: '#16a34a', chip: 'ok' },
  unavailable: { key: 'unavailable', label: 'Unavailable / in use', color: '#dc2626', chip: 'p1' },
  maintenance: { key: 'maintenance', label: 'Under maintenance', color: '#ea580c', chip: 'warn' },
  other: { key: 'other', label: 'Other / unknown', color: '#94a3b8', chip: '' },
};

// Map the sheet's own STATUS labels onto an availability category.
// Missing or unrecognised statuses are "other", never "available".
export function availabilityOf(status) {
  const s = String(status || '').trim().toLowerCase();
  if (!s || s === 'unknown') return AVAILABILITY.other;
  if (s === 'available') return AVAILABILITY.available;
  if (
    s.includes('assign') ||
    s.includes('dispatch') ||
    s.includes('en route') ||
    s.includes('in use') ||
    s.includes('not available') ||
    s.includes('unavailable') ||
    s.includes('breakdown') ||
    s.includes('out-of-order')
  ) {
    return AVAILABILITY.unavailable;
  }
  if (s.includes('maint') || s.includes('repair') || s.includes('pms')) {
    return AVAILABILITY.maintenance;
  }
  return AVAILABILITY.other;
}

// Use the geographic centroid of a matched barangay as its representative map
// point. The sheet does not provide per-vehicle GPS coordinates.
function centroidOf(feature) {
  const centre = window.d3?.geoCentroid?.(feature);
  if (!centre || !Number.isFinite(centre[0]) || !Number.isFinite(centre[1])) {
    return null;
  }
  return { lon: centre[0], lat: centre[1] };
}

// Build a lookup from normalised barangay name to its centre point.
function buildBarangayCentres(geojson) {
  const map = new Map();
  if (!geojson?.features) return map;
  geojson.features.forEach((feature) => {
    const name = normalizeBarangayName(feature.properties?.BRANGAY);
    const centre = centroidOf(feature);
    if (name && centre && !map.has(name)) map.set(name, centre);
  });
  return map;
}

export default function Resource({
  onToggleSidebar,
  onToggleTheme,
  darkMode = false,
}) {
  const [resources, setResources] = useState([]);
  const [geojson, setGeojson] = useState(null);
  const [mapError, setMapError] = useState(null);
  const [activeFilter, setActiveFilter] = useState('All');
  const [query, setQuery] = useState('');
  const [selectedKey, setSelectedKey] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const detailRef = useRef(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const [responseResult, boundaryResult] = await Promise.allSettled([
          fetch(RES_CSV_URL),
          window.d3?.json
            ? window.d3.json(GEOJSON_URL)
            : Promise.reject(new Error('The boundary data loader is unavailable.')),
        ]);
        if (responseResult.status === 'rejected') throw responseResult.reason;
        const response = responseResult.value;
        if (!response.ok) {
          throw new Error(`Resource spreadsheet request failed (${response.status}).`);
        }
        const rawText = await response.text();

        let geo = null;
        let boundaryError = null;
        try {
          if (boundaryResult.status === 'rejected') throw boundaryResult.reason;
          const boundaryData = boundaryResult.value;
          if (boundaryData?.type === 'Topology') {
            const objectName = Object.keys(boundaryData.objects || {})[0];
            const boundaryObject = objectName && boundaryData.objects[objectName];
            if (!boundaryObject || !window.topojson?.feature) {
              throw new Error('The boundary topology could not be converted to GeoJSON.');
            }
            geo = window.topojson.feature(boundaryData, boundaryObject);
          } else {
            geo = boundaryData;
          }
          if (!Array.isArray(geo?.features)) {
            throw new Error('The boundary data does not contain geographic features.');
          }
        } catch (err) {
          boundaryError = err;
          console.error('Error loading resource map boundaries:', err);
        }

        let csvLines = rawText.split('\n').slice(1); // skip title row
        const rawHeaders = csvLines[0].split(',');
        let statusCount = 0;
        let untitledPersonnelIdx = 1;

        const headers = rawHeaders.map((h) => {
          const trimmed = h.replace(/[\r\n"]+/g, '').trim();
          if (trimmed === 'STATUS') {
            statusCount += 1;
            return statusCount === 1 ? 'UNIT STATUS' : 'MISSION STATUS';
          }
          // Handle merged header cells right after ALIMAT or NURSE/TEAM LEADER
          if (trimmed === '') {
            return `PERSONNEL_${untitledPersonnelIdx++}`;
          }
          return trimmed;
        });

        csvLines[0] = headers.join(',');

        const data = window.d3.csvParse(csvLines.join('\n'));
        const cleaned = data
          .map((row) => {
            const out = {};
            Object.keys(row).forEach((k) => {
              out[k.trim()] = row[k];
            });
            if (!out['UNIT STATUS']) out['UNIT STATUS'] = 'Unknown';
            return out;
          })
          .filter((row) => row['RESOURCES'] && row['RESOURCES'].trim() !== '');

        if (!cancelled) {
          setResources(cleaned);
          setGeojson(geo);
          setMapError(boundaryError);
          setLoading(false);
        }
      } catch (err) {
        console.error('Error loading resources:', err);
        if (!cancelled) {
          setError(err);
          setLoading(false);
        }
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  // Summary counts per availability category, from the sheet's own statuses.
  const counts = useMemo(() => {
    const out = { available: 0, unavailable: 0, maintenance: 0, other: 0 };
    resources.forEach((row) => {
      out[availabilityOf(row['UNIT STATUS']).key] += 1;
    });
    return out;
  }, [resources]);

  const total = resources.length;
  const sharePct = (count) => (total ? Math.round((count / total) * 100) : 0);

  // Status tabs in the floating filter, using the sheet's status labels.
  const statusTabs = useMemo(() => {
    const set = new Set();
    resources.forEach((row) => set.add(row['UNIT STATUS'].trim()));
    return [...set].sort((a, b) => {
      if (a.toLowerCase() === 'available') return -1;
      if (b.toLowerCase() === 'available') return 1;
      return a.localeCompare(b);
    });
  }, [resources]);

  // Filter by status tab and search text across the sheet's visible fields.
  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return resources.filter((row) => {
      const status = row['UNIT STATUS'].trim();
      if (activeFilter !== 'All' && status.toLowerCase() !== activeFilter.toLowerCase()) {
        return false;
      }
      if (!q) return true;
      return [row['RESOURCES'], row['LOCATION/BRGY.'], row['BASE STATION'], row['TEAM ON DUTY'], row['Assignment (Current)']]
        .some((value) => String(value || '').toLowerCase().includes(q));
    });
  }, [resources, activeFilter, query]);

  // Each unit gets a key, a position from its Location field if that names a
  // known barangay, and its availability. Units without a matching barangay
  // are kept in the list but not placed on the map.
  const centres = useMemo(() => buildBarangayCentres(geojson), [geojson]);

  const units = useMemo(
    () =>
      visible.map((row, index) => {
        const location = String(row['LOCATION/BRGY.'] || '').trim();
        const centre = location ? centres.get(normalizeBarangayName(location)) : null;
        return {
          key: `${row['RESOURCES']}-${index}`,
          name: row['RESOURCES'],
          status: row['UNIT STATUS'].trim(),
          availability: availabilityOf(row['UNIT STATUS']),
          location,
          position: centre,
          row,
        };
      }),
    [visible, centres]
  );

  const placed = units.filter((unit) => unit.position);
  const fuelUnits = units.filter((unit) => String(unit.row['FUEL'] || '').trim());

  // Keep the selected unit valid as filters change.
  const selected = units.find((unit) => unit.key === selectedKey) || null;

  const orDash = (value) => (value && String(value).trim() ? String(value).trim() : '—');
  const assignedTeam = String(selected?.row['TEAM ON DUTY'] || '').trim();

  return (
    <div className="resource-map-page">
      <div id="resource-map" className="resource-map" data-section="resource-map">
        <ResourceMap
          units={placed}
          selectedKey={selectedKey}
          onSelect={setSelectedKey}
          darkMode={darkMode}
          detailRef={detailRef}
        />
      </div>

      <div className="resource-overlay">
        <div className="resource-top">
          <header className="resource-topbar">
            <div className="resource-topbar-left">
              <button
                type="button"
                className="sidebar-toggle"
                onClick={onToggleSidebar}
                aria-label="Toggle navigation"
              >
                <i className="fa-solid fa-bars" />
              </button>
              <div>
                <h1 className="resource-title">Resource Tracker</h1>
              </div>
            </div>

            <div className="resource-header-actions">
              <div className="resource-search">
                <i className="fa-solid fa-magnifying-glass" aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search unit, base, location, team…"
                  aria-label="Search resources"
                />
              </div>
              <button
                type="button"
                className="resource-theme-toggle"
                onClick={onToggleTheme}
                aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
                title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                <i className={`fa-solid ${darkMode ? 'fa-sun' : 'fa-moon'}`} aria-hidden="true" />
              </button>
            </div>
          </header>

          {error && (
            <div className="resource-error" role="alert">
              Unable to load resource data: {error.message}
            </div>
          )}
          {loading && <SkeletonNotice>Loading resource units</SkeletonNotice>}
          {mapError && (
            <div className="resource-error" role="alert">
              Resource map boundaries could not be loaded: {mapError.message}
            </div>
          )}

          <section className="resource-kpis" aria-label="Availability summary">
            <ResourceKpi
              icon="fa-solid fa-truck"
              label="Total units"
              value={loading ? '…' : total}
              tone="info"
            />
            <ResourceKpi
              icon="fa-solid fa-circle-check"
              label="Available"
              value={loading ? '…' : counts.available}
              detail={loading ? '' : `${sharePct(counts.available)}% of units`}
              tone="ok"
            />
            <ResourceKpi
              icon="fa-solid fa-triangle-exclamation"
              label="Unavailable"
              value={loading ? '…' : counts.unavailable}
              detail={loading ? '' : `${sharePct(counts.unavailable)}% of units`}
              tone="p1"
            />
            <ResourceKpi
              icon="fa-solid fa-screwdriver-wrench"
              label="Maintenance / other"
              value={loading ? '…' : counts.maintenance + counts.other}
              detail={loading ? '' : `${counts.maintenance} maintenance · ${counts.other} other`}
              tone="warn"
            />
          </section>
        </div>

        <div className="resource-map-middle" aria-hidden="true" />

        <div className="resource-bottom">
          <aside className="resource-panel" aria-label="Unit list">
            <div className="resource-panel-head">
              <h2>Unit roster</h2>
            </div>

            <div className="resource-filter" role="tablist" aria-label="Filter units by status">
              <button
                type="button"
                role="tab"
                aria-selected={activeFilter === 'All'}
                onClick={() => setActiveFilter('All')}
              >
                All
                <b>{total}</b>
              </button>
              {statusTabs.map((status) => {
                const isActive = activeFilter.toLowerCase() === status.toLowerCase();
                const count = resources.filter(
                  (row) => row['UNIT STATUS'].trim().toLowerCase() === status.toLowerCase()
                ).length;
                const category = availabilityOf(status);
                return (
                  <button
                    key={status}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(status)}
                  >
                    <span className="resource-dot" style={{ background: category.color }} />
                    {status}
                    <b>{count}</b>
                  </button>
                );
              })}
            </div>

            <div className="resource-list">
              {loading ? null : units.length === 0 ? (
                <p className="resource-empty">No units match this filter.</p>
              ) : (
                units.map((unit) => (
                  <button
                    key={unit.key}
                    type="button"
                    className={`resource-row ${selectedKey === unit.key ? 'is-selected' : ''}`}
                    aria-label={`${unit.name}, ${unit.status}, ${orDash(unit.location)}${unit.position ? '' : ', not shown on map'}`}
                    title={`${unit.name} · ${unit.status} · ${orDash(unit.location)}${unit.position ? '' : ' · not shown on map'}`}
                    onClick={() => setSelectedKey(unit.key)}
                  >
                    <span
                      className="resource-row-icon"
                      style={{ color: unit.availability.color }}
                      aria-hidden="true"
                    >
                      <ResourceIconGlyph name={unit.name} size={14} />
                    </span>
                    <span className="resource-row-name">{unit.name}</span>
                    <span className="resource-row-status">
                      <span
                        className="resource-dot"
                        style={{ background: unit.availability.color }}
                        aria-hidden="true"
                      />
                      {unit.availability.key === 'unavailable' ? 'In use' : unit.availability.label}
                    </span>
                  </button>
                ))
              )}
            </div>
          </aside>

          <aside className="resource-fuel-panel" aria-label="Fuel tracker">
            <div className="resource-panel-head">
              <div>
                <h2>Fuel tracker</h2>
                <p>{fuelUnits.length} units report fuel</p>
              </div>
              <i className="fa-solid fa-gas-pump" aria-hidden="true" />
            </div>
            <div className="resource-fuel-list">
              {fuelUnits.length === 0 ? (
                <p className="resource-empty">No fuel values reported in the sheet.</p>
              ) : (
                fuelUnits.map((unit) => {
                  const fuel = String(unit.row['FUEL']).trim();
                  const percent = fuelPercent(fuel);
                  return (
                    <button
                      key={unit.key}
                      type="button"
                      className={`resource-fuel-row ${selectedKey === unit.key ? 'is-selected' : ''}`}
                      onClick={() => setSelectedKey(unit.key)}
                    >
                      <span>
                        <strong>{unit.name}</strong>
                        <span>{fuel}</span>
                      </span>
                      {percent !== null && (
                        <span className="resource-fuel-track" aria-hidden="true">
                          <span style={{ width: `${percent}%` }} />
                        </span>
                      )}
                    </button>
                  );
                })
              )}
            </div>
          </aside>
        </div>
      </div>

      <div className="resource-popup-layer">
        {selected && (
          <aside
            ref={detailRef}
            className="resource-detail"
            role="dialog"
            aria-modal="false"
            aria-label={`${selected.name} details`}
          >
            <div className="resource-detail-head">
              <div>
                <p className="resource-detail-name">{selected.name}</p>
                <span className={`resource-chip ${selected.availability.chip}`}>
                  {selected.status}
                </span>
              </div>
              <button
                type="button"
                className="resource-close"
                onClick={() => setSelectedKey(null)}
                aria-label="Close unit details"
              >
                <i className="fa-solid fa-xmark" />
              </button>
            </div>

            <dl className="resource-facts">
              <Fact label="Vehicle type" value={resourceIcon(selected.name).type} />
              <Fact label="Location" value={orDash(selected.location)} />
              {assignedTeam && !['N/A', 'NONE', '-'].includes(assignedTeam.toUpperCase()) && (
                <Fact label="Assigned team" value={assignedTeam} />
              )}
            </dl>
          </aside>
        )}
      </div>
    </div>
  );
}

function Fact({ label, value }) {
  return (
    <div className="resource-fact">
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}

function ResourceKpi({ icon, label, value, detail, tone }) {
  return (
    <article className={`resource-kpi tone-${tone}`}>
      <div className="resource-kpi-heading">
        <span className="resource-kpi-icon" aria-hidden="true">
          <i className={icon} />
        </span>
        <p className="resource-kpi-label">{label}</p>
      </div>
      <div className="resource-kpi-summary">
        <p className="resource-kpi-value">{value}</p>
        {detail && <p className="resource-kpi-detail">{detail}</p>}
      </div>
    </article>
  );
}

function resourceIcon(name) {
  const value = String(name || '').toLowerCase();
  if (/ambulance|medical|medic/.test(value)) {
    return { className: 'fa-solid fa-truck-medical', type: 'Medical vehicle' };
  }
  if (/police/.test(value)) {
    return { className: 'fa-solid fa-car', type: 'Police vehicle' };
  }
  if (/fire/.test(value)) {
    return { className: 'fa-solid fa-truck', type: 'Fire vehicle' };
  }
  if (/bus/.test(value)) {
    return { className: 'fa-solid fa-bus', type: 'Bus' };
  }
  if (/\bhotel\s*[123]\b|\bindia\b/.test(value)) {
    return { className: '', type: 'Boat', LucideIcon: Ship };
  }
  return { className: 'fa-solid fa-truck', type: 'Not specified' };
}

function ResourceIconGlyph({ name, size = 16 }) {
  const icon = resourceIcon(name);
  if (icon.LucideIcon) {
    const LucideGlyph = icon.LucideIcon;
    return <LucideGlyph size={size} strokeWidth={2} aria-hidden="true" />;
  }
  return <i className={icon.className} aria-hidden="true" />;
}

function fuelPercent(value) {
  const match = String(value || '').match(/(\d+(?:\.\d+)?)\s*%/);
  if (!match) return null;
  return Math.min(100, Math.max(0, Number(match[1])));
}

// The map itself is drawn by Plotly, the same engine the Main Page uses.
// Markers use only the location recorded in the sheet, matched to a barangay
// centre from the boundary data when exact coordinates are not supplied.
function ResourceMap({ units, selectedKey, onSelect, darkMode, detailRef }) {
  const markerLayerRef = useRef(null);
  const updateMarkersRef = useRef(null);
  const plotlyQueueRef = useRef(Promise.resolve());
  const selectedKeyRef = useRef(selectedKey);
  selectedKeyRef.current = selectedKey;
  const markerOffsets = useMemo(() => {
    const offsets = new Map();
    const unitsByPoint = new Map();
    units.forEach((unit) => {
      const key = `${unit.position.lat},${unit.position.lon}`;
      const group = unitsByPoint.get(key) || [];
      group.push(unit);
      unitsByPoint.set(key, group);
    });
    unitsByPoint.forEach((group) => {
      group.forEach((unit, index) => {
        if (group.length === 1) {
          offsets.set(unit.key, { x: 0, y: 0 });
          return;
        }
        const angle = -Math.PI / 2 + (index * 2 * Math.PI) / group.length;
        const radius = Math.min(90, 16 + group.length * 4);
        offsets.set(unit.key, {
          x: Math.cos(angle) * radius,
          y: Math.sin(angle) * radius,
        });
      });
    });
    return offsets;
  }, [units]);

  useEffect(() => {
    const el = document.getElementById('resource-map-canvas');
    if (!el) return undefined;
    if (!window.Plotly) {
      console.error('Plotly is unavailable; the resource map could not be rendered.');
      return undefined;
    }

    const trace = {
      type: 'scattermapbox',
      mode: 'markers',
      lat: units.map((u) => u.position.lat),
      lon: units.map((u) => u.position.lon),
      hoverinfo: 'skip',
      marker: {
        size: 1,
        color: 'rgba(0,0,0,0)',
        opacity: 0,
      },
    };

    const layout = {
      mapbox: {
        style: darkMode ? 'carto-darkmatter' : 'open-street-map',
        center: { lat: 8.94, lon: 125.54 },
        zoom: 12.5,
      },
      uirevision: 'resource-map',
      margin: { t: 0, b: 0, l: 0, r: 0 },
      paper_bgcolor: 'rgba(0,0,0,0)',
      plot_bgcolor: 'rgba(0,0,0,0)',
      showlegend: false,
    };

    let map;
    let updateMarkers;
    let clearSelection;
    let initializeMap;
    let cancelStyleWait;
    let cancelled = false;
    const renderPromise = plotlyQueueRef.current
      .then(() => {
        if (cancelled) return undefined;
        return window.Plotly.react(el, [trace], layout, {
          responsive: true,
          scrollZoom: true,
          displayModeBar: false,
        });
      })
      .then(() => {
        if (cancelled) return undefined;
        const renderedMap = el._fullLayout?.mapbox?._subplot?.map;
        if (!renderedMap || renderedMap.isStyleLoaded()) return undefined;
        return new Promise((resolve) => {
          const onLoad = () => {
            renderedMap.off('load', onLoad);
            cancelStyleWait = null;
            resolve();
          };
          cancelStyleWait = () => {
            renderedMap.off('load', onLoad);
            resolve();
          };
          renderedMap.once('load', onLoad);
        });
      });
    plotlyQueueRef.current = renderPromise.then(
      () => undefined,
      () => undefined
    );
    renderPromise.then(() => {
      if (cancelled) return;
      map = el._fullLayout?.mapbox?._subplot?.map;
      const markerLayer = markerLayerRef.current;
      if (!map || !markerLayer) {
        console.error('The resource map did not initialize its map instance.');
        return;
      }

      initializeMap = () => {
        if (cancelled) return;
        const positions = units.filter((unit) => unit.position);
        if (positions.length > 0) {
          const longitudes = positions.map((unit) => unit.position.lon);
          const latitudes = positions.map((unit) => unit.position.lat);
          const mapBounds = map.getContainer().getBoundingClientRect();
          const openArea = document.querySelector('.resource-map-middle')?.getBoundingClientRect();
          const sidebarBounds = document.querySelector('.sidebar')?.getBoundingClientRect();
          const padding = openArea
            ? {
                top: Math.max(52, openArea.top - mapBounds.top + 52),
                bottom: Math.max(52, mapBounds.bottom - openArea.bottom + 52),
                left: Math.max(32, (sidebarBounds?.right || 0) - mapBounds.left + 56),
                right: 32,
              }
            : 32;
          map.fitBounds(
            [
              [Math.min(...longitudes), Math.min(...latitudes)],
              [Math.max(...longitudes), Math.max(...latitudes)],
            ],
            { padding, maxZoom: 14, duration: 0 }
          );
        }

        updateMarkers = () => {
          const mapBounds = map.getContainer().getBoundingClientRect();
          const layerBounds = markerLayer.getBoundingClientRect();
          const placedMarkers = [];
          units.forEach((unit, index) => {
            const marker = markerLayer.querySelector(
              `[data-resource-key="${CSS.escape(unit.key)}"]`
            );
            if (!marker) return;
            const point = map.project([unit.position.lon, unit.position.lat]);
            const offset = markerOffsets.get(unit.key);
            let x = point.x + offset.x;
            let y = point.y + offset.y;
            const collides = (candidateX, candidateY) =>
              placedMarkers.some(
                (placed) => Math.hypot(candidateX - placed.x, candidateY - placed.y) < 36
              );
            if (collides(x, y)) {
              for (let radius = 20; radius <= 100 && collides(x, y); radius += 12) {
                for (let step = 0; step < 12; step += 1) {
                  const angle =
                    (index * 2 * Math.PI) / Math.max(units.length, 1) +
                    (step * 2 * Math.PI) / 12;
                  const candidateX = point.x + Math.cos(angle) * radius;
                  const candidateY = point.y + Math.sin(angle) * radius;
                  if (
                    candidateX >= 16 &&
                    candidateY >= 16 &&
                    candidateX <= mapBounds.width - 16 &&
                    candidateY <= mapBounds.height - 16 &&
                    !collides(candidateX, candidateY)
                  ) {
                    x = candidateX;
                    y = candidateY;
                    break;
                  }
                }
              }
            }
            marker.style.left = `${mapBounds.left - layerBounds.left + x}px`;
            marker.style.top = `${mapBounds.top - layerBounds.top + y}px`;
            marker.dataset.positioned = 'true';
            marker.hidden = x < 0 || y < 0 || x > mapBounds.width || y > mapBounds.height;
            if (!marker.hidden) placedMarkers.push({ x, y });
          });

          const popup = detailRef.current;
          if (popup) {
            const popupLayer = popup.parentElement;
            const popupLayerBounds = popupLayer.getBoundingClientRect();
            const marker = selectedKeyRef.current
              ? markerLayer.querySelector(
                  `[data-resource-key="${CSS.escape(selectedKeyRef.current)}"]`
                )
              : null;
            const markerBounds =
              marker && !marker.hidden
                ? marker.getBoundingClientRect()
                : {
                    left: mapBounds.left + mapBounds.width / 2 - 16,
                    right: mapBounds.left + mapBounds.width / 2 + 16,
                    top: mapBounds.top + mapBounds.height / 2 - 16,
                    bottom: mapBounds.top + mapBounds.height / 2 + 16,
                  };
            const sidebar = document.querySelector('.sidebar')?.getBoundingClientRect();
            const width = popup.offsetWidth;
            const height = popup.offsetHeight;
            const margin = 8;
            const gap = 12;
            const minLeft = Math.max(
              margin,
              (sidebar?.right || 0) - popupLayerBounds.left + gap
            );
            const maxLeft = Math.max(minLeft, popupLayerBounds.width - width - margin);
            const maxTop = Math.max(margin, popupLayerBounds.height - height - margin);
            const markerLeft = markerBounds.left - popupLayerBounds.left;
            const markerRight = markerBounds.right - popupLayerBounds.left;
            const markerTop = markerBounds.top - popupLayerBounds.top;
            const markerBottom = markerBounds.bottom - popupLayerBounds.top;
            const centeredTop = Math.min(
              maxTop,
              Math.max(margin, (markerTop + markerBottom - height) / 2)
            );
            const centeredLeft = Math.min(
              maxLeft,
              Math.max(minLeft, (markerLeft + markerRight - width) / 2)
            );
            const candidates = [
              { left: markerRight + gap, top: centeredTop },
              { left: markerLeft - width - gap, top: centeredTop },
              { left: centeredLeft, top: markerTop - height - gap },
              { left: centeredLeft, top: markerBottom + gap },
            ];
            const fits = ({ left, top }) =>
              left >= minLeft &&
              left + width <= popupLayerBounds.width - margin &&
              top >= margin &&
              top + height <= popupLayerBounds.height - margin;
            const position = candidates.find(fits) || {
              left: centeredLeft,
              top: centeredTop,
            };
            popup.style.left = `${position.left}px`;
            popup.style.top = `${position.top}px`;
            popup.style.visibility = 'visible';
          }
        };

        clearSelection = () => {
          if (selectedKeyRef.current) onSelect(null);
        };
        map.on('move', updateMarkers);
        map.on('resize', updateMarkers);
        map.on('click', clearSelection);
        window.addEventListener('resize', updateMarkers);
        updateMarkersRef.current = updateMarkers;
        updateMarkers();
      };

      if (map.isStyleLoaded()) {
        initializeMap();
      } else {
        map.once('load', initializeMap);
      }
    }).catch((err) => {
      console.error('Error rendering resource map:', err);
    });

    return () => {
      cancelled = true;
      cancelStyleWait?.();
      if (map) {
        if (updateMarkers) {
          map.off('move', updateMarkers);
          map.off('resize', updateMarkers);
          window.removeEventListener('resize', updateMarkers);
        }
        if (clearSelection) map.off('click', clearSelection);
        if (initializeMap) map.off('load', initializeMap);
      }
      updateMarkersRef.current = null;
    };
  }, [units, darkMode, markerOffsets, detailRef]);

  useEffect(() => {
    updateMarkersRef.current?.();
  }, [selectedKey]);

  return (
    <>
      <div
        id="resource-map-canvas"
        className="resource-map-canvas"
        aria-label="Interactive resource map. Select a vehicle marker for details."
        onClick={() => {
          if (selectedKey) onSelect(null);
        }}
      />
      <div ref={markerLayerRef} className="resource-marker-layer" aria-label="Resource markers">
        {units.map((unit) => {
          return (
            <button
              key={unit.key}
              type="button"
              data-resource-key={unit.key}
              className={`resource-map-marker ${selectedKey === unit.key ? 'is-selected' : ''}`}
              style={{ backgroundColor: unit.availability.color }}
              onClick={(event) => {
                event.stopPropagation();
                onSelect(unit.key);
              }}
              aria-label={`${unit.name}, ${unit.availability.label}, ${unit.location}`}
              title={`${unit.name} · ${unit.status} · ${unit.location}`}
            >
              <ResourceIconGlyph name={unit.name} size={16} />
            </button>
          );
        })}
      </div>
    </>
  );
}
