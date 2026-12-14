import { useEffect, useMemo, useRef, useState } from 'react';

import { fetchIncidentRows, getResourceTeam } from '../data/incidents.js';
import { applyDashboardFilters, P1_REGEX, P2_REGEX } from '../utils/filters.js';
import { getAverageElapsedTime } from '../utils/time.js';
import {
  computeMetrics,
  renderMap,
  renderTrendChart,
  renderTypeChart,
} from '../utils/chart.js';
import { useFlatpickr } from '../utils/hooks.js';
import TimeMetricsPanel from '../components/TimeMetricsPanel.jsx';

const GEOJSON_URL = `${import.meta.env.BASE_URL}data/Boundary.json`;

const PRIMARY_TIME_COLUMNS = [
  {
    label: 'Avg Dispatch Time',
    start: 'Notification Time',
    end: 'Dispatch Time',
  },
  {
    label: 'Avg Arrival at Base Time',
    start: 'Proceeding Back to Base',
    end: 'Arrival to Base',
  },
];

const SUPPLEMENTARY_TIME_COLUMNS = [
  {
    label: 'Average Run Time',
    start: 'Dispatch Time',
    end: 'Run Time',
  },
  {
    label: 'Average Response Time',
    start: 'Notification Time',
    end: 'Scene Time',
  },
  {
    label: 'Average Response Mobilization Time',
    start: 'Dispatch Time',
    end: 'Scene Time',
  },
  {
    label: 'Average Scene Time',
    start: 'Scene Time',
    end: 'Enroute To Facility',
  },
  {
    label: 'Average Transport Time',
    start: 'Enroute To Facility',
    end: 'Arrival to Facility',
  },
  {
    label: 'Average Endorsement Time',
    start: 'Arrival to Facility',
    end: 'Time of Endorsement',
  },
  {
    label: 'Average Turnaround Time',
    start: 'Notification Time',
    end: 'Arrival to Base',
  },
];

// Matches "Trauma (Health Related Emergency)" and "Medical (Health Related Emergency)"
// while tolerating extra internal spaces in the Google Sheet.
const TRAUMA_MEDICAL_REGEX =
  /^(trauma|medical)\s*\(\s*health\s*related\s*emergency\s*\)$/i;

// Include eligible Priority 1 and Priority 2 rows in the response-time averages.
function isRealisticAvgTimeRow(row) {
  const rawType = (row['Type of Incident'] || '').replace(/\s+/g, ' ').trim();
  const rawPriority = (row['Priority'] || '').trim();

  const isPriority1 = P1_REGEX
    ? P1_REGEX.test(rawPriority)
    : /priority\s*1|\bp1\b/i.test(rawPriority);

  const isPriority2 = P2_REGEX
    ? P2_REGEX.test(rawPriority)
    : /priority\s*2|\bp2\b/i.test(rawPriority);

  if (isPriority1) {
    return (
      TRAUMA_MEDICAL_REGEX.test(rawType) ||
      rawType.toLowerCase().startsWith('trauma') ||
      rawType.toLowerCase().startsWith('medical')
    );
  }

  if (isPriority2) {
    // Exclude disregarded/prank/N/A calls if any exist under P2
    return (
      rawType !== '' &&
      !/^(n\/a|none|disregarded|prank)/i.test(rawType)
    );
  }

  return false;
}

