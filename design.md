<!DOCTYPE html><html lang="en"><head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Weather — Hazard Map · CDRRMD Butuan</title>
  <script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
  <script id="tailwind-config">/** @type {import('tailwindcss').Config} */
globalThis.tailwind = globalThis.tailwind || {};
globalThis.tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'status-p1': '#DC2626',
        'status-p2': '#B45309',
        'status-ok': '#10B981',
        'status-info': '#3B82F6',
        'status-purple': '#8B5CF6',
        'gender-female': '#EC4899',
        'light-status-ok-text': '#046C4E',
        'light-status-info-text': '#1D4ED8',
        'light-primary': '#B51C1D',
        'light-on-primary': '#FFFFFF',
        'light-primary-container': '#FEE2E2',
        'light-on-primary-container': '#7F1D1D',
        'light-secondary': '#475569',
        'light-on-secondary': '#FFFFFF',
        'light-secondary-container': '#E2E8F0',
        'light-on-secondary-container': '#1E293B',
        'light-tertiary': '#006580',
        'light-on-tertiary': '#FFFFFF',
        'light-tertiary-container': '#E0F2FE',
        'light-on-tertiary-container': '#0C4A6E',
        'light-error': '#BA1A1A',
        'light-on-error': '#FFFFFF',
        'light-error-container': '#FFDAD6',
        'light-on-error-container': '#93000A',
        'light-background': '#F1F5F9',
        'light-on-background': '#0F172A',
        'light-surface': '#FFFFFF',
        'light-surface-dim': '#E2E8F0',
        'light-surface-bright': '#FFFFFF',
        'light-surface-container-lowest': '#FFFFFF',
        'light-surface-container-low': '#F8FAFC',
        'light-surface-container': '#F1F5F9',
        'light-surface-container-high': '#E2E8F0',
        'light-surface-container-highest': '#CBD5E1',
        'light-on-surface': '#0F172A',
        'light-surface-variant': '#E2E8F0',
        'light-on-surface-variant': '#475569',
        'light-outline': '#94A3B8',
        'light-outline-variant': '#CBD5E1',
        'light-inverse-surface': '#0F172A',
        'light-inverse-on-surface': '#F8FAFC',
        'dark-status-ok-text': '#34D399',
        'dark-status-info-text': '#60A5FA',
        'dark-primary': '#EF4444',
        'dark-on-primary': '#1C1C1C',
        'dark-primary-container': '#7F1D1D',
        'dark-on-primary-container': '#FECACA',
        'dark-secondary': '#94A3B8',
        'dark-on-secondary': '#0F172A',
        'dark-secondary-container': '#1E293B',
        'dark-on-secondary-container': '#E2E8F0',
        'dark-tertiary': '#38BDF8',
        'dark-on-tertiary': '#082F49',
        'dark-tertiary-container': '#0C4A6E',
        'dark-on-tertiary-container': '#BAE6FD',
        'dark-error': '#F87171',
        'dark-on-error': '#450A0A',
        'dark-error-container': '#7F1D1D',
        'dark-on-error-container': '#FECACA',
        'dark-background': '#0B1120',
        'dark-on-background': '#F1F5F9',
        'dark-surface': '#11192C',
        'dark-surface-dim': '#0B1120',
        'dark-surface-bright': '#1E293B',
        'dark-surface-container-lowest': '#090E1A',
        'dark-surface-container-low': '#11192C',
        'dark-surface-container': '#162036',
        'dark-surface-container-high': '#1E293B',
        'dark-surface-container-highest': '#293548',
        'dark-on-surface': '#F1F5F9',
        'dark-surface-variant': '#1E293B',
        'dark-on-surface-variant': '#94A3B8',
        'dark-outline': '#475569',
        'dark-outline-variant': '#334155',
        'dark-inverse-surface': '#F8FAFC',
        'dark-inverse-on-surface': '#0F172A',
      },
      borderRadius: {
        'sm': '6px',
        'DEFAULT': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '20px',
        'full': '9999px',
      },
      spacing: {
        'gutter-xs': '4px',
        'gutter-sm': '8px',
        'gutter-md': '16px',
        'gutter-lg': '24px',
        'gutter-xl': '32px',
        'page-margin': '20px',
      },
      fontFamily: {
        'display': ['"Red Hat Display"', 'sans-serif'],
        'headline': ['"Red Hat Display"', 'sans-serif'],
        'title': ['"Radio Canada Big"', 'sans-serif'],
        'body': ['"Radio Canada Big"', 'sans-serif'],
        'label': ['"Radio Canada Big"', 'sans-serif'],
        'mono': ['"Fira Code"', 'monospace'],
      },
      fontSize: {
        'display-lg': ['36px', { lineHeight: '42px', letterSpacing: '-0.5px', fontWeight: '700' }],
        'display-lg-mobile': ['28px', { lineHeight: '34px', letterSpacing: '-0.25px', fontWeight: '700' }],
        'headline-lg': ['24px', { lineHeight: '30px', letterSpacing: '-0.25px', fontWeight: '700' }],
        'headline-md': ['18px', { lineHeight: '24px', letterSpacing: '-0.1px', fontWeight: '700' }],
        'title-md': ['15px', { lineHeight: '22px', letterSpacing: '0px', fontWeight: '600' }],
        'body-md': ['13px', { lineHeight: '19px', letterSpacing: '0px', fontWeight: '400' }],
        'label-lg': ['13px', { lineHeight: '18px', letterSpacing: '0px', fontWeight: '600' }],
        'label-sm': ['11px', { lineHeight: '16px', letterSpacing: '0.2px', fontWeight: '600' }],
        'mono-md': ['12px', { lineHeight: '18px', letterSpacing: '0px', fontWeight: '500' }],
      },
      transitionDuration: {
        'state-change': '120ms',
        'panel-toggle': '200ms',
      },
      transitionDelay: {
        'state-change': '0ms',
        'panel-toggle': '0ms',
      },
      transitionTimingFunction: {
        'state-change': 'ease-out',
        'panel-toggle': 'cubic-bezier(0.2, 0, 0, 1)',
      },
    },
  },
};
if (typeof module !== 'undefined') module.exports = globalThis.tailwind.config;
</script>
  <link href="https://fonts.googleapis.com/css2?family=Red+Hat+Display:wght@600;700&amp;family=Radio+Canada+Big:wght@400;500;600&amp;family=Fira+Code:wght@500&amp;display=swap" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=block" rel="stylesheet">
  <style>
    .material-symbols-outlined { display: inline-block; width: 1em; height: 1em; line-height: 1 !important; box-sizing: content-box; overflow: hidden; white-space: nowrap; direction: ltr; vertical-align: middle; }
    #sidebar[data-collapsed="true"] { width: 72px; }
    #sidebar[data-collapsed="true"] .nav-label { display: none; }
    #sidebar[data-collapsed="true"] .brand-text { display: none; }
    #sidebar[data-collapsed="true"] .nav-link { justify-content: center; padding-left: 0; padding-right: 0; }
  </style>
  <script>
    try {
      if (localStorage.getItem('cdrrmd-theme') === 'dark') document.documentElement.classList.add('dark');
    } catch (e) {}
  </script>
