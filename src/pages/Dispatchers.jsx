import { useEffect, useMemo, useState, useRef } from 'react';

import PageHeader from '../components/PageHeader.jsx';
import { SkeletonCard, SkeletonNotice } from '../components/Skeletons.jsx';
import { fetchIncidentRows } from '../data/incidents.js';
import { getElapsedSeconds } from '../utils/time.js';

// ============================================================================
// OFFICIAL DISPATCHER REFERENCE - Exactly 16 unique dispatchers
// ============================================================================
const OFFICIAL_DISPATCHERS = [
  { fullName: 'April Mae Tuazon', lastName: 'TUAZON' },
  { fullName: 'Jerry Miah Bagutsay', lastName: 'BAGUTSAY' },
  { fullName: 'Fidel Clado', lastName: 'CLADO' },
  { fullName: 'Rinalyn Quejada', lastName: 'QUEJADA' },
  { fullName: 'Bonn Lloyd Gallares', lastName: 'GALLARES' },
  { fullName: 'Alvin Yungao', lastName: 'YUNGAO' },
  { fullName: 'Reymond Rosales', lastName: 'ROSALES' },
  { fullName: 'Arjhon Amado', lastName: 'AMADO' },
  { fullName: 'Ralph Louie Bermundo', lastName: 'BERMUNDO' },
  { fullName: 'Igraine Jane Alaba', lastName: 'ALABA' },
  { fullName: 'Jason Christoffer Virtudazo', lastName: 'VIRTUDAZO' },
  { fullName: 'Dan Michael Sarabia', lastName: 'SARABIA' },
  { fullName: 'Ejercito Limpiado', lastName: 'LIMPIADO' },
  { fullName: 'Nenest Badilla', lastName: 'BADILLA' },
  { fullName: 'Christine Mae Bayarcal', lastName: 'BAYARCAL' },
  { fullName: 'Janna Babe Tinampay', lastName: 'TINAMPAY' },
];

// Build lookup map: normalized last name -> official full name
const OFFICIAL_DISPATCHER_MAP = new Map(
  OFFICIAL_DISPATCHERS.map((d) => [d.lastName, d.fullName])
);

// Set of official last names for quick validation
const OFFICIAL_LAST_NAMES = new Set(OFFICIAL_DISPATCHERS.map((d) => d.lastName));

// Employees to exclude from rankings (configure as needed)
const EXCLUDED_DISPATCHERS = new Set([
  // Add last names of 5 employees to exclude here
  // Example: 'SUPERVISOR', 'ADMIN', etc.
]);

const DISPATCHER_DESIGNATIONS = {
  'Dispatcher I': { label: 'Dispatcher I', color: '#2563eb', icon: 'fa-solid fa-headset' },
  'Dispatcher II': { label: 'Dispatcher II', color: '#059669', icon: 'fa-solid fa-headset' },
  'Senior Dispatcher': { label: 'Senior Dispatcher', color: '#7c3aed', icon: 'fa-solid fa-user-tie' },
  'Shift Supervisor': { label: 'Shift Supervisor', color: '#ea580c', icon: 'fa-solid fa-user-shield' },
  'Default': { label: 'Dispatcher', color: '#64748b', icon: 'fa-solid fa-headset' },
};

function getDesignation(dispatcherName) {
  if (!dispatcherName) return DISPATCHER_DESIGNATIONS.Default;
  const name = dispatcherName.toLowerCase();
  if (name.includes('senior') || name.includes('sr.')) return DISPATCHER_DESIGNATIONS['Senior Dispatcher'];
  if (name.includes('supervisor') || name.includes('lead')) return DISPATCHER_DESIGNATIONS['Shift Supervisor'];
  if (name.includes('ii') || name.includes('2')) return DISPATCHER_DESIGNATIONS['Dispatcher II'];
  if (name.includes('i') || name.includes('1')) return DISPATCHER_DESIGNATIONS['Dispatcher I'];
  return DISPATCHER_DESIGNATIONS.Default;
}