export default function Dashboard({ darkMode, onToggleTheme }) {
  const [rawData, setRawData] = useState([]);
  const [geoJson, setGeoJson] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filter state
  const [priority, setPriority] = useState('All');
  const [selectedTeams, setSelectedTeams] = useState([]);
  const [selectedIncidentTypes, setSelectedIncidentTypes] = useState([]);
  const [dateVal, setDateVal] = useState('');
  const [timePanelOpen, setTimePanelOpen] = useState(true);

  // Refs for the imperative widgets
  const teamSelectRef = useRef(null);
  const incidentTypeSelectRef = useRef(null);
  const dateInputRef = useRef(null);
  const teamChoicesRef = useRef(null);
  const incidentTypeChoicesRef = useRef(null);

  // --- One-time data load ----------------------------------------------
  useEffect(() => {
    let cancelled = false;

    async function init() {
      try {
        const [csvData, rawMap] = await Promise.all([
          fetchIncidentRows(),
          window.d3.json(GEOJSON_URL).catch(() => null),
        ]);

        if (cancelled) return;

        let geo = null;
        if (rawMap) {
          if (rawMap.type === 'Topology') {
            const objectKey = Object.keys(rawMap.objects)[0];
            geo = window.topojson.feature(rawMap, rawMap.objects[objectKey]);
          } else {
            geo = rawMap;
          }
        }

        setRawData(csvData);
        setGeoJson(geo);
        setLoading(false);
      } catch (err) {
        console.error('Error loading dashboard:', err);
        if (!cancelled) {
          setError(err);
          setLoading(false);
        }
      }
    }

    init();
    return () => {
      cancelled = true;
    };
  }, []);

  // --- Team multi-select via Choices.js --------------------------------
  const teams = useMemo(() => {
    const set = new Set();
    rawData.forEach((row) => {
      const t = getResourceTeam(row);
      if (t && t.trim() !== '') set.add(t.trim());
    });
    return [...set].sort();
  }, [rawData]);

  // --- Incident Type multi-select via Choices.js -----------------------
  const incidentTypes = useMemo(() => {
    const set = new Set();
    rawData.forEach((row) => {
      const t = String(row['Type of Incident'] || '').trim();
      if (t && t !== '') set.add(t);
    });
    return [...set].sort();
  }, [rawData]);

  useEffect(() => {
    if (!window.Choices || !teamSelectRef.current) return;
    teamChoicesRef.current = new window.Choices(teamSelectRef.current, {
      removeItemButton: true,
      placeholder: true,
      placeholderValue: 'All Teams...',
      searchPlaceholderValue: 'Search teams...',
      itemSelectText: '',
    });
    const handler = () => {
      const values = teamChoicesRef.current.getValue(true);
      setSelectedTeams(values);
    };
    teamSelectRef.current.addEventListener('change', handler);
    return () => {
      if (teamChoicesRef.current) teamChoicesRef.current.destroy();
    };
  }, [teams]);

  useEffect(() => {
    if (!window.Choices || !incidentTypeSelectRef.current) return;
    incidentTypeChoicesRef.current = new window.Choices(incidentTypeSelectRef.current, {
      removeItemButton: true,
      placeholder: true,
      placeholderValue: 'All Incident Types...',
      searchPlaceholderValue: 'Search incident types...',
      itemSelectText: '',
    });
    const handler = () => {
      const values = incidentTypeChoicesRef.current.getValue(true);
      setSelectedIncidentTypes(values);
    };
    incidentTypeSelectRef.current.addEventListener('change', handler);
    return () => {
      if (incidentTypeChoicesRef.current) incidentTypeChoicesRef.current.destroy();
    };
  }, [incidentTypes]);

  // --- Flatpickr -------------------------------------------------------
  useFlatpickr(dateInputRef, {
    mode: 'range',
    dateFormat: 'Y-m-d',
    onChange: (selectedDates, dateStr) => setDateVal(dateStr),
  });

  // --- Filtered data + metrics ----------------------------------------
  const filtered = useMemo(
    () =>
      applyDashboardFilters(rawData, {
        priority,
        teams: selectedTeams,
        dateVal,
        incidentTypes: selectedIncidentTypes,
      }),
    [rawData, priority, selectedTeams, dateVal, selectedIncidentTypes]
  );

  const metrics = useMemo(() => computeMetrics(filtered), [filtered]);

  const topBarangays = useMemo(() => {
    const counts = new Map();
    filtered.forEach((row) => {
      const barangay = String(row['Barangay'] || '').trim();
      if (!barangay) return;
      counts.set(barangay, (counts.get(barangay) || 0) + 1);
    });

    const maxCount = Math.max(1, ...[...counts.values()]);
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([name, count], index) => ({
        name,
        count,
        rank: index + 1,
        width: `${Math.max(12, (count / maxCount) * 100)}%`,
      }));
  }, [filtered]);

  // Filter rows for realistic Average Times based on the active Priority selection:
  // - Priority 1 rows only include Trauma & Medical
  // - Priority 2 rows include valid Priority 2 dispatches
  const avgTimesFiltered = useMemo(
    () => filtered.filter(isRealisticAvgTimeRow),
    [filtered]
  );

  // Compute average durations from the operational event timestamps.
  const primaryTimesList = useMemo(() => {
    return PRIMARY_TIME_COLUMNS.map((item) => ({
      ...item,
      value: loading
        ? '…'
        : getAverageElapsedTime(avgTimesFiltered, item.start, item.end),
    }));
  }, [avgTimesFiltered, loading]);

  const supplementaryTimesList = useMemo(() => {
    return SUPPLEMENTARY_TIME_COLUMNS.map((item) => ({
      ...item,
      value: loading
        ? '…'
        : getAverageElapsedTime(avgTimesFiltered, item.start, item.end),
    }));
  }, [avgTimesFiltered, loading]);

  // --- Charts (re-render whenever filtered data changes) --------------
  useEffect(() => {
    if (loading) return;
    renderTrendChart('chartDiv', avgTimesFiltered, darkMode ? 'dark' : 'light');
  }, [avgTimesFiltered, loading, darkMode]);

  useEffect(() => {
    if (loading) return;
    renderMap('mapDiv', filtered, geoJson, darkMode ? 'dark' : 'light');
  }, [filtered, geoJson, loading, darkMode]);

  useEffect(() => {
    if (loading) return;
    renderTypeChart('typeChartDiv', filtered, darkMode ? 'dark' : 'light');
  }, [filtered, loading, darkMode]);

  const avgDispatchTime = primaryTimesList.find(
    (item) => item.label === 'Avg Dispatch Time'
  )?.value;
  const avgArrivalAtBaseTime = primaryTimesList.find(
    (item) => item.label === 'Avg Arrival at Base Time'
  )?.value;

  const togglePriority = (level) => {
    setPriority((current) => (current === level ? 'All' : level));
  };

  return (
    <div className="dashboard-live" data-section="main-live-monitoring">
      <div id="map-background" className="dashboard-map-canvas" data-section="heatmap">
        <div id="mapDiv" className="dashboard-map" aria-label="Butuan City incident heat map">
          {loading && <span className="soft-skeleton-line soft-skeleton-chart" />}
        </div>
      </div>

      <div className="live-workspace app-overlay">
        <header className="live-filter-header app-card">
          <div className="live-header-title">
            <h1>Butuan City · Live Monitoring</h1>
          </div>

          <div className="live-header-controls">
            <div className="live-priority-toggle" role="group" aria-label="Priority filters">
              <button
                type="button"
                aria-pressed={priority === 'All' || priority === 'Priority 1'}
                className={priority === 'All' || priority === 'Priority 1' ? 'active p1' : ''}
                onClick={() => togglePriority('Priority 1')}
              >
                Prio 1
              </button>
              <button
                type="button"
                aria-pressed={priority === 'All' || priority === 'Priority 2'}
                className={priority === 'All' || priority === 'Priority 2' ? 'active p2' : ''}
                onClick={() => togglePriority('Priority 2')}
              >
                Prio 2
              </button>
            </div>

            <select
              id="filter-team"
              className="live-team-filter"
              multiple
              ref={teamSelectRef}
              aria-label="Filter by responding team"
            >
              {teams.map((team) => (
                <option key={team} value={team}>{team}</option>
              ))}
            </select>

            <select
              id="filter-incident-type"
              className="live-incident-type-filter"
              multiple
              ref={incidentTypeSelectRef}
              aria-label="Filter by incident type"
            >
              {incidentTypes.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>

            <input
              type="text"
              id="filter-date"
              className="live-date-filter"
              placeholder="Date range"
              title="Filter by date range"
              ref={dateInputRef}
            />

            <button
              type="button"
              className="live-header-icon"
              onClick={onToggleTheme}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              aria-pressed={darkMode}
              title={darkMode ? 'Light mode' : 'Dark mode'}
            >
              <i className={`fa-solid ${darkMode ? 'fa-sun' : 'fa-moon'}`} />
            </button>
          </div>
        </header>

        {error && (
          <div className="live-error" role="alert">
            Failed to load dashboard data: {error.message}
          </div>
        )}

        <div className="live-middle-row">
          <section className="live-kpi-grid app-card" aria-label="Live dispatch metrics" data-section="metrics">
            <MetricCard
              label="Total Calls"
              value={loading ? '…' : metrics.total.toLocaleString()}
              loading={loading}
              detail="+ live incident records"
              tone="neutral"
            />
            <MetricCard
              label="No. of Patients"
              value={loading ? '…' : metrics.totalPatients.toLocaleString()}
              loading={loading}
              detail={`Sum of patients from ${metrics.incident.toLocaleString()} incidents`}
              tone="info"
            />
            <MetricCard
              label="Avg Dispatch Time"
              value={avgDispatchTime || '…'}
              loading={loading}
              detail="Based on filtered incidents"
              tone="success"
            />
            <MetricCard
              label="Avg Arrival at Base Time"
              value={avgArrivalAtBaseTime || '…'}
              loading={loading}
              detail={priority === 'All' ? 'All priorities' : priority}
              tone="neutral"
            />
          </section>
        </div>

        <TimeMetricsPanel
          metrics={supplementaryTimesList}
          loading={loading}
          isOpen={timePanelOpen}
          onToggle={() => setTimePanelOpen((open) => !open)}
        />

        <section className="live-analytics-row" aria-label="Incident analytics">
          <article className="live-analytics-card app-card" data-section="donuts">
            <div className="live-card-header">
              <h2>Incident types</h2>
              <span>{loading ? '…' : `${metrics.total.toLocaleString()} total`}</span>
            </div>
            <div className="live-type-chart" id="typeChartDiv">
              {loading && <span className="soft-skeleton-line soft-skeleton-chart" />}
            </div>
          </article>

          <article className="live-analytics-card app-card live-barangays" data-section="heatmap">
            <div className="live-card-header">
              <h2>Top 10 Brgys. in Butuan</h2>
              <span>{loading ? '…' : `${metrics.total.toLocaleString()} calls`}</span>
            </div>
            <div className="live-barangay-grid">
              {topBarangays.length === 0 && !loading ? (
                <div className="live-empty-state">No barangay data</div>
              ) : (
                topBarangays.map((barangay) => (
                  <div className="live-barangay-item" key={barangay.name}>
                    <div className="live-barangay-label">
                      <span>{barangay.rank}. {barangay.name}</span>
                      <strong>{barangay.count}</strong>
                    </div>
                    <div className="live-barangay-track">
                      <span style={{ width: barangay.width }} />
                    </div>
                  </div>
                ))
              )}
            </div>
          </article>

          <article className="live-analytics-card app-card" data-section="trend">
            <div className="live-card-header">
              <h2>Notification → Base trend</h2>
              <span>minutes</span>
            </div>
            <div className="live-trend-chart" id="chartDiv">
              {loading && <span className="soft-skeleton-line soft-skeleton-chart" />}
            </div>
          </article>
        </section>
      </div>

    </div>
  );
}

function MetricCard({ label, value, loading, detail, tone }) {
  return (
    <div className={`live-kpi-card ${tone || ''}`}>
      <div className="live-kpi-label">{label}</div>
      <div className="live-kpi-value">
        {loading ? <span className="soft-skeleton-line soft-skeleton-value" /> : value}
      </div>
      {detail && <div className="live-kpi-detail">{detail}</div>}
    </div>
  );
}
