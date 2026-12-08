import { useEffect, useMemo, useState } from 'react';

import PageHeader from '../components/PageHeader.jsx';
import { SkeletonCard, SkeletonNotice } from '../components/Skeletons.jsx';
import { fetchIncidentRows } from '../data/incidents.js';

const FB_PAGE_ID = '1424151444262464';
const FB_ACCESS_TOKEN =
  'EAATZAeMV0gKABSD2TSdAbYEmuMZBzwLaBSMN4D1i2JZA12LVzoIHpCvTMKzxOo7J0LZB6gZApT2WBxbuv38fFkK55TTEo1t2gZCBfLFi0h6mJNkVG7V0QC48VZB53kZAegTCusdFVjHHRS5ACk9NnW5rdin42BVP0BlDJmYXlKBCY86ZBBdRvrw4pfCRC1G7XBLBinTPsqZBjF';
const NEWS_API_URL = `https://graph.facebook.com/v19.0/${FB_PAGE_ID}/posts?fields=message,created_time,full_picture,permalink_url,story&limit=6&access_token=${FB_ACCESS_TOKEN}`;

function parseFbTimestamp(ts) {
  if (!ts) return null;
  const d = new Date(ts);
  return isNaN(d.getTime()) ? null : d;
}

function formatRelative(date) {
  if (!date) return '';
  const now = new Date();
  const diffMs = now - date;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return date.toLocaleDateString('en-PH', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function extractPlainText(html) {
  if (!html) return '';
  const div = document.createElement('div');
  div.innerHTML = html;
  return div.textContent || div.innerText || '';
}

export default function News({ darkMode, onToggleTheme, onToggleSidebar }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const res = await fetch(NEWS_API_URL);
        if (!res.ok) {
          throw new Error(`Facebook API request failed (${res.status}).`);
        }
        const json = await res.json();
        if (json.error) {
          throw new Error(json.error.message || 'Unable to load news.');
        }
        const data = json.data || [];
        if (!cancelled) {
          setPosts(data);
          setLoading(false);
        }
      } catch (err) {
        console.error('Error loading updates:', err);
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

  const newsItems = useMemo(() => {
    return posts
      .map((post) => {
        const created = parseFbTimestamp(post.created_time);
        if (!created) return null;
        const message = extractPlainText(post.message || post.story || '');
        if (!message.trim()) return null;
        return {
          id: post.id,
          message: message.trim(),
          created,
          image: post.full_picture || null,
          link: post.permalink_url || null,
        };
      })
      .filter(Boolean)
      .sort((a, b) => b.created - a.created);
  }, [posts]);

  const latest = newsItems[0] || null;
  const gridItems = newsItems.slice(1, 5);

  return (
    <div className="container updates-page">
      <PageHeader
        title="Updates"
        subtitle={
          loading
            ? 'Loading advisories…'
            : error
            ? 'Updates unavailable'
            : `${newsItems.length} advisory${newsItems.length !== 1 ? 's' : ''} loaded`
        }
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

      {error && (
        <div className="updates-error" role="alert">
          <i className="fa-solid fa-triangle-exclamation" aria-hidden="true" />
          Failed to load updates: {error.message}
        </div>
      )}

      {loading ? (
        <div className="updates-state" role="status" aria-label="Loading updates">
          <SkeletonNotice>Loading advisories from CDRRMD Facebook page</SkeletonNotice>
        </div>
      ) : newsItems.length === 0 ? (
        <div className="updates-state" role="status">
          <i className="fa-solid fa-newspaper" aria-hidden="true" />
          <h3>No updates available</h3>
          <p>Check back later for new advisories from CDRRMD.</p>
        </div>
      ) : (
        <>
          <section className="news-featured-card" aria-labelledby="latest-heading">
            <div className="news-featured-image-wrapper">
              {latest.image ? (
                <a
                  href={latest.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="news-featured-image-link"
                  aria-label={`Read full post: ${latest.message.slice(0, 80)}...`}
                >
                  <img
                    src={latest.image}
                    alt=""
                    className="news-featured-image"
                    loading="eager"
                  />
                </a>
              ) : (
                <div className="news-featured-placeholder" aria-hidden="true">
                  <i className="fa-solid fa-newspaper" />
                </div>
              )}
            </div>
            <div className="news-featured-content">
              <h2 id="latest-heading" className="news-latest-title">
                Latest Advisory
              </h2>
              <p className="news-latest-meta">
                <time dateTime={latest.created.toISOString()}>
                  Posted {formatRelative(latest.created)}
                </time>
              </p>
              <p className="news-latest-text">{latest.message}</p>
              {latest.link && (
                <a
                  href={latest.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="news-read-more"
                >
                  Read full post <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" />
                </a>
              )}
            </div>
          </section>

          {gridItems.length > 0 && (
            <section className="news-archive-section" aria-labelledby="archive-heading">
              <div className="news-section-header">
                <h3 id="archive-heading" className="news-section-heading">Previous Advisories</h3>
              </div>
              <div className="news-grid" role="list">
                {gridItems.map((item) => (
                  <article key={item.id} className="news-grid-card" role="listitem">
                    <div className="news-grid-card-image-wrapper">
                      {item.image ? (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="news-grid-card-image-link"
                          aria-label={`Read full post: ${item.message.slice(0, 80)}...`}
                        >
                          <img
                            src={item.image}
                            alt=""
                            className="news-grid-card-img"
                            loading="lazy"
                          />
                        </a>
                      ) : (
                        <div className="news-grid-card-placeholder" aria-hidden="true">
                          <i className="fa-solid fa-file-lines" />
                        </div>
                      )}
                    </div>
                    <div className="news-grid-card-body">
                      <time
                        className="news-grid-card-date"
                        dateTime={item.created.toISOString()}
                      >
                        {formatRelative(item.created)}
                      </time>
                      <h4 className="news-grid-card-title">{item.message.slice(0, 120)}</h4>
                      {item.link && (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="news-grid-card-link"
                        >
                          View post <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}