</head>
<body class="bg-light-background text-light-on-background dark:bg-dark-background dark:text-dark-on-background font-body antialiased overflow-x-hidden">
  <div class="relative min-h-[1024px] w-full flex overflow-hidden" data-stitch-vh="min-h-[1024px]===min-h-screen">

    <!-- Full-Screen Live Windy.com Hazard Map Canvas (Butuan City: 8.9475, 125.5406) -->
    <div id="windy-canvas" class="fixed inset-0 z-0 bg-light-surface-container-high dark:bg-dark-surface-container-lowest">
      <iframe id="windy-iframe" title="Windy.com Hazard Map — Butuan City" src="https://embed.windy.com/embed.html?type=map&amp;location=coordinates&amp;metricRain=mm&amp;metricTemp=%C2%B0C&amp;metricWind=km%2Fh&amp;zoom=8&amp;overlay=rain&amp;product=ecmwf&amp;level=surface&amp;lat=8.9475&amp;lon=125.5406&amp;detailLat=8.9475&amp;detailLon=125.5406&amp;marker=true&amp;message=true" class="w-full h-full border-0" loading="lazy" allowfullscreen></iframe>
    </div>

    <!-- Collapsible Floating Left Navigation Rail -->
    <aside id="sidebar" data-collapsed="false" class="relative z-20 m-gutter-md mr-0 w-[216px] shrink-0 self-stretch flex flex-col justify-between p-3 rounded-xl bg-light-surface/95 dark:bg-dark-surface/95 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant shadow-lg transition-all duration-panel-toggle ease-panel-toggle">
      <div class="flex flex-col gap-gutter-md">
        <div class="flex items-center justify-between gap-2 px-1">
          <div class="flex items-center gap-2.5 min-w-0">
            <div class="w-10 h-10 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary flex items-center justify-center shrink-0 shadow-sm">
              <span class="material-symbols-outlined text-headline-md">cell_tower</span>
            </div>
            <div class="brand-text min-w-0">
              <p data-design-text-token="label-lg" class="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface truncate">CDRRMD</p>
              <p data-design-text-token="label-sm" class="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">Butuan City</p>
            </div>
          </div>
          <button type="button" onclick="toggleSidebar()" aria-label="Collapse navigation" class="w-8 h-8 rounded flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container transition-colors shrink-0">
            <span id="sidebar-chevron" class="material-symbols-outlined text-title-md">chevron_left</span>
          </button>
        </div>

        <nav aria-label="Primary dashboard sections" class="flex flex-col gap-1">
          <a href="../main-live-monitoring/MainLiveMonitoring.html" class="nav-link flex items-center gap-3 px-3 py-2.5 rounded-md text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors">
            <span class="material-symbols-outlined text-title-md shrink-0">radar</span>
            <span data-design-text-token="label-lg" class="nav-label font-label text-label-lg">Main</span>
          </a>
          <a href="../resource-tracking/ResourceTracking.html" class="nav-link flex items-center gap-3 px-3 py-2.5 rounded-md text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors">
            <span class="material-symbols-outlined text-title-md shrink-0">local_shipping</span>
            <span data-design-text-token="label-lg" class="nav-label font-label text-label-lg">Resource</span>
          </a>
          <a href="../reports-records/ReportsRecords.html" class="nav-link flex items-center gap-3 px-3 py-2.5 rounded-md text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors">
            <span class="material-symbols-outlined text-title-md shrink-0">description</span>
            <span data-design-text-token="label-lg" class="nav-label font-label text-label-lg">Reports</span>
          </a>
          <a href="../weather-hazard-map/WeatherHazardMap.html" aria-current="page" class="nav-link flex items-center gap-3 px-3 py-2.5 rounded-md bg-light-primary-container text-light-on-primary-container dark:bg-dark-primary-container dark:text-dark-on-primary-container font-semibold">
            <span class="material-symbols-outlined text-title-md shrink-0" style="font-variation-settings: &#39;FILL&#39; 1;">thunderstorm</span>
            <span data-design-text-token="label-lg" class="nav-label font-label text-label-lg">Weather</span>
          </a>
          <a href="../updates-feed/UpdatesFeed.html" class="nav-link flex items-center gap-3 px-3 py-2.5 rounded-md text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors">
            <span class="material-symbols-outlined text-title-md shrink-0">campaign</span>
            <span data-design-text-token="label-lg" class="nav-label font-label text-label-lg">Updates</span>
          </a>
          <a href="../custom-workspace/CustomWorkspace.html" class="nav-link flex items-center gap-3 px-3 py-2.5 rounded-md text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors">
            <span class="material-symbols-outlined text-title-md shrink-0">tune</span>
            <span data-design-text-token="label-lg" class="nav-label font-label text-label-lg">Custom</span>
          </a>
        </nav>
      </div>

      <div class="pt-3 border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-1">
        <button type="button" onclick="toggleTheme()" class="nav-link w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container transition-colors">
          <span class="material-symbols-outlined text-title-md shrink-0 theme-icon">dark_mode</span>
          <span data-design-text-token="label-lg" class="nav-label font-label text-label-lg theme-label">Night mode</span>
        </button>
      </div>
    </aside>

    <!-- Floating Weather Overlay Workspace -->
    <main class="relative z-10 flex-1 min-h-[1024px] p-gutter-md flex flex-col justify-between gap-gutter-md pointer-events-none" data-stitch-vh="min-h-[1024px]===min-h-screen">

      <!-- Floating Top Layer Filter Bar -->
      <header class="pointer-events-auto flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-light-surface/95 dark:bg-dark-surface/95 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant shadow-lg">
        <div>
          <h1 data-design-text-token="title-md" class="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface">Hazard map</h1>
          <p data-design-text-token="label-sm" class="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Butuan City · Windy</p>
        </div>

        <div data-component-id="tabs-with-icon" data-component-type="tabs" data-component-variant="with-icon">
          <div role="tablist" aria-label="Weather hazard layers" class="flex flex-wrap items-center gap-1.5">
            <button role="tab" aria-selected="true" onclick="selectLayer(this, &#39;rain&#39;)" class="layer-tab inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-light-tertiary text-light-on-tertiary dark:bg-dark-tertiary dark:text-dark-on-tertiary font-label text-label-lg">
              <span class="material-symbols-outlined text-title-md" aria-hidden="true">rainy</span>
              <span>Rain</span>
            </button>
            <button role="tab" aria-selected="false" onclick="selectLayer(this, &#39;wind&#39;)" class="layer-tab inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant font-label text-label-lg">
              <span class="material-symbols-outlined text-title-md" aria-hidden="true">air</span>
              <span>Wind</span>
            </button>
            <button role="tab" aria-selected="false" onclick="selectLayer(this, &#39;temp&#39;)" class="layer-tab inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant font-label text-label-lg">
              <span class="material-symbols-outlined text-title-md" aria-hidden="true">thermostat</span>
              <span>Temp</span>
            </button>
            <button role="tab" aria-selected="false" onclick="selectLayer(this, &#39;waves&#39;)" class="layer-tab inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant font-label text-label-lg">
              <span class="material-symbols-outlined text-title-md" aria-hidden="true">waves</span>
              <span>Waves</span>
            </button>
            <button role="tab" aria-selected="false" onclick="selectLayer(this, &#39;pressure&#39;)" class="layer-tab inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant font-label text-label-lg">
              <span class="material-symbols-outlined text-title-md" aria-hidden="true">cyclone</span>
              <span>Cyclones</span>
            </button>
            <button role="tab" aria-selected="false" onclick="selectLayer(this, &#39;radar&#39;)" class="layer-tab inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant font-label text-label-lg">
              <span class="material-symbols-outlined text-title-md" aria-hidden="true">schedule</span>
              <span>Now</span>
            </button>
          </div>
        </div>

        <button type="button" onclick="toggleTheme()" aria-label="Toggle night mode" class="w-9 h-9 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-center text-light-on-surface dark:text-dark-on-surface">
          <span class="material-symbols-outlined text-title-md theme-icon">dark_mode</span>
        </button>
      </header>

      <!-- Floating Left Weather Telemetry Cards -->
      <div class="flex items-start justify-between gap-gutter-md">
        <section aria-label="Butuan City current weather" class="pointer-events-auto flex flex-col gap-3 w-[272px]">
          <article class="p-4 rounded-xl bg-light-surface/95 dark:bg-dark-surface/95 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant shadow-lg">
            <p class="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Butuan City · now</p>
            <div class="flex items-center gap-3 mt-1">
              <span class="material-symbols-outlined text-display-lg text-status-info">rainy</span>
              <p class="font-display text-display-lg tabular-nums">26°<span class="text-headline-md">C</span></p>
            </div>
            <p class="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">Heavy rain · feels like 30°</p>
          </article>

          <div class="grid grid-cols-2 gap-2.5">
            <article class="p-3 rounded-lg bg-light-surface/95 dark:bg-dark-surface/95 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant shadow-lg">
              <p class="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Rainfall</p>
              <p class="font-headline text-headline-md tabular-nums mt-0.5">18 mm/h</p>
            </article>
            <article class="p-3 rounded-lg bg-light-surface/95 dark:bg-dark-surface/95 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant shadow-lg">
              <p class="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Wind</p>
              <p class="font-headline text-headline-md tabular-nums mt-0.5">32 km/h</p>
            </article>
            <article class="p-3 rounded-lg bg-light-surface/95 dark:bg-dark-surface/95 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant shadow-lg">
              <p class="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Humidity</p>
              <p class="font-headline text-headline-md tabular-nums mt-0.5">91%</p>
            </article>
            <article class="p-3 rounded-lg bg-light-surface/95 dark:bg-dark-surface/95 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant shadow-lg">
              <p class="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">River level</p>
              <p class="font-headline text-headline-md tabular-nums text-status-p2 mt-0.5">4.2 m</p>
            </article>
          </div>
        </section>

        <!-- Zoom Controls -->
        <div class="pointer-events-auto flex flex-col gap-1.5">
          <button type="button" aria-label="Zoom in" class="w-9 h-9 rounded-md bg-light-surface/95 dark:bg-dark-surface/95 border border-light-outline-variant dark:border-dark-outline-variant shadow-md flex items-center justify-center">
            <span class="material-symbols-outlined text-title-md">add</span>
          </button>
          <button type="button" aria-label="Zoom out" class="w-9 h-9 rounded-md bg-light-surface/95 dark:bg-dark-surface/95 border border-light-outline-variant dark:border-dark-outline-variant shadow-md flex items-center justify-center">
            <span class="material-symbols-outlined text-title-md">remove</span>
          </button>
        </div>
      </div>

      <!-- Bottom Row: Rainfall Scale + Active Hazards Floating Card -->
      <div class="flex items-end justify-between gap-gutter-md">
        <!-- Rainfall Scale Bar -->
        <div class="pointer-events-auto px-3 py-1.5 rounded-full bg-light-surface/95 dark:bg-dark-surface/95 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant shadow-md flex items-center gap-3 text-label-sm font-mono tabular-nums">
          <span>mm</span>
          <span class="w-5 h-2 rounded-sm bg-status-info/40"></span><span>1.5</span>
          <span class="w-5 h-2 rounded-sm bg-status-info"></span><span>3</span>
          <span class="w-5 h-2 rounded-sm bg-status-ok"></span><span>7</span>
          <span class="w-5 h-2 rounded-sm bg-status-p2"></span><span>15</span>
          <span class="w-5 h-2 rounded-sm bg-status-p1"></span><span>30</span>
        </div>

        <!-- Active Hazards Card -->
        <aside aria-label="Active hazards" class="pointer-events-auto w-[320px] p-4 rounded-xl bg-light-surface/95 dark:bg-dark-surface/95 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant shadow-lg flex flex-col gap-2.5">
          <div class="flex items-center gap-2">
            <span class="material-symbols-outlined text-title-md text-status-p2">warning</span>
            <h2 data-design-text-token="title-md" class="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface">Active hazards</h2>
          </div>

          <div class="p-3 rounded-md bg-status-p2/10 border border-status-p2/30">
            <p class="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">Orange rainfall warning</p>
            <p class="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">Flooding possible in low-lying barangays</p>
          </div>

          <div class="p-3 rounded-md bg-light-primary-container/60 dark:bg-dark-primary-container/50 border border-status-p1/30">
            <p class="font-label text-label-lg text-light-on-primary-container dark:text-dark-on-primary-container">Agusan River rising</p>
            <p class="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">Monitor Doongan, Agusan Pequeño</p>
          </div>
        </aside>
      </div>

    </main>
  </div>

  <script>
    function toggleSidebar() {
      const sb = document.getElementById('sidebar');
      const chev = document.getElementById('sidebar-chevron');
      const collapsed = sb.getAttribute('data-collapsed') === 'true';
      sb.setAttribute('data-collapsed', collapsed ? 'false' : 'true');
      chev.textContent = collapsed ? 'chevron_left' : 'chevron_right';
    }
    function syncThemeIcons() {
      const isDark = document.documentElement.classList.contains('dark');
      document.querySelectorAll('.theme-icon').forEach(el => el.textContent = isDark ? 'light_mode' : 'dark_mode');
      document.querySelectorAll('.theme-label').forEach(el => el.textContent = isDark ? 'Light mode' : 'Night mode');
    }
    function toggleTheme() {
      document.documentElement.classList.toggle('dark');
      try { localStorage.setItem('cdrrmd-theme', document.documentElement.classList.contains('dark') ? 'dark' : 'light'); } catch (e) {}
      syncThemeIcons();
    }
    function selectLayer(btn, overlay) {
      document.querySelectorAll('.layer-tab').forEach(t => {
        t.setAttribute('aria-selected', 'false');
        t.className = 'layer-tab inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant font-label text-label-lg';
      });
      btn.setAttribute('aria-selected', 'true');
      btn.className = 'layer-tab inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-light-tertiary text-light-on-tertiary dark:bg-dark-tertiary dark:text-dark-on-tertiary font-label text-label-lg';
      const frame = document.getElementById('windy-iframe');
      if (frame && overlay) {
        frame.src = `https://embed.windy.com/embed.html?type=map&location=coordinates&metricRain=mm&metricTemp=%C2%B0C&metricWind=km%2Fh&zoom=8&overlay=${overlay}&product=ecmwf&level=surface&lat=8.9475&lon=125.5406&detailLat=8.9475&detailLon=125.5406&marker=true&message=true`;
      }
    }
    syncThemeIcons();
  </script>


</body></html>