function getInitials(name) {
  if (!name) return '?';
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function formatDuration(seconds) {
  if (!seconds || seconds <= 0) return '00:00:00';
  const h = Math.floor(seconds / 3600).toString().padStart(2, '0');
  const m = Math.floor((seconds % 3600) / 60).toString().padStart(2, '0');
  const s = Math.floor(seconds % 60).toString().padStart(2, '0');
  return `${h}:${m}:${s}`;
}

function getMedal(rank) {
  if (rank === 1) return { icon: 'fa-solid fa-medal', color: '#fbbf24', label: 'Gold' };
  if (rank === 2) return { icon: 'fa-solid fa-medal', color: '#94a3b8', label: 'Silver' };
  if (rank === 3) return { icon: 'fa-solid fa-medal', color: '#d97706', label: 'Bronze' };
  return { icon: 'fa-solid fa-hashtag', color: '#64748b', label: `#${rank}` };
}

function extractLastName(rawName) {
  if (!rawName) return null;
  const name = String(rawName).trim();
  if (!name || name.toUpperCase() === 'N/A') return null;

  // Handle "LASTNAME, Firstname Middle" format
  if (name.includes(',')) {
    const parts = name.split(',');
    const lastName = parts[0].trim().toUpperCase();
    return lastName || null;
  }

  // Handle "Firstname Middle LASTNAME" format - take the last word as surname
  const parts = name.split(/\s+/).filter(p => p.length > 0);
  if (parts.length === 0) return null;
  
  // Last word is typically the surname in Filipino naming convention
  const lastName = parts[parts.length - 1].toUpperCase();
  return lastName;
}

function parseDispatcherField(rawDispatcher) {
  if (!rawDispatcher) return [];
  const dispatcher = String(rawDispatcher).trim();
  if (!dispatcher || dispatcher.toUpperCase() === 'N/A') return [];

  // Split by common delimiters for multiple dispatchers
  const delimiters = [' / ', ' & ', ' and ', '; '];
  let parts = [dispatcher];
  
  for (const delimiter of delimiters) {
    const newParts = [];
    for (const part of parts) {
      newParts.push(...part.split(delimiter));
    }
    parts = newParts;
  }

  // Clean up each part
  return parts
    .map(p => p.trim())
    .filter(p => p.length > 0 && p.toUpperCase() !== 'N/A');
}

function normalizeDispatcherName(rawName) {
  const lastName = extractLastName(rawName);
  if (!lastName) return null;
  
  // Check if this last name matches an official dispatcher
  const officialFullName = OFFICIAL_DISPATCHER_MAP.get(lastName);
  if (!officialFullName) {
    // Not in official list - flag for review
    return {
      key: lastName,
      displayName: String(rawName).trim(),
      lastName: lastName,
      isOfficial: false,
      isMatched: false,
    };
  }
  
  // Matched to official dispatcher - use official full name for display
  return {
    key: lastName,
    displayName: officialFullName,
    lastName: lastName,
    isOfficial: true,
    isMatched: true,
  };
}

export default function Dispatchers({ darkMode, onToggleTheme, onToggleSidebar }) {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [unmatchedNames, setUnmatchedNames] = useState(new Set());
  const confettiTriggeredRef = useRef(false);
  const [confettiActive, setConfettiActive] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduceMotion(mediaQuery.matches);
    const handler = (e) => setReduceMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const data = await fetchIncidentRows();
        if (!cancelled) {
          setRows(data);
          setLoading(false);
        }
      } catch (err) {
        console.error('Error loading dispatcher data:', err);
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

  const dispatcherStats = useMemo(() => {
    if (!rows.length) return [];

    const dispatcherMap = new Map();
    const unmatched = new Set();

    rows.forEach((row) => {
      const rawDispatcher = String(row.Dispatcher || '').trim();
      if (!rawDispatcher || rawDispatcher.toUpperCase() === 'N/A') return;

      // Parse multiple dispatchers from the field
      const dispatcherEntries = parseDispatcherField(rawDispatcher);
      if (dispatcherEntries.length === 0) return;

      // Normalize each dispatcher and deduplicate by last name within this incident
      const normalizedEntries = [];
      const seenLastNames = new Set();
      
      for (const entry of dispatcherEntries) {
        const normalized = normalizeDispatcherName(entry);
        if (normalized && !seenLastNames.has(normalized.key)) {
          seenLastNames.add(normalized.key);
          normalizedEntries.push(normalized);
          
          // Track unmatched names for review
          if (!normalized.isMatched) {
            unmatched.add(normalized.displayName);
          }
        }
      }

      if (normalizedEntries.length === 0) return;

      // Calculate handling times for this incident
      const dispatchTime = getElapsedSeconds(row, 'Notification Time', 'Dispatch Time');
      const runTime = getElapsedSeconds(row, 'Dispatch Time', 'Run Time');
      const sceneTime = getElapsedSeconds(row, 'Run Time', 'Scene Time');
      const facilityTime = getElapsedSeconds(row, 'Scene Time', 'Arrival to Facility');
      const baseTime = getElapsedSeconds(row, 'Proceeding Back to Base', 'Arrival to Base');

      const totalHandling = [dispatchTime, runTime, sceneTime, facilityTime, baseTime]
        .filter((t) => t !== null)
        .reduce((sum, t) => sum + t, 0);

      // Allocate this incident to each normalized dispatcher
      for (const normalized of normalizedEntries) {
        // Skip excluded dispatchers
        if (EXCLUDED_DISPATCHERS.has(normalized.lastName)) continue;
        
        // Skip non-official dispatchers (only count official 16)
        if (!normalized.isOfficial) continue;

        const existing = dispatcherMap.get(normalized.key) || {
          key: normalized.key,
          displayName: normalized.displayName,
          lastName: normalized.lastName,
          totalRuns: 0,
          totalHandlingSeconds: 0,
          handlingCount: 0,
          dispatchTimes: [],
          runTimes: [],
          sceneTimes: [],
          facilityTimes: [],
          baseTimes: [],
          incidentTypes: new Set(),
          barangays: new Set(),
          priorities: new Set(),
        };

        // Update display name if we have a better one (full name vs just surname)
        if (normalized.displayName !== normalized.lastName && existing.displayName === existing.lastName) {
          existing.displayName = normalized.displayName;
        }

        existing.totalRuns += 1;
        if (totalHandling > 0) {
          existing.totalHandlingSeconds += totalHandling;
          existing.handlingCount += 1;
        }
        if (dispatchTime !== null) existing.dispatchTimes.push(dispatchTime);
        if (runTime !== null) existing.runTimes.push(runTime);
        if (sceneTime !== null) existing.sceneTimes.push(sceneTime);
        if (facilityTime !== null) existing.facilityTimes.push(facilityTime);
        if (baseTime !== null) existing.baseTimes.push(baseTime);

        const incidentType = String(row['Type of Incident'] || '').trim();
        if (incidentType) existing.incidentTypes.add(incidentType);

        const barangay = String(row.Barangay || '').trim();
        if (barangay) existing.barangays.add(barangay);

        const priority = String(row.Priority || '').trim();
        if (priority) existing.priorities.add(priority);

        dispatcherMap.set(normalized.key, existing);
      }
    });

    // Ensure all 16 official dispatchers exist in the map (even with 0 runs)
    OFFICIAL_DISPATCHERS.forEach((official) => {
      if (!dispatcherMap.has(official.lastName) && !EXCLUDED_DISPATCHERS.has(official.lastName)) {
        dispatcherMap.set(official.lastName, {
          key: official.lastName,
          displayName: official.fullName,
          lastName: official.lastName,
          totalRuns: 0,
          totalHandlingSeconds: 0,
          handlingCount: 0,
          dispatchTimes: [],
          runTimes: [],
          sceneTimes: [],
          facilityTimes: [],
          baseTimes: [],
          incidentTypes: new Set(),
          barangays: new Set(),
          priorities: new Set(),
        });
      }
    });

    const stats = Array.from(dispatcherMap.values()).map((d) => {
      const avgHandling = d.handlingCount ? d.totalHandlingSeconds / d.handlingCount : 0;
      const avgDispatch = d.dispatchTimes.length ? d.dispatchTimes.reduce((a, b) => a + b, 0) / d.dispatchTimes.length : 0;
      const avgRun = d.runTimes.length ? d.runTimes.reduce((a, b) => a + b, 0) / d.runTimes.length : 0;
      const avgScene = d.sceneTimes.length ? d.sceneTimes.reduce((a, b) => a + b, 0) / d.sceneTimes.length : 0;
      const avgFacility = d.facilityTimes.length ? d.facilityTimes.reduce((a, b) => a + b, 0) / d.facilityTimes.length : 0;
      const avgBase = d.baseTimes.length ? d.baseTimes.reduce((a, b) => a + b, 0) / d.baseTimes.length : 0;

      const designation = getDesignation(d.displayName);

      return {
        key: d.key,
        name: d.displayName,
        lastName: d.lastName,
        designation: designation.label,
        designationColor: designation.color,
        designationIcon: designation.icon,
        totalRuns: d.totalRuns,
        avgHandlingSeconds: avgHandling,
        avgHandling: formatDuration(avgHandling),
        avgDispatch: formatDuration(avgDispatch),
        avgRun: formatDuration(avgRun),
        avgScene: formatDuration(avgScene),
        avgFacility: formatDuration(avgFacility),
        avgBase: formatDuration(avgBase),
        incidentTypesCount: d.incidentTypes.size,
        barangaysCount: d.barangays.size,
        prioritiesCount: d.priorities.size,
        initials: getInitials(d.displayName),
      };
    });

    // Update unmatched names for review
    setUnmatchedNames(unmatched);

    return stats.sort((a, b) => b.totalRuns - a.totalRuns);
  }, [rows]);

  const top3 = useMemo(() => dispatcherStats.slice(0, 3), [dispatcherStats]);

  // Trigger confetti celebration once per Dispatchers tab visit once podium data is ready.
  useEffect(() => {
    if (!loading && !reduceMotion && top3.length > 0 && !confettiTriggeredRef.current) {
      confettiTriggeredRef.current = true;
      setConfettiActive(true);
    }
  }, [loading, reduceMotion, top3.length]);

  const totalDispatchers = dispatcherStats.length;
  const totalRunsAll = dispatcherStats.reduce((sum, d) => sum + d.totalRuns, 0);
  const avgRunsPerDispatcher = totalDispatchers ? Math.round(totalRunsAll / totalDispatchers) : 0;
  const overallAvgHandling = dispatcherStats.filter(d => d.avgHandlingSeconds > 0).length
    ? dispatcherStats.filter(d => d.avgHandlingSeconds > 0).reduce((sum, d) => sum + d.avgHandlingSeconds, 0) / dispatcherStats.filter(d => d.avgHandlingSeconds > 0).length
    : 0;

  const [sortConfig, setSortConfig] = useState({ key: 'totalRuns', direction: 'desc' });
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDesignation, setFilterDesignation] = useState('all');

  const handleSort = (key) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === 'desc' ? 'asc' : 'desc',
    }));
  };

  const sortedAndFilteredStats = useMemo(() => {
    let result = [...dispatcherStats];

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(
        (d) => d.name.toLowerCase().includes(term) || d.designation.toLowerCase().includes(term)
      );
    }

    if (filterDesignation !== 'all') {
      result = result.filter((d) => d.designation === filterDesignation);
    }

    result.sort((a, b) => {
      const aVal = a[sortConfig.key];
      const bVal = b[sortConfig.key];
      if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });

    return result;
  }, [dispatcherStats, sortConfig, searchTerm, filterDesignation]);

  const designations = useMemo(
    () => [...new Set(dispatcherStats.map((d) => d.designation))].sort(),
    [dispatcherStats]
  );

  if (loading) {
    return (
      <div className="container dispatchers-page">
        <PageHeader
          title="Dispatchers"
          subtitle="Loading dispatcher performance data…"
          onToggleSidebar={onToggleSidebar}
        >
          <button
            type="button"
            className="reports-action reports-action-secondary reports-theme-button"
            onClick={onToggleTheme}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            <i className={`fa-solid ${darkMode ? 'fa-sun' : 'fa-moon'}`} aria-hidden="true" />
          </button>
        </PageHeader>
        <div className="dispatchers-state" role="status" aria-label="Loading dispatcher data">
          <SkeletonNotice>Loading dispatcher performance metrics</SkeletonNotice>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container dispatchers-page">
        <PageHeader
          title="Dispatchers"
          subtitle="Failed to load dispatcher data"
          onToggleSidebar={onToggleSidebar}
        >
          <button
            type="button"
            className="reports-action reports-action-secondary reports-theme-button"
            onClick={onToggleTheme}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            <i className={`fa-solid ${darkMode ? 'fa-sun' : 'fa-moon'}`} aria-hidden="true" />
          </button>
        </PageHeader>
        <div className="dispatchers-error" role="alert">
          <i className="fa-solid fa-triangle-exclamation" aria-hidden="true" />
          Failed to load dispatcher data: {error.message}
        </div>
      </div>
    );
  }

  if (!dispatcherStats.length) {
    return (
      <div className="container dispatchers-page">
        <PageHeader
          title="Dispatchers"
          subtitle="No dispatcher data available"
          onToggleSidebar={onToggleSidebar}
        >
          <button
            type="button"
            className="reports-action reports-action-secondary reports-theme-button"
            onClick={onToggleTheme}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            <i className={`fa-solid ${darkMode ? 'fa-sun' : 'fa-moon'}`} aria-hidden="true" />
          </button>
        </PageHeader>
        <div className="dispatchers-state" role="status">
          <i className="fa-solid fa-headset" aria-hidden="true" />
          <h3>No dispatcher records found</h3>
          <p>Check back when incident data includes dispatcher assignments.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container dispatchers-page">
      <PageHeader
        title="Dispatchers"
        subtitle={`${totalDispatchers} dispatcher${totalDispatchers !== 1 ? 's' : ''} • ${totalRunsAll} total runs • Avg ${avgRunsPerDispatcher} runs each`}
        onToggleSidebar={onToggleSidebar}
      >
        <button
          type="button"
          className="reports-action reports-action-secondary reports-theme-button"
          onClick={onToggleTheme}
          aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          <i className={`fa-solid ${darkMode ? 'fa-sun' : 'fa-moon'}`} aria-hidden="true" />
        </button>
      </PageHeader>

      {/* Unmatched Names Review Banner */}
      {unmatchedNames.size > 0 && (
        <div className="dispatchers-review-banner" role="status">
          <i className="fa-solid fa-circle-exclamation" aria-hidden="true" />
          <span>
            <strong>{unmatchedNames.size}</strong> dispatcher name variation(s) could not be matched to the official roster:
            {' '}
            {Array.from(unmatchedNames).slice(0, 5).join(', ')}
            {unmatchedNames.size > 5 ? ` and ${unmatchedNames.size - 5} more` : ''}
          </span>
        </div>
      )}

      {/* Section 1: Dispatcher Performance Overview */}
      <section className="dispatchers-overview" aria-labelledby="overview-heading">
        <h2 id="overview-heading" className="section-title">Performance Overview</h2>
        <div className="metrics-grid">
          <div className="metric-card">
            <div className="metric-label">Total Dispatchers</div>
            <div className="metric-value">{totalDispatchers}</div>
          </div>
          <div className="metric-card">
            <div className="metric-label">Total Runs Dispatched</div>
            <div className="metric-value">{totalRunsAll.toLocaleString()}</div>
          </div>
          <div className="metric-card">
            <div className="metric-label">Avg Runs per Dispatcher</div>
            <div className="metric-value">{avgRunsPerDispatcher}</div>
          </div>
          <div className="metric-card">
            <div className="metric-label">Overall Avg Handling Time</div>
            <div className="metric-value">{formatDuration(overallAvgHandling)}</div>
          </div>
        </div>
      </section>

      {/* Section 2: Top 3 Dispatcher Leaderboard (Podium) */}
      <section className="dispatchers-podium" aria-labelledby="podium-heading">
        <div className="podium-section-header">
          <h2 id="podium-heading" className="section-title">Top 3 Dispatcher Leaderboard</h2>
          <span className="podium-section-badge">
            <i className="fa-solid fa-trophy" aria-hidden="true" />
            Ranked by total runs dispatched
          </span>
        </div>

        <div className="podium-stage">
          {confettiActive && !reduceMotion && top3.length > 0 && (
            <PodiumConfetti onComplete={() => setConfettiActive(false)} />
          )}

          {top3.length === 0 ? (
            <div className="podium-empty">
              <i className="fa-solid fa-trophy" aria-hidden="true" />
              <p>No dispatcher data available for leaderboard</p>
            </div>
          ) : (
            <div className="podium-container">
              {[
                { rank: 2, item: top3[1], label: '2nd Place', tier: 'silver' },
                { rank: 1, item: top3[0], label: '1st Place', tier: 'gold' },
                { rank: 3, item: top3[2], label: '3rd Place', tier: 'bronze' },
              ].map(({ rank, item, label, tier }) => {
                if (!item) return null;
                const medal = getMedal(rank);
                return (
                  <article
                    key={item.key}
                    className={`podium-place place-${rank} tier-${tier}`}
                    aria-label={`${item.name}, ${label}`}
                  >
                    <div className="podium-card">
                      <div className="podium-card-top">
                        <span className={`podium-rank-pill tier-${tier}`}>
                          <i
                            className={rank === 1 ? 'fa-solid fa-crown' : medal.icon}
                            aria-hidden="true"
                          />
                          {label}
                        </span>
                      </div>

                      <div
                        className={`podium-avatar ${rank === 1 ? 'large' : ''}`}
                        style={{ backgroundColor: item.designationColor }}
                      >
                        {item.initials}
                      </div>

                      <div className="podium-info">
                        <h3 className="podium-name">{item.name}</h3>
                        <span
                          className="podium-designation"
                          style={{ backgroundColor: item.designationColor }}
                        >
                          <i className={item.designationIcon} aria-hidden="true" />
                          {item.designation}
                        </span>
                      </div>

                      <div className="podium-stats">
                        <div className="podium-stat">
                          <span className="podium-stat-value">{item.totalRuns.toLocaleString()}</span>
                          <span className="podium-stat-label">Total Runs</span>
                        </div>
                        <div className="podium-stat">
                          <span className="podium-stat-value">{item.avgHandling}</span>
                          <span className="podium-stat-label">Avg Handling</span>
                        </div>
                        <div className="podium-stat">
                          <span className="podium-stat-value">{item.avgDispatch}</span>
                          <span className="podium-stat-label">Avg Dispatch</span>
                        </div>
                        <div className="podium-stat">
                          <span className="podium-stat-value">{item.barangaysCount}</span>
                          <span className="podium-stat-label">Brgys Covered</span>
                        </div>
                      </div>
                    </div>

                    <div className={`podium-pedestal place-${rank}-base`} aria-hidden="true">
                      <span className="podium-pedestal-rank">#{rank}</span>
                      <span className="podium-pedestal-label">{label}</span>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Section 3: Dispatcher Statistics Table */}
      <section className="dispatchers-table-section" aria-labelledby="table-heading">
        <div className="table-section-header">
          <h2 id="table-heading" className="section-title">Dispatcher Statistics</h2>
          <div className="table-controls">
            <div className="filter-group">
              <label htmlFor="dispatcher-search" className="filter-card-label">
                <i className="fa-solid fa-magnifying-glass" aria-hidden="true" />
                Search
              </label>
              <input
                type="search"
                id="dispatcher-search"
                className="form-control"
                placeholder="Search by name or designation..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                aria-label="Search dispatchers"
              />
            </div>
            <div className="filter-group">
              <label htmlFor="designation-filter" className="filter-card-label">
                <i className="fa-solid fa-filter" aria-hidden="true" />
                Designation
              </label>
              <select
                id="designation-filter"
                className="form-control filter-select"
                value={filterDesignation}
                onChange={(e) => setFilterDesignation(e.target.value)}
                aria-label="Filter by designation"
              >
                <option value="all">All Designations</option>
                {designations.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="reports-table-card">
          <div className="reports-table-wrap">
            <table className="reports-data-table" role="grid">
              <thead>
                <tr>
                  <th scope="col" onClick={() => handleSort('rank')} style={{ cursor: 'pointer' }}>
                    Rank
                    {sortConfig.key === 'rank' && (
                      <i className={`fa-solid ${sortConfig.direction === 'asc' ? 'fa-arrow-up' : 'fa-arrow-down'}`} aria-hidden="true" />
                    )}
                  </th>
                  <th scope="col">Profile</th>
                  <th scope="col" onClick={() => handleSort('name')} style={{ cursor: 'pointer' }}>
                    Name
                    {sortConfig.key === 'name' && (
                      <i className={`fa-solid ${sortConfig.direction === 'asc' ? 'fa-arrow-up' : 'fa-arrow-down'}`} aria-hidden="true" />
                    )}
                  </th>
                  <th scope="col" onClick={() => handleSort('designation')} style={{ cursor: 'pointer' }}>
                    Designation
                    {sortConfig.key === 'designation' && (
                      <i className={`fa-solid ${sortConfig.direction === 'asc' ? 'fa-arrow-up' : 'fa-arrow-down'}`} aria-hidden="true" />
                    )}
                  </th>
                  <th scope="col" onClick={() => handleSort('totalRuns')} style={{ cursor: 'pointer' }}>
                    Total Runs
                    {sortConfig.key === 'totalRuns' && (
                      <i className={`fa-solid ${sortConfig.direction === 'asc' ? 'fa-arrow-up' : 'fa-arrow-down'}`} aria-hidden="true" />
                    )}
                  </th>
                  <th scope="col" onClick={() => handleSort('avgHandlingSeconds')} style={{ cursor: 'pointer' }}>
                    Avg Handling Time
                    {sortConfig.key === 'avgHandlingSeconds' && (
                      <i className={`fa-solid ${sortConfig.direction === 'asc' ? 'fa-arrow-up' : 'fa-arrow-down'}`} aria-hidden="true" />
                    )}
                  </th>
                  <th scope="col">Avg Dispatch</th>
                  <th scope="col">Avg Run</th>
                  <th scope="col">Avg Scene</th>
                  <th scope="col">Avg Facility</th>
                  <th scope="col">Avg Base Return</th>
                  <th scope="col">Incident Types</th>
                  <th scope="col">Barangays Covered</th>
                </tr>
              </thead>
              <tbody>
                {sortedAndFilteredStats.map((dispatcher, index) => (
                  <tr key={dispatcher.key}>
                    <td className="reports-rank-cell">
                      {index < 3 ? (
                        <i className={getMedal(index + 1).icon} style={{ color: getMedal(index + 1).color }} aria-label={`${getMedal(index + 1).label} medal`} />
                      ) : (
                        <span className="rank-number">#{index + 1}</span>
                      )}
                    </td>
                    <td>
                      <div className="dispatcher-profile">
                        <div className="dispatcher-avatar" style={{ backgroundColor: dispatcher.designationColor }}>
                          {dispatcher.initials}
                        </div>
                      </div>
                    </td>
                    <td className="dispatcher-name-cell">
                      <strong>{dispatcher.name}</strong>
                    </td>
                    <td>
                      <span className="dispatcher-designation-badge" style={{ backgroundColor: dispatcher.designationColor }}>
                        <i className={dispatcher.designationIcon} aria-hidden="true" />
                        {dispatcher.designation}
                      </span>
                    </td>
                    <td className="reports-numeric-cell">{dispatcher.totalRuns.toLocaleString()}</td>
                    <td className="reports-time-cell">{dispatcher.avgHandling}</td>
                    <td className="reports-time-cell">{dispatcher.avgDispatch}</td>
                    <td className="reports-time-cell">{dispatcher.avgRun}</td>
                    <td className="reports-time-cell">{dispatcher.avgScene}</td>
                    <td className="reports-time-cell">{dispatcher.avgFacility}</td>
                    <td className="reports-time-cell">{dispatcher.avgBase}</td>
                    <td className="reports-numeric-cell">{dispatcher.incidentTypesCount}</td>
                    <td className="reports-numeric-cell">{dispatcher.barangaysCount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="reports-pagination">
            <p>
              Showing <strong>{sortedAndFilteredStats.length}</strong> of <strong>{dispatcherStats.length}</strong> dispatchers
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

// One-shot confetti celebration rendered once per Dispatchers tab visit.
function PodiumConfetti({ onComplete }) {
  const canvasRef = useRef(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    const container = canvas.parentElement;
    if (!ctx || !container) return undefined;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width));
      canvas.height = Math.max(1, Math.floor(rect.height));
    };
    resize();
    window.addEventListener('resize', resize);

    const colors = [
      '#fbbf24',
      '#f59e0b',
      '#3b82f6',
      '#60a5fa',
      '#10b981',
      '#ec4899',
      '#8b5cf6',
      '#ef4444',
    ];
    const origins = [0.22, 0.5, 0.78];
    const particles = [];

    origins.forEach((originX, groupIdx) => {
      const count = groupIdx === 1 ? 48 : 30;
      const originY = groupIdx === 1 ? 0.24 : 0.34;
      for (let i = 0; i < count; i += 1) {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.9;
        const speed = Math.random() * 6.5 + 3.2;
        particles.push({
          x: canvas.width * originX + (Math.random() - 0.5) * 28,
          y: canvas.height * originY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.5,
          w: Math.random() * 7 + 4,
          h: Math.random() * 5 + 3,
          color: colors[Math.floor(Math.random() * colors.length)],
          rotation: Math.random() * 360,
          rotationSpeed: (Math.random() - 0.5) * 320,
          opacity: 1,
          gravity: 11,
          drag: 0.985,
          shape: Math.random() > 0.35 ? 'rect' : 'circle',
        });
      }
    });

    let rafId = null;
    let startTime = null;
    let lastTime = null;

    const animate = (time) => {
      if (startTime === null) {
        startTime = time;
        lastTime = time;
      }
      const dt = Math.min(0.05, (time - lastTime) / 1000);
      lastTime = time;
      const elapsed = time - startTime;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      let aliveCount = 0;
      for (const p of particles) {
        p.vx *= p.drag;
        p.vy = p.vy * p.drag + p.gravity * dt;
        p.x += p.vx * dt * 52;
        p.y += p.vy * dt * 52;
        p.rotation += p.rotationSpeed * dt;

        if (elapsed > 1800) {
          p.opacity = Math.max(0, p.opacity - dt * 0.9);
        }

        if (p.opacity > 0.02 && p.y < canvas.height + 24) {
          aliveCount += 1;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rotation * Math.PI) / 180);
          ctx.globalAlpha = p.opacity;
          ctx.fillStyle = p.color;

          if (p.shape === 'rect') {
            ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, p.w / 2.2, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.restore();
        }
      }

      if (aliveCount > 0 && elapsed < 3400) {
        rafId = requestAnimationFrame(animate);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        onCompleteRef.current?.();
      }
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="confetti-burst-canvas"
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 12,
      }}
    />
  );
}