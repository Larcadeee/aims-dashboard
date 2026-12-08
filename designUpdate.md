<!-- Resource — Tracking & Fuel -->
<!DOCTYPE html><html lang="en"><head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Resource — Tracking &amp; Fuel · CDRRMD Butuan</title>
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
  <div class="min-h-[1024px] w-full flex" data-stitch-vh="min-h-[1024px]===min-h-screen">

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
          <a href="../resource-tracking/ResourceTracking.html" aria-current="page" class="nav-link flex items-center gap-3 px-3 py-2.5 rounded-md bg-light-primary-container text-light-on-primary-container dark:bg-dark-primary-container dark:text-dark-on-primary-container font-semibold">
            <span class="material-symbols-outlined text-title-md shrink-0" style="font-variation-settings: &#39;FILL&#39; 1;">local_shipping</span>
            <span data-design-text-token="label-lg" class="nav-label font-label text-label-lg">Resource</span>
          </a>
          <a href="../reports-records/ReportsRecords.html" class="nav-link flex items-center gap-3 px-3 py-2.5 rounded-md text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors">
            <span class="material-symbols-outlined text-title-md shrink-0">description</span>
            <span data-design-text-token="label-lg" class="nav-label font-label text-label-lg">Reports</span>
          </a>
          <a href="../weather-hazard-map/WeatherHazardMap.html" class="nav-link flex items-center gap-3 px-3 py-2.5 rounded-md text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors">
            <span class="material-symbols-outlined text-title-md shrink-0">thunderstorm</span>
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

    <!-- Main Content -->
    <main class="flex-1 min-h-[1024px] p-gutter-md flex flex-col gap-gutter-md" data-stitch-vh="min-h-[1024px]===min-h-screen">

      <!-- Floating Header Bar -->
      <header class="flex flex-wrap items-center justify-between gap-3 px-5 py-3 rounded-xl bg-light-surface/95 dark:bg-dark-surface/95 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant shadow-md">
        <div>
          <h1 data-design-text-token="headline-lg" class="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">Resource tracking</h1>
          <p data-design-text-token="body-md" class="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">Butuan City CDRRMD · live availability</p>
        </div>
        <div class="flex items-center gap-2">
          <button data-component-id="button-with-icon" data-component-type="button" data-component-variant="with-icon" type="button" class="inline-flex items-center justify-center gap-gutter-sm px-4 py-2 rounded bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary hover:opacity-90 transition-opacity">
            <span class="material-symbols-outlined text-title-md" aria-hidden="true">add</span>
            <span data-design-text-token="label-lg" class="font-label text-label-lg">Add unit</span>
          </button>
          <button type="button" onclick="toggleTheme()" aria-label="Toggle night mode" class="w-9 h-9 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-center text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high transition-colors">
            <span class="material-symbols-outlined text-title-md theme-icon">dark_mode</span>
          </button>
        </div>
      </header>

      <!-- 4 Floating Unit Availability Summary Cards -->
      <section aria-label="Unit availability summary" class="grid grid-cols-4 gap-gutter-md items-stretch">
        <article class="p-gutter-md rounded-lg bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant shadow-md flex flex-col justify-between gap-3">
          <div class="flex items-center justify-between">
            <div class="w-9 h-9 rounded-md bg-light-primary-container dark:bg-dark-primary-container text-status-p1 flex items-center justify-center">
              <span class="material-symbols-outlined text-title-md">ambulance</span>
            </div>
            <span data-design-text-token="label-sm" class="font-label text-label-sm text-light-status-ok-text dark:text-dark-status-ok-text">50% free</span>
          </div>
          <div>
            <p data-design-text-token="body-md" class="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">Ambulances</p>
            <p class="font-display text-headline-lg tabular-nums text-light-on-surface dark:text-dark-on-surface">4<span class="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">/8 available</span></p>
          </div>
          <div class="w-full h-1.5 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high overflow-hidden flex">
            <div class="h-full bg-status-ok w-1/2"></div>
            <div class="h-full bg-status-info w-1/4"></div>
          </div>
        </article>

        <article class="p-gutter-md rounded-lg bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant shadow-md flex flex-col justify-between gap-3">
          <div class="flex items-center justify-between">
            <div class="w-9 h-9 rounded-md bg-light-tertiary-container dark:bg-dark-tertiary-container text-status-info flex items-center justify-center">
              <span class="material-symbols-outlined text-title-md">local_police</span>
            </div>
            <span data-design-text-token="label-sm" class="font-label text-label-sm text-light-status-ok-text dark:text-dark-status-ok-text">50% free</span>
          </div>
          <div>
            <p data-design-text-token="body-md" class="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">Police units</p>
            <p class="font-display text-headline-lg tabular-nums text-light-on-surface dark:text-dark-on-surface">3<span class="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">/6 available</span></p>
          </div>
          <div class="w-full h-1.5 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high overflow-hidden flex">
            <div class="h-full bg-status-ok w-1/2"></div>
            <div class="h-full bg-status-info w-1/3"></div>
          </div>
        </article>

        <article class="p-gutter-md rounded-lg bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant shadow-md flex flex-col justify-between gap-3">
          <div class="flex items-center justify-between">
            <div class="w-9 h-9 rounded-md bg-status-p2/15 text-status-p2 flex items-center justify-center">
              <span class="material-symbols-outlined text-title-md">fire_truck</span>
            </div>
            <span data-design-text-token="label-sm" class="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">50% free</span>
          </div>
          <div>
            <p data-design-text-token="body-md" class="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">Fire trucks</p>
            <p class="font-display text-headline-lg tabular-nums text-light-on-surface dark:text-dark-on-surface">2<span class="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">/4 available</span></p>
          </div>
          <div class="w-full h-1.5 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high overflow-hidden flex">
            <div class="h-full bg-status-ok w-1/2"></div>
            <div class="h-full bg-status-info w-1/4"></div>
          </div>
        </article>

        <article class="p-gutter-md rounded-lg bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant shadow-md flex flex-col justify-between gap-3">
          <div class="flex items-center justify-between">
            <div class="w-9 h-9 rounded-md bg-status-ok/15 text-light-status-ok-text dark:text-dark-status-ok-text flex items-center justify-center">
              <span class="material-symbols-outlined text-title-md">badge</span>
            </div>
            <span data-design-text-token="label-sm" class="font-label text-label-sm text-light-status-ok-text dark:text-dark-status-ok-text">68% free</span>
          </div>
          <div>
            <p data-design-text-token="body-md" class="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">Responders on duty</p>
            <p class="font-display text-headline-lg tabular-nums text-light-on-surface dark:text-dark-on-surface">26<span class="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">/38 available</span></p>
          </div>
          <div class="w-full h-1.5 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high overflow-hidden flex">
            <div class="h-full bg-status-ok w-[68%]"></div>
            <div class="h-full bg-status-info w-[24%]"></div>
          </div>
        </article>
      </section>

      <!-- Main 12-Col Grid: Unit Roster + Fuel Tracker (8 cols) & Team Leader Profile (4 cols) -->
      <div class="grid grid-cols-12 gap-gutter-md items-start">
        <div class="col-span-8 flex flex-col gap-gutter-md">

          <!-- Unit Roster Card -->
          <section class="p-gutter-md rounded-lg bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant shadow-md">
            <div class="flex items-center justify-between mb-4">
              <h2 data-design-text-token="headline-md" class="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">Unit roster</h2>
              <div role="tablist" aria-label="Filter units by status" class="inline-flex items-center gap-1 p-1 rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant">
                <button type="button" onclick="filterUnits(&#39;All&#39;, this)" aria-selected="true" class="unit-tab px-3 py-1 rounded-sm bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-label text-label-sm">All</button>
                <button type="button" onclick="filterUnits(&#39;Standby&#39;, this)" aria-selected="false" class="unit-tab px-3 py-1 rounded-sm text-light-on-surface-variant dark:text-dark-on-surface-variant font-label text-label-sm">Standby</button>
                <button type="button" onclick="filterUnits(&#39;En route&#39;, this)" aria-selected="false" class="unit-tab px-3 py-1 rounded-sm text-light-on-surface-variant dark:text-dark-on-surface-variant font-label text-label-sm">En route</button>
              </div>
            </div>

            <div data-component-id="table-standard" data-component-type="table" data-component-variant="standard" class="w-full overflow-x-auto">
              <table class="w-full text-left border-collapse">
                <thead class="border-b border-light-outline-variant dark:border-dark-outline-variant">
                  <tr>
                    <th scope="col" class="py-2.5 px-3 font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Unit</th>
                    <th scope="col" class="py-2.5 px-3 font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Type</th>
                    <th scope="col" class="py-2.5 px-3 font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Base</th>
                    <th scope="col" class="py-2.5 px-3 font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Team leader</th>
                    <th scope="col" class="py-2.5 px-3 font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Crew</th>
                    <th scope="col" class="py-2.5 px-3 font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Status</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
                  <tr class="unit-row" data-status="Standby">
                    <td class="py-3 px-3 font-mono text-mono-md font-semibold">AMB-01</td>
                    <td class="py-3 px-3 text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">Ambulance</td>
                    <td class="py-3 px-3 text-body-md">Libertad Base</td>
                    <td class="py-3 px-3 text-body-md">R. Mercado</td>
                    <td class="py-3 px-3 text-body-md tabular-nums">4</td>
                    <td class="py-3 px-3"><span class="inline-flex px-2.5 py-0.5 rounded-full bg-status-ok/15 text-light-status-ok-text dark:text-dark-status-ok-text font-label text-label-sm">Standby</span></td>
                  </tr>
                  <tr class="unit-row" data-status="En route">
                    <td class="py-3 px-3 font-mono text-mono-md font-semibold">AMB-03</td>
                    <td class="py-3 px-3 text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">Ambulance</td>
                    <td class="py-3 px-3 text-body-md">Ampayon Base</td>
                    <td class="py-3 px-3 text-body-md">J. Cabrera</td>
                    <td class="py-3 px-3 text-body-md tabular-nums">3</td>
                    <td class="py-3 px-3"><span class="inline-flex px-2.5 py-0.5 rounded-full bg-status-info/15 text-light-status-info-text dark:text-dark-status-info-text font-label text-label-sm">En route</span></td>
                  </tr>
                  <tr class="unit-row" data-status="Standby">
                    <td class="py-3 px-3 font-mono text-mono-md font-semibold">PNP-12</td>
                    <td class="py-3 px-3 text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">Police</td>
                    <td class="py-3 px-3 text-body-md">City Hall</td>
                    <td class="py-3 px-3 text-body-md">S. Lagura</td>
                    <td class="py-3 px-3 text-body-md tabular-nums">3</td>
                    <td class="py-3 px-3"><span class="inline-flex px-2.5 py-0.5 rounded-full bg-status-ok/15 text-light-status-ok-text dark:text-dark-status-ok-text font-label text-label-sm">Standby</span></td>
                  </tr>
                  <tr class="unit-row" data-status="En route">
                    <td class="py-3 px-3 font-mono text-mono-md font-semibold">BFP-02</td>
                    <td class="py-3 px-3 text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">Fire truck</td>
                    <td class="py-3 px-3 text-body-md">Central Station</td>
                    <td class="py-3 px-3 text-body-md">M. Enriquez</td>
                    <td class="py-3 px-3 text-body-md tabular-nums">5</td>
                    <td class="py-3 px-3"><span class="inline-flex px-2.5 py-0.5 rounded-full bg-status-info/15 text-light-status-info-text dark:text-dark-status-info-text font-label text-label-sm">En route</span></td>
                  </tr>
                  <tr class="unit-row" data-status="Offline">
                    <td class="py-3 px-3 font-mono text-mono-md font-semibold">AMB-07</td>
                    <td class="py-3 px-3 text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">Ambulance</td>
                    <td class="py-3 px-3 text-body-md">Baan Base</td>
                    <td class="py-3 px-3 text-body-md">A. Pacatang</td>
                    <td class="py-3 px-3 text-body-md tabular-nums">3</td>
                    <td class="py-3 px-3"><span class="inline-flex px-2.5 py-0.5 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant font-label text-label-sm">Offline</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <!-- Fleet Fuel Tracker Card -->
          <section class="p-gutter-md rounded-lg bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant shadow-md">
            <div class="flex items-center justify-between mb-4">
              <div class="flex items-center gap-2">
                <span class="material-symbols-outlined text-title-md text-light-primary dark:text-dark-primary">local_gas_station</span>
                <h2 data-design-text-token="headline-md" class="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">Fleet fuel tracker</h2>
              </div>
              <span data-design-text-token="label-sm" class="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Depot reserve: 2,480 L Diesel</span>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div class="p-3 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant">
                <div class="flex items-center justify-between mb-1.5">
                  <span class="font-mono text-mono-md font-semibold">AMB-01 · Diesel</span>
                  <span class="font-mono text-mono-md tabular-nums text-light-status-ok-text dark:text-dark-status-ok-text">82% · 65 L</span>
                </div>
                <div class="w-full h-2 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high overflow-hidden">
                  <div class="h-full bg-status-ok w-[82%]"></div>
                </div>
                <p class="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1.5">Last refuel: Today, 06:10 · Libertad</p>
              </div>

              <div class="p-3 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant">
                <div class="flex items-center justify-between mb-1.5">
                  <span class="font-mono text-mono-md font-semibold">AMB-03 · Diesel</span>
                  <span class="font-mono text-mono-md tabular-nums text-status-p2">45% · 36 L</span>
                </div>
                <div class="w-full h-2 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high overflow-hidden">
                  <div class="h-full bg-status-p2 w-[45%]"></div>
                </div>
                <p class="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1.5">Last refuel: Yesterday, 19:40 · Ampayon</p>
              </div>

              <div class="p-3 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant">
                <div class="flex items-center justify-between mb-1.5">
                  <span class="font-mono text-mono-md font-semibold">BFP-02 · Diesel</span>
                  <span class="font-mono text-mono-md tabular-nums text-light-status-info-text dark:text-dark-status-info-text">64% · 128 L</span>
                </div>
                <div class="w-full h-2 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high overflow-hidden">
                  <div class="h-full bg-status-info w-[64%]"></div>
                </div>
                <p class="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1.5">Last refuel: Today, 05:30 · Central</p>
              </div>

              <div class="p-3 rounded-md bg-light-primary-container/35 dark:bg-dark-primary-container/25 border border-status-p1/40">
                <div class="flex items-center justify-between mb-1.5">
                  <span class="font-mono text-mono-md font-semibold">AMB-07 · Diesel</span>
                  <span class="font-mono text-mono-md tabular-nums text-status-p1">24% · 19 L (Low)</span>
                </div>
                <div class="w-full h-2 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high overflow-hidden">
                  <div class="h-full bg-status-p1 w-[24%]"></div>
                </div>
                <p class="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1.5">Scheduled refuel at Baan Base</p>
              </div>
            </div>
          </section>
        </div>

        <!-- Team Leader Profile Card (4 cols) -->
        <aside class="col-span-4 p-gutter-lg rounded-lg bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant shadow-md flex flex-col gap-gutter-md">
          <p data-design-text-token="label-sm" class="font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant dark:text-dark-on-surface-variant">Team leader</p>

          <div class="flex flex-col items-center text-center gap-2">
            <img src="https://lh3.googleusercontent.com/aida/ALJJyrDUQgxm5t09PY82Lt-WSupnijlVSWdhWmLOykCtpytC8roZn1EAilXrkaqIuvvTdjZKZ0AyYijwo8s_YdFrbdKhis2taoTpkssRMfwWm9XysUFDSq2n8qT28fIfsPILAYADTknUnCnQgl45LAcYKBoqiPTpQMDYbTrYHEJ4gQSu0KxRAbfhcicg4EzxcHCb1ovuzKvaneSfXU1DlTLN6ntpB_YqVrs1fYdDnGtzQ6NBxShdkjTBDFoEHd4YtyE" alt="Ramon Mercado" class="w-20 h-20 rounded-full object-cover border-2 border-light-primary dark:border-dark-primary shadow-sm">
            <div>
              <h2 data-design-text-token="headline-md" class="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">Ramon Mercado</h2>
              <p data-design-text-token="body-md" class="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">Team Alpha · Libertad Base</p>
            </div>
            <span class="inline-flex items-center px-3 py-1 rounded-full bg-status-ok/15 text-light-status-ok-text dark:text-dark-status-ok-text font-label text-label-sm">On duty · Day shift</span>
          </div>

          <div class="grid grid-cols-3 gap-2">
            <div class="p-3 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container text-center">
              <p class="font-display text-headline-md tabular-nums">212</p>
              <p class="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Calls</p>
            </div>
            <div class="p-3 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container text-center">
              <p class="font-display text-headline-md tabular-nums">5m</p>
              <p class="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Avg run</p>
            </div>
            <div class="p-3 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container text-center">
              <p class="font-display text-headline-md tabular-nums">9</p>
              <p class="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Crew</p>
            </div>
          </div>

          <div class="flex flex-col gap-2 text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            <p class="flex items-center gap-2">
              <span class="material-symbols-outlined text-title-md text-light-primary dark:text-dark-primary">medical_services</span>
              <span>AMB-01 · EMT-B certified</span>
            </p>
            <p class="flex items-center gap-2 font-mono text-mono-md">
              <span class="material-symbols-outlined text-title-md text-light-primary dark:text-dark-primary">call</span>
              <span>0917 555 0142</span>
            </p>
          </div>

          <button data-component-id="button-primary" data-component-type="button" data-component-variant="primary" type="button" class="w-full inline-flex items-center justify-center gap-gutter-sm px-4 py-2.5 rounded bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary hover:opacity-90 transition-opacity">
            <span class="material-symbols-outlined text-title-md" aria-hidden="true">call</span>
            <span data-design-text-token="label-lg" class="font-label text-label-lg">Contact</span>
          </button>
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
    function filterUnits(status, btn) {
      document.querySelectorAll('.unit-tab').forEach(t => {
        t.setAttribute('aria-selected', 'false');
        t.className = 'unit-tab px-3 py-1 rounded-sm text-light-on-surface-variant dark:text-dark-on-surface-variant font-label text-label-sm';
      });
      btn.setAttribute('aria-selected', 'true');
      btn.className = 'unit-tab px-3 py-1 rounded-sm bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-label text-label-sm';
      document.querySelectorAll('.unit-row').forEach(r => {
        r.classList.toggle('hidden', status !== 'All' && r.getAttribute('data-status') !== status);
      });
    }
    syncThemeIcons();
  </script>


