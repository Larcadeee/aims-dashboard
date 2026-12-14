import { Clock } from 'lucide-react';

export default function TimeMetricsPanel({
  metrics,
  loading,
  isOpen,
  onToggle,
}) {
  return (
    <aside
      className={`live-time-panel-slot${isOpen ? ' is-open' : ''}`}
      aria-label="Supplementary time metrics"
      data-section="time-metrics-panel"
    >
      <button
        type="button"
        className="live-time-toggle app-card"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls="live-time-metrics-body"
        aria-label={isOpen ? 'Collapse time metrics panel' : 'Expand time metrics panel'}
        title={isOpen ? 'Collapse Time Metrics' : 'Show Time Metrics'}
      >
        <Clock size={20} strokeWidth={2} aria-hidden="true" />
      </button>

      <div
        id="live-time-metrics-body"
        className="live-time-panel-body app-card"
        aria-hidden={!isOpen}
      >
        <div className="live-time-cards-grid">
          {metrics.map((metric, index) => {
            const isSummary = index === metrics.length - 1;
            return (
              <div
                key={metric.label}
                className={`live-time-card ${isSummary ? 'is-summary' : ''}`}
              >
                <div className="live-time-card-label">{metric.label}</div>
                <div className="live-time-card-value">
                  {loading ? (
                    <span className="soft-skeleton-line soft-skeleton-value" />
                  ) : (
                    metric.value
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
