import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  downloadPdfBytes,
  formatReportDateRange,
  generateLogbookPdfBytes,
} from '../utils/reportPdf.js';
import { parseIncidentDate } from '../utils/time.js';

function getChronologicalTimestamp(row) {
  const datePart =
    parseIncidentDate(row['Date']) || parseIncidentDate(row['Timestamp']);
  const baseMs = datePart ? datePart.getTime() : 0;

  const rawTime = String(row['Notification Time'] || '').trim();
  const match = rawTime.match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM)?$/i);
  if (!match) return baseMs;

  let hours = Number(match[1]);
  const minutes = Number(match[2]);
  const seconds = Number(match[3] || 0);
  const meridiem = match[4]?.toUpperCase();
  if (meridiem === 'PM' && hours < 12) hours += 12;
  if (meridiem === 'AM' && hours === 12) hours = 0;

  return baseMs + (hours * 3600 + minutes * 60 + seconds) * 1000;
}

export default function ReportPdfModal({
  open,
  onClose,
  rows,
  dateVal,
  incoming,
  setIncoming,
  outgoing,
  setOutgoing,
  shiftLabel,
  setShiftLabel,
  assumedText,
  setAssumedText,
  turnoverText,
  setTurnoverText,
}) {
  const [activeTab, setActiveTab] = useState('parameters');
  const [dateLabelOverride, setDateLabelOverride] = useState('');
  const [sortChronological, setSortChronological] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [previewError, setPreviewError] = useState(null);
  const [pdfUrl, setPdfUrl] = useState(null);
  const [pdfBytes, setPdfBytes] = useState(null);

  const computedDateLabel = useMemo(
    () => formatReportDateRange(dateVal, rows),
    [dateVal, rows]
  );

  // Sync default date label whenever the modal opens or active date filter changes.
  useEffect(() => {
    if (open) {
      setDateLabelOverride(computedDateLabel);
      setActiveTab('parameters');
      setPreviewError(null);
    }
  }, [open, computedDateLabel]);

  // Revoke previous object URLs cleanly to prevent memory leaks.
  useEffect(() => {
    return () => {
      if (pdfUrl) URL.revokeObjectURL(pdfUrl);
    };
  }, [pdfUrl]);

  useEffect(() => {
    if (!open) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  const preparedRows = useMemo(() => {
    if (!sortChronological) return rows;
    return [...rows].sort(
      (a, b) => getChronologicalTimestamp(a) - getChronologicalTimestamp(b)
    );
  }, [rows, sortChronological]);

  const buildPdf = useCallback(async () => {
    setGenerating(true);
    setPreviewError(null);
    try {
      const bytes = await generateLogbookPdfBytes({
        rows: preparedRows,
        dateLabel: dateLabelOverride.trim() || computedDateLabel,
        shiftLabel: shiftLabel.trim() || 'SHIFT',
        assumedText,
        turnoverText,
        incoming,
        outgoing,
      });
      const blob = new Blob([bytes], { type: 'application/pdf' });
      const nextUrl = URL.createObjectURL(blob);
      setPdfBytes(bytes);
      setPdfUrl(nextUrl);
      return { bytes, url: nextUrl };
    } catch (err) {
      console.error('Failed to generate PDF report:', err);
      setPreviewError(
        err instanceof Error ? err.message : 'Unable to generate PDF document.'
      );
      return null;
    } finally {
      setGenerating(false);
    }
  }, [
    preparedRows,
    dateLabelOverride,
    computedDateLabel,
    shiftLabel,
    assumedText,
    turnoverText,
    incoming,
    outgoing,
  ]);

  if (!open) return null;

  const updatePerson = (list, setList, idx, patch) => {
    setList(list.map((p, i) => (i === idx ? { ...p, ...patch } : p)));
  };
  const addPerson = (list, setList) => setList([...list, { name: '', role: '' }]);
  const removePerson = (list, setList, idx) =>
    setList(list.filter((_, i) => i !== idx));

  const handlePreview = async () => {
    const result = await buildPdf();
    if (result) {
      setActiveTab('preview');
    }
  };

  const handleDownload = async () => {
    const result =
      activeTab === 'preview' && pdfBytes ? { bytes: pdfBytes } : await buildPdf();
    if (!result) return;
    const slug = (dateVal || new Date().toISOString().slice(0, 10))
      .replace(/\s+to\s+/g, '_to_')
      .replace(/[^a-zA-Z0-9_-]/g, '');
    downloadPdfBytes(result.bytes, `operations-center-logbook-${slug || 'report'}.pdf`);
  };

  const handleOpenInTab = async () => {
    const result = activeTab === 'preview' && pdfUrl ? { url: pdfUrl } : await buildPdf();
    if (result?.url) {
      window.open(result.url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div
      className="elog-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdf-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="elog-modal-card elog-pdf-modal-card">
        <div className="elog-modal-header">
          <div className="elog-modal-title-group">
            <h3 id="pdf-modal-title">
              <i className="fa-solid fa-file-pdf" style={{ color: '#b51c1d' }} aria-hidden="true" />
              Electronic Logbook PDF Report
            </h3>
            <p>
              Configure shift details and signatories, preview the Legal Landscape
              PDF layout, or download directly.
            </p>
          </div>
          <button
            className="elog-modal-close"
            type="button"
            onClick={onClose}
            aria-label="Close modal"
          >
            <i className="fa-solid fa-xmark" aria-hidden="true" />
          </button>
        </div>

        <div className="elog-pdf-tabs" role="tablist" aria-label="PDF report views">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'parameters'}
            className={`elog-pdf-tab ${activeTab === 'parameters' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('parameters')}
          >
            <i className="fa-solid fa-sliders" aria-hidden="true" />
            Report Parameters
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'preview'}
            className={`elog-pdf-tab ${activeTab === 'preview' ? 'is-active' : ''}`}
            onClick={handlePreview}
          >
            <i className="fa-solid fa-eye" aria-hidden="true" />
            PDF Preview
          </button>
        </div>

        {previewError && (
          <div className="elog-pdf-error" role="alert">
            {previewError}
          </div>
        )}

        {activeTab === 'parameters' ? (
          <div className="elog-modal-body">
            <div className="elog-pdf-meta-grid">
              <div className="elog-field">
                <label htmlFor="pdf-date-label">Report Date Header</label>
                <input
                  id="pdf-date-label"
                  className="form-control"
                  value={dateLabelOverride}
                  onChange={(e) => setDateLabelOverride(e.target.value)}
                  placeholder="e.g. DECEMBER 13-14, 2026"
                />
              </div>
              <div className="elog-field">
                <label htmlFor="pdf-shift-label">Shift Label</label>
                <input
                  id="pdf-shift-label"
                  className="form-control"
                  value={shiftLabel}
                  onChange={(e) => setShiftLabel(e.target.value)}
                  placeholder="e.g. PM SHIFT"
                />
              </div>
              <div className="elog-field">
                <label htmlFor="pdf-assumed-text">Assumed Duties Text</label>
                <input
                  id="pdf-assumed-text"
                  className="form-control"
                  value={assumedText}
                  onChange={(e) => setAssumedText(e.target.value)}
                />
              </div>
            </div>

            <div className="elog-field">
              <label htmlFor="pdf-turnover-text">Turn-over Statement</label>
              <input
                id="pdf-turnover-text"
                className="form-control"
                value={turnoverText}
                onChange={(e) => setTurnoverText(e.target.value)}
              />
            </div>

            <label className="elog-pdf-checkbox">
              <input
                type="checkbox"
                checked={sortChronological}
                onChange={(e) => setSortChronological(e.target.checked)}
              />
              <span>Sort logbook entries chronologically (earliest to latest)</span>
            </label>

            <div className="elog-personnel-columns">
              <PersonnelEditor
                title="Incoming Personnel"
                people={incoming}
                onAdd={() => addPerson(incoming, setIncoming)}
                onRemove={(i) => removePerson(incoming, setIncoming, i)}
                onChange={(i, patch) => updatePerson(incoming, setIncoming, i, patch)}
              />
              <PersonnelEditor
                title="Outgoing Personnel"
                people={outgoing}
                onAdd={() => addPerson(outgoing, setOutgoing)}
                onRemove={(i) => removePerson(outgoing, setOutgoing, i)}
                onChange={(i, patch) => updatePerson(outgoing, setOutgoing, i, patch)}
              />
            </div>
          </div>
        ) : (
          <div className="elog-pdf-preview-body">
            {generating ? (
              <div className="elog-pdf-loading" role="status">
                <span className="spinner" aria-hidden="true" />
                <span>Generating PDF document…</span>
              </div>
            ) : pdfUrl ? (
              <iframe
                className="elog-pdf-iframe"
                title="Operations Center Electronic Logbook PDF Preview"
                src={pdfUrl}
              />
            ) : (
              <div className="elog-pdf-loading">
                <span>Click &ldquo;Refresh Preview&rdquo; to render the PDF.</span>
              </div>
            )}
          </div>
        )}

        <div className="elog-modal-footer">
          <span className="elog-pdf-summary">
            Including <strong>{preparedRows.length.toLocaleString()}</strong> filtered incident record
            {preparedRows.length === 1 ? '' : 's'}
          </span>
          <div className="elog-modal-footer-actions">
            <button
              className="reports-action reports-action-secondary"
              type="button"
              onClick={onClose}
            >
              Close
            </button>
            {activeTab === 'parameters' ? (
              <button
                className="reports-action reports-action-secondary"
                type="button"
                onClick={handlePreview}
                disabled={generating}
              >
                <i className="fa-solid fa-eye" aria-hidden="true" />
                {generating ? 'Rendering…' : 'Preview PDF'}
              </button>
            ) : (
              <>
                <button
                  className="reports-action reports-action-secondary"
                  type="button"
                  onClick={handlePreview}
                  disabled={generating}
                >
                  <i className="fa-solid fa-rotate" aria-hidden="true" />
                  Refresh
                </button>
                <button
                  className="reports-action reports-action-secondary"
                  type="button"
                  onClick={handleOpenInTab}
                  disabled={generating}
                >
                  <i className="fa-solid fa-up-right-from-square" aria-hidden="true" />
                  Open Tab
                </button>
              </>
            )}
            <button
              className="reports-action reports-action-primary"
              type="button"
              onClick={handleDownload}
              disabled={generating || preparedRows.length === 0}
            >
              <i className="fa-solid fa-file-arrow-down" aria-hidden="true" />
              {generating ? 'Generating…' : 'Download PDF'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function PersonnelEditor({ title, people, onAdd, onRemove, onChange }) {
  return (
    <div className="elog-person-block">
      <div className="elog-person-block-header">
        <h4>{title}</h4>
        <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>
          {people.length} listed
        </span>
      </div>

      {people.map((p, i) => (
        <div key={i} className="elog-person-row">
          <input
            className="form-control"
            placeholder="Full Name"
            aria-label={`${title} member ${i + 1} name`}
            value={p.name}
            onChange={(e) => onChange(i, { name: e.target.value })}
          />
          <input
            className="form-control"
            placeholder="Role / Designation"
            aria-label={`${title} member ${i + 1} role`}
            value={p.role}
            onChange={(e) => onChange(i, { role: e.target.value })}
          />
          <button
            type="button"
            className="elog-btn-trash"
            onClick={() => onRemove(i)}
            aria-label={`Remove ${p.name || 'person'}`}
            title="Remove person"
          >
            <i className="fa-solid fa-trash-can" aria-hidden="true" />
          </button>
        </div>
      ))}

      <button type="button" className="elog-btn-add" onClick={onAdd}>
        <i className="fa-solid fa-plus" aria-hidden="true" /> Add Personnel
      </button>
    </div>
  );
}