</body></html>

<!-- Reports — Incident Records -->
<!DOCTYPE html><html lang="en"><head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Reports — Incident Records · CDRRMD Butuan</title>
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
  <div class="min-h-[1024px] w-full flex" data-stitch-vh="min-h-[1024px]===min-h-screen">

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
          <a href="../reports-records/ReportsRecords.html" aria-current="page" class="nav-link flex items-center gap-3 px-3 py-2.5 rounded-md bg-light-primary-container text-light-on-primary-container dark:bg-dark-primary-container dark:text-dark-on-primary-container font-semibold">
            <span class="material-symbols-outlined text-title-md shrink-0" style="font-variation-settings: &#39;FILL&#39; 1;">description</span>
            <span data-design-text-token="label-lg" class="nav-label font-label text-label-lg">Reports</span>
          </a>
          <a href="../weather-hazard-map/WeatherHazardMap.html" class="nav-link flex items-center gap-3 px-3 py-2.5 rounded-md text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors">
            <span class="material-symbols-outlined text-title-md shrink-0">thunderstorm</span>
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

    <!-- Main Content -->
    <main class="flex-1 min-h-[1024px] p-gutter-md flex flex-col gap-gutter-md" data-stitch-vh="min-h-[1024px]===min-h-screen">

      <!-- Floating Header Bar -->
      <header class="flex flex-wrap items-center justify-between gap-3 px-5 py-3 rounded-xl bg-light-surface/95 dark:bg-dark-surface/95 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant shadow-md">
        <div>
          <h1 data-design-text-token="headline-lg" class="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">Incident records</h1>
          <p data-design-text-token="body-md" class="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">Searchable log of all calls · 12,480 records</p>
        </div>
        <div class="flex items-center gap-2">
          <button data-component-id="button-secondary-with-icon" data-component-type="button" data-component-variant="secondary" type="button" onclick="notifyAction(&#39;Prepared print layout for 5 visible records&#39;)" class="inline-flex items-center justify-center gap-gutter-sm px-3.5 py-2 rounded bg-light-surface-container-low text-light-on-surface dark:bg-dark-surface-container dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high transition-colors">
            <span class="material-symbols-outlined text-title-md" aria-hidden="true">print</span>
            <span data-design-text-token="label-lg" class="font-label text-label-lg">Print</span>
          </button>
          <button type="button" onclick="notifyAction(&#39;Generated PDF report&#39;)" class="inline-flex items-center justify-center gap-gutter-sm px-3.5 py-2 rounded bg-light-surface-container-low text-light-on-surface dark:bg-dark-surface-container dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high transition-colors">
            <span class="material-symbols-outlined text-title-md" aria-hidden="true">picture_as_pdf</span>
            <span data-design-text-token="label-lg" class="font-label text-label-lg">PDF</span>
          </button>
          <button data-component-id="button-with-icon" data-component-type="button" data-component-variant="with-icon" type="button" onclick="notifyAction(&#39;Prepared CSV export (12,480 records)&#39;)" class="inline-flex items-center justify-center gap-gutter-sm px-4 py-2 rounded bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary hover:opacity-90 transition-opacity">
            <span class="material-symbols-outlined text-title-md" aria-hidden="true">download</span>
            <span data-design-text-token="label-lg" class="font-label text-label-lg">Download CSV</span>
          </button>
          <button type="button" onclick="toggleTheme()" aria-label="Toggle night mode" class="w-9 h-9 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-center text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high transition-colors">
            <span class="material-symbols-outlined text-title-md theme-icon">dark_mode</span>
          </button>
        </div>
      </header>

      <!-- Floating Search & Filter Bar -->
      <section aria-label="Filter incident records" class="p-3 rounded-xl bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant shadow-md flex flex-wrap items-center gap-3">
        <div class="flex-1 min-w-[260px] relative">
          <span class="material-symbols-outlined text-title-md text-light-on-surface-variant dark:text-dark-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">search</span>
          <input id="search-input" type="search" oninput="filterRecords()" placeholder="Search keyword: incident ID, barangay, caller, responder..." class="w-full pl-10 pr-3 py-2 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-md text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant/70 focus:ring-light-primary">
        </div>

        <select aria-label="Date range" class="px-3 py-2 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-label-lg text-light-on-surface dark:text-dark-on-surface">
          <option>Mar 01 – Mar 31, 2025</option>
          <option>Feb 01 – Feb 28, 2025</option>
          <option>Jan 01 – Jan 31, 2025</option>
        </select>

        <select id="priority-filter" onchange="filterRecords()" aria-label="Filter by priority" class="px-3 py-2 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-label-lg text-light-on-surface dark:text-dark-on-surface">
          <option value="All">Priority: All</option>
          <option value="P1">Priority: P1</option>
          <option value="P2">Priority: P2</option>
        </select>

        <select id="barangay-filter" onchange="filterRecords()" aria-label="Filter by barangay" class="px-3 py-2 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-label-lg text-light-on-surface dark:text-dark-on-surface">
          <option value="All">Barangay: All</option>
          <option value="Libertad">Libertad</option>
          <option value="Ampayon">Ampayon</option>
          <option value="Baan KM3">Baan KM3</option>
          <option value="Doongan">Doongan</option>
          <option value="Agusan Pequeño">Agusan Pequeño</option>
        </select>
      </section>

      <div id="action-toast" class="hidden px-4 py-2 rounded-md bg-light-tertiary-container text-light-on-tertiary-container dark:bg-dark-tertiary-container dark:text-dark-on-tertiary-container text-label-lg"></div>

      <!-- Floating Records Table Card -->
      <section data-component-id="table-interactive" data-component-type="table" data-component-variant="interactive" class="rounded-xl bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant shadow-md overflow-hidden">
        <div class="w-full overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead class="border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container">
              <tr>
                <th scope="col" class="py-3 px-4 font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Date</th>
                <th scope="col" class="py-3 px-4 font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Incident ID</th>
                <th scope="col" class="py-3 px-4 font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Notif. time</th>
                <th scope="col" class="py-3 px-4 font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Priority</th>
                <th scope="col" class="py-3 px-4 font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Type</th>
                <th scope="col" class="py-3 px-4 font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Barangay</th>
                <th scope="col" class="py-3 px-4 font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Location</th>
                <th scope="col" class="py-3 px-4 font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Pts</th>
                <th scope="col" class="py-3 px-4 font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">NOI/MOI</th>
                <th scope="col" class="py-3 px-4 font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Team</th>
                <th scope="col" class="py-3 px-4 font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Dispatcher</th>
                <th scope="col" class="py-3 px-4 font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Run time</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
              <tr class="record-row hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container transition-colors" data-priority="P1" data-barangay="Libertad">
                <td class="py-3.5 px-4 font-body text-body-md tabular-nums">2025-03-14</td>
                <td class="py-3.5 px-4 font-mono text-mono-md font-semibold">INC-25-00412</td>
                <td class="py-3.5 px-4 font-mono text-mono-md tabular-nums">08:14</td>
                <td class="py-3.5 px-4"><span class="inline-flex px-2 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container dark:bg-dark-primary-container dark:text-dark-on-primary-container font-label text-label-sm">P1</span></td>
                <td class="py-3.5 px-4 text-body-md">Vehicular accident</td>
                <td class="py-3.5 px-4 text-body-md">Libertad</td>
                <td class="py-3.5 px-4 text-body-md">J.C. Aquino Ave</td>
                <td class="py-3.5 px-4 text-body-md tabular-nums">2</td>
                <td class="py-3.5 px-4 text-body-md">Collision</td>
                <td class="py-3.5 px-4 text-body-md">Alpha</td>
                <td class="py-3.5 px-4 text-body-md">B. Santos</td>
                <td class="py-3.5 px-4 font-mono text-mono-md tabular-nums">06:21</td>
              </tr>
              <tr class="record-row hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container transition-colors" data-priority="P2" data-barangay="Ampayon">
                <td class="py-3.5 px-4 font-body text-body-md tabular-nums">2025-03-14</td>
                <td class="py-3.5 px-4 font-mono text-mono-md font-semibold">INC-25-00413</td>
                <td class="py-3.5 px-4 font-mono text-mono-md tabular-nums">09:02</td>
                <td class="py-3.5 px-4"><span class="inline-flex px-2 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container dark:bg-dark-secondary-container dark:text-dark-on-secondary-container font-label text-label-sm">P2</span></td>
                <td class="py-3.5 px-4 text-body-md">Medical</td>
                <td class="py-3.5 px-4 text-body-md">Ampayon</td>
                <td class="py-3.5 px-4 text-body-md">Purok 4</td>
                <td class="py-3.5 px-4 text-body-md tabular-nums">1</td>
                <td class="py-3.5 px-4 text-body-md">Chest pain</td>
                <td class="py-3.5 px-4 text-body-md">Bravo</td>
                <td class="py-3.5 px-4 text-body-md">L. Ramos</td>
                <td class="py-3.5 px-4 font-mono text-mono-md tabular-nums">08:05</td>
              </tr>
              <tr class="record-row hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container transition-colors" data-priority="P1" data-barangay="Baan KM3">
                <td class="py-3.5 px-4 font-body text-body-md tabular-nums">2025-03-15</td>
                <td class="py-3.5 px-4 font-mono text-mono-md font-semibold">INC-25-00414</td>
                <td class="py-3.5 px-4 font-mono text-mono-md tabular-nums">22:47</td>
                <td class="py-3.5 px-4"><span class="inline-flex px-2 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container dark:bg-dark-primary-container dark:text-dark-on-primary-container font-label text-label-sm">P1</span></td>
                <td class="py-3.5 px-4 text-body-md">Fire</td>
                <td class="py-3.5 px-4 text-body-md">Baan KM3</td>
                <td class="py-3.5 px-4 text-body-md">Market area</td>
                <td class="py-3.5 px-4 text-body-md tabular-nums">3</td>
                <td class="py-3.5 px-4 text-body-md">Burns</td>
                <td class="py-3.5 px-4 text-body-md">Alpha</td>
                <td class="py-3.5 px-4 text-body-md">B. Santos</td>
                <td class="py-3.5 px-4 font-mono text-mono-md tabular-nums">05:48</td>
              </tr>
              <tr class="record-row hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container transition-colors" data-priority="P2" data-barangay="Doongan">
                <td class="py-3.5 px-4 font-body text-body-md tabular-nums">2025-03-16</td>
                <td class="py-3.5 px-4 font-mono text-mono-md font-semibold">INC-25-00415</td>
                <td class="py-3.5 px-4 font-mono text-mono-md tabular-nums">13:30</td>
                <td class="py-3.5 px-4"><span class="inline-flex px-2 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container dark:bg-dark-secondary-container dark:text-dark-on-secondary-container font-label text-label-sm">P2</span></td>
                <td class="py-3.5 px-4 text-body-md">Fall injury</td>
                <td class="py-3.5 px-4 text-body-md">Doongan</td>
                <td class="py-3.5 px-4 text-body-md">Riverside</td>
                <td class="py-3.5 px-4 text-body-md tabular-nums">1</td>
                <td class="py-3.5 px-4 text-body-md">Fracture</td>
                <td class="py-3.5 px-4 text-body-md">Charlie</td>
                <td class="py-3.5 px-4 text-body-md">L. Ramos</td>
                <td class="py-3.5 px-4 font-mono text-mono-md tabular-nums">07:12</td>
              </tr>
              <tr class="record-row hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container transition-colors" data-priority="P1" data-barangay="Agusan Pequeño">
                <td class="py-3.5 px-4 font-body text-body-md tabular-nums">2025-03-17</td>
                <td class="py-3.5 px-4 font-mono text-mono-md font-semibold">INC-25-00416</td>
                <td class="py-3.5 px-4 font-mono text-mono-md tabular-nums">02:11</td>
                <td class="py-3.5 px-4"><span class="inline-flex px-2 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container dark:bg-dark-primary-container dark:text-dark-on-primary-container font-label text-label-sm">P1</span></td>
                <td class="py-3.5 px-4 text-body-md">Medical</td>
                <td class="py-3.5 px-4 text-body-md">Agusan Pequeño</td>
                <td class="py-3.5 px-4 text-body-md">Purok 2</td>
                <td class="py-3.5 px-4 text-body-md tabular-nums">1</td>
                <td class="py-3.5 px-4 text-body-md">Seizure</td>
                <td class="py-3.5 px-4 text-body-md">Bravo</td>
                <td class="py-3.5 px-4 text-body-md">B. Santos</td>
                <td class="py-3.5 px-4 font-mono text-mono-md tabular-nums">04:50</td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Pagination Footer -->
        <div class="flex items-center justify-between px-4 py-3 border-t border-light-outline-variant dark:border-dark-outline-variant">
          <p id="record-count" data-design-text-token="body-md" class="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">Showing 1–5 of 12,480</p>
          <div class="flex items-center gap-1.5">
            <button type="button" aria-label="Previous page" class="w-8 h-8 rounded bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant">
              <span class="material-symbols-outlined text-title-md">chevron_left</span>
            </button>
            <button type="button" class="w-8 h-8 rounded bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-label text-label-sm tabular-nums">1</button>
            <button type="button" class="w-8 h-8 rounded bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-sm tabular-nums">2</button>
            <button type="button" class="w-8 h-8 rounded bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-sm tabular-nums">3</button>
            <button type="button" aria-label="Next page" class="w-8 h-8 rounded bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant">
              <span class="material-symbols-outlined text-title-md">chevron_right</span>
            </button>
          </div>
        </div>
      </section>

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
    function filterRecords() {
      const q = document.getElementById('search-input').value.toLowerCase();
      const prio = document.getElementById('priority-filter').value;
      const brgy = document.getElementById('barangay-filter').value;
      let visible = 0;
      document.querySelectorAll('.record-row').forEach(row => {
        const text = row.textContent.toLowerCase();
        const matchQ = !q || text.includes(q);
        const matchP = prio === 'All' || row.getAttribute('data-priority') === prio;
        const matchB = brgy === 'All' || row.getAttribute('data-barangay') === brgy;
        const show = matchQ && matchP && matchB;
        row.classList.toggle('hidden', !show);
        if (show) visible++;
      });
      document.getElementById('record-count').textContent = 'Showing 1–' + visible + ' of 12,480';
    }
    function notifyAction(msg) {
      const el = document.getElementById('action-toast');
      el.textContent = msg;
      el.classList.remove('hidden');
    }
    syncThemeIcons();
  </script>


</body></html>

<!-- Weather — Hazard Map -->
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