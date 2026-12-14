// App icons for each project, drawn to match the project's own look. Each returns { bg, art }.
(() => {
  const svg = (inner) => `<svg viewBox="0 0 64 64" width="100%" height="100%" aria-hidden="true">${inner}</svg>`;
  const logo = (file, pad = 9) => `<img src="assets/logos/${file}" alt="" style="width:100%;height:100%;object-fit:contain;padding:${pad}px;display:block">`;
  SITE.appIcons = {
    // Plugins
    p0: { bg: '#1f5e6e', art: svg('<path d="M32 15c-10.5 0-19 7.2-19 16 0 4.9 2.6 9.2 6.7 12.2L18 51l8.6-4.3c1.7.4 3.5.6 5.4.6 10.5 0 19-7.2 19-16s-8.5-16-19-16Z" fill="#fff"/><circle cx="24" cy="31.5" r="2.6" fill="#1f5e6e"/><circle cx="32" cy="31.5" r="2.6" fill="#1f5e6e"/><circle cx="40" cy="31.5" r="2.6" fill="#1f5e6e"/>') },
    p1: { bg: '#446084', art: svg('<rect x="14" y="14" width="16" height="16" rx="8" fill="#fff"/><rect x="34" y="14" width="16" height="16" rx="8" fill="#fff" opacity=".75"/><rect x="14" y="34" width="16" height="16" rx="8" fill="#fff" opacity=".75"/><rect x="34" y="34" width="16" height="16" rx="8" fill="#ffcf5a"/><path d="M42 37.5v9M37.5 42h9" stroke="#446084" stroke-width="2.6" stroke-linecap="round"/>') },
    p2: { bg: '#c4651f', art: svg('<rect x="12" y="15" width="40" height="30" rx="4" fill="#fff"/><path d="m16 40 9-11 7 8 5-5 11 8" fill="none" stroke="#c4651f" stroke-width="3" stroke-linejoin="round"/><circle cx="41" cy="23" r="3.2" fill="#c4651f"/><path d="M38 36v17l4.2-4 3.3 7 3.2-1.5-3.2-7H51Z" fill="#1d1d1b" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/>') },
    // Tools
    'vegas-day-trips': { bg: '#f3efe6', art: svg('<circle cx="44" cy="20" r="5.5" fill="#c4572c"/><path d="m9 48 15-24 9 14.5 5.5-8.5L55 48Z" fill="#c4572c"/><path d="m24 24 4.5 7.3-2.5-1.3-2 2.4-2-2.4-2.4 1.2Z" fill="#fff" opacity=".9"/>') },
    'ev-image-prep': { bg: '#d91c1c', art: svg('<rect x="15" y="13" width="34" height="38" rx="3" fill="#fff"/><path d="M32 42V24m-7 7 7-7 7 7" fill="none" stroke="#d91c1c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M23 46h18" stroke="#1d1d1b" stroke-width="3" stroke-linecap="round"/>') },
    'carmeet-map': { bg: '#6b7f2a', art: svg('<path d="M11 39v-5.5c0-1.6 1-3 2.5-3.5l6-2 5.5-6.2c1-1.1 2.4-1.8 3.9-1.8h9.2c1.6 0 3.1.8 4 2l4.4 6 4.6 1.3c1.7.5 2.9 2 2.9 3.8V39c0 1.1-.9 2-2 2h-3a5.5 5.5 0 0 0-11 0H23a5.5 5.5 0 0 0-11 0h1c-1.1 0-2-.9-2-2Z" fill="#fff"/><circle cx="17.5" cy="41" r="4" fill="#fff" stroke="#6b7f2a" stroke-width="2.4"/><circle cx="44.5" cy="41" r="4" fill="#fff" stroke="#6b7f2a" stroke-width="2.4"/><path d="M27.5 22.5h6.5V29h-12Zm9.5 0h4.6l4.4 6.5h-9Z" fill="#6b7f2a" opacity=".55"/>') },
    'claude-tracker': { bg: '#15131c', art: svg('<text x="32" y="42" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="25"><tspan fill="#35e0a0">2</tspan><tspan fill="#8b7cf6">×</tspan></text><rect x="13" y="48" width="38" height="3" rx="1.5" fill="#2b2838"/><rect x="13" y="48" width="25" height="3" rx="1.5" fill="#ff4d6d"/>') },
    clock: { bg: '#141414', art: svg('<circle cx="32" cy="32" r="20" fill="none" stroke="#fff" stroke-width="2.4"/><path d="M32 18v14l9 6" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M32 32 22 25" stroke="#ff5a36" stroke-width="1.6" stroke-linecap="round"/><circle cx="32" cy="32" r="2.2" fill="#fff"/>') },
    time: { bg: '#ffffff', art: svg('<rect x="10" y="27" width="44" height="10" rx="5" fill="#e6e8ec"/><rect x="10" y="27" width="31" height="10" rx="5" fill="#2f6fd8"/><path d="M13 45h2m8 0h2m8 0h2m8 0h2m8 0h2" stroke="#9aa1ab" stroke-width="2" stroke-linecap="round"/><text x="10" y="21" font-family="Arial, sans-serif" font-weight="700" font-size="9" fill="#1d1d1b">70%</text>') },
    'slug-2-title': { bg: '#1d1d1f', art: svg('<text x="32" y="40" text-anchor="middle" font-family="Georgia, serif" font-size="25" fill="#fff">Aa</text><path d="M16 47h32" stroke="#7a7a80" stroke-width="2" stroke-dasharray="3 3"/>') },
    lunch: { bg: '#e9dcc2', art: svg('<rect x="11" y="14" width="42" height="36" rx="3" fill="#f6efdf" stroke="#7d2a20" stroke-width="2"/><text x="32" y="38" text-anchor="middle" font-family="Courier New, monospace" font-weight="700" font-size="20" fill="#7d2a20">LL</text><path d="M17 44h30" stroke="#7d2a20" stroke-width="1.5" stroke-dasharray="2 2"/>') },
    // Older sites: their real logos
    hph: { bg: '#ffffff', art: logo('hph.png', 8) },
    robotics: { bg: '#ffffff', art: logo('robotics.png', 10) },
    ecotree: { bg: '#ffffff', art: logo('ecotree-fav.png', 7) },
    capstone: { bg: '#ececec', art: svg('<text x="32" y="44" text-anchor="middle" font-family="Georgia, serif" font-size="32" fill="#222">C</text><path d="M16 50h32" stroke="#222" stroke-width="1.5"/>') },
  };
})();
