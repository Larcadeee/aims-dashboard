import { useEffect, useState } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';

import Sidebar from './components/Sidebar.jsx';

import Dashboard from './pages/Dashboard.jsx';
import Resource from './pages/Resource.jsx';
import Report from './pages/Report.jsx';
import Weather from './pages/Weather.jsx';
import News from './pages/News.jsx';
import CustomPage from './pages/CustomPage.jsx';
import Dispatchers from './pages/Dispatchers.jsx';

export default function App() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem('cdrrmd-theme') === 'dark'
  );
  const location = useLocation();
  const isResourcePage = location.pathname === '/resource';
  const isReportsPage = location.pathname === '/report';
  const isUpdatesPage = location.pathname === '/news';
  const isCustomPage = location.pathname === '/custom';
  const isDispatchersPage = location.pathname === '/dispatchers';
  // Full-bleed pages draw a map behind the floating panels.
  const isFullBleed = location.pathname === '/' || location.pathname === '/weather' || isResourcePage;

  const toggle = () => {
    if (window.innerWidth <= 1024) {
      setMobileOpen((o) => !o);
    } else {
      setCollapsed((c) => !c);
    }
  };

  // Alias so either `toggle` or `handleToggleSidebar` works
  const handleToggleSidebar = toggle;

  // Close mobile sidebar when navigating between pages
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    localStorage.setItem('cdrrmd-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  // Reflect sidebar state on the app container and resize Plotly charts
  useEffect(() => {
    const el = document.querySelector('.app-container');
    if (el) {
      el.classList.toggle('sidebar-open', !collapsed);
    }
    const timer = setTimeout(() => {
      window.dispatchEvent(new Event('resize'));
    }, 280);
    return () => clearTimeout(timer);
  }, [collapsed]);

  return (
    <div
      className={`app-container ${collapsed ? 'sidebar-collapsed' : ''} ${
        mobileOpen ? 'sidebar-mobile-open' : ''
      } ${isFullBleed ? 'main-dashboard-active' : ''} ${
        darkMode ? 'theme-dark' : ''
      } ${isResourcePage ? 'resource-page-active' : ''} ${
        isReportsPage ? 'reports-page-active' : ''
      } ${isUpdatesPage ? 'updates-page-active' : ''} ${
        isCustomPage ? 'custom-page-active' : ''} ${
        isDispatchersPage ? 'dispatchers-page-active' : ''}`}
    >
      {mobileOpen && (
        <div
          className="sidebar-backdrop"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <Sidebar
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        onToggleCollapse={() => setCollapsed((c) => !c)}
        onCloseMobile={() => setMobileOpen(false)}
        onClose={() => setCollapsed(true)}
      />

      <main className="main-content">
        <div className="route-transition" key={location.pathname}>
          <Routes>
            <Route
              path="/"
              element={
                <Dashboard
                  darkMode={darkMode}
                  onToggleTheme={() => setDarkMode((value) => !value)}
                />
              }
            />
            <Route
              path="/resource"
              element={
                <Resource
                  darkMode={darkMode}
                  onToggleSidebar={toggle}
                  onToggleTheme={() => setDarkMode((value) => !value)}
                />
              }
            />
            <Route
              path="/report"
              element={
                <Report
                  darkMode={darkMode}
                  onToggleSidebar={toggle}
                  onToggleTheme={() => setDarkMode((value) => !value)}
                />
              }
            />
            <Route
              path="/weather"
              element={
                <Weather
                  darkMode={darkMode}
                  onToggleTheme={() => setDarkMode((value) => !value)}
                />
              }
            />
            <Route
              path="/news"
              element={
                <News
                  darkMode={darkMode}
                  onToggleSidebar={toggle}
                  onToggleTheme={() => setDarkMode((value) => !value)}
                />
              }
            />
            <Route
              path="/custom"
              element={
                <CustomPage
                  darkMode={darkMode}
                  onToggleSidebar={toggle}
                  onToggleTheme={() => setDarkMode((value) => !value)}
                />
              }
            />
            <Route
              path="/dispatchers"
              element={
                <Dispatchers
                  darkMode={darkMode}
                  onToggleSidebar={toggle}
                  onToggleTheme={() => setDarkMode((value) => !value)}
                />
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </main>


    </div>
  );
}