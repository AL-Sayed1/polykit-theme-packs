// Aurora: two themes and the sky behind them. Classic script in the PolyKit window.
// The theme variables stay solid where PolyKit needs solid colour (sheets, menus); the sky is its own layer
// under the window, and the panels over it are frosted glass (styles/aurora.css).
PolyKitAddons.register('aurora', async (api) => {
  const ROUND = { '--radius-sm': '8px', '--radius-md': '13px', '--radius-lg': '20px' };

  const night = api.themes.register({
    id: 'night',
    label: 'Aurora',
    base: 'dark',
    swatch: { background: '#070B16', text: '#63F2C4' },
    vars: {
      ...ROUND,
      '--bg-app': '#060A14',
      '--bg-window': '#070B16',
      '--bg-canvas': '#070B16',
      '--bg-sidebar': 'rgba(7, 11, 24, 0.5)',
      '--bg-toolbar': 'rgba(7, 11, 24, 0.38)',
      '--bg-surface': 'rgba(14, 21, 40, 0.5)',
      '--bg-card': 'rgba(14, 21, 40, 0.5)',
      '--bg-card-subtle': 'rgba(10, 15, 30, 0.5)',
      '--bg-elevated': '#121A31',
      '--bg-input': 'rgba(5, 8, 18, 0.62)',
      '--bg-hover': 'rgba(200, 225, 255, 0.07)',
      '--bg-active-row': 'rgba(99, 242, 196, 0.14)',
      '--bg-segment': 'rgba(200, 225, 255, 0.07)',
      '--bg-segment-active': 'rgba(40, 56, 92, 0.9)',
      '--bg-hero': 'linear-gradient(120deg, rgba(10, 70, 66, 0.78) 0%, rgba(14, 34, 70, 0.74) 52%, rgba(86, 22, 62, 0.72) 100%)',
      '--hero-border': 'rgba(130, 240, 210, 0.3)',
      '--hero-text': '#F2F7FF',
      '--hero-muted': '#BBC8E6',
      '--hero-accent': '#63F2C4',
      '--hero-primary-bg': '#63F2C4',
      '--hero-primary-hover': '#8AF7D4',
      '--hero-primary-fg': '#03130E',
      '--hero-ai-fg': '#8CD2FF',
      '--border-hairline': 'rgba(190, 215, 255, 0.09)',
      '--border-medium': 'rgba(190, 215, 255, 0.14)',
      '--border-strong': 'rgba(190, 215, 255, 0.2)',
      '--text-primary': '#EDF2FF',
      '--text-secondary': '#AEBBD8',
      '--text-tertiary': '#94A2C2',
      '--accent': '#63F2C4',
      '--accent-hover': '#8AF7D4',
      '--accent-soft': 'rgba(99, 242, 196, 0.15)',
      '--accent-on': '#03130E',
      '--ai': '#8CD2FF',
      '--ai-hover': '#A9DEFF',
      '--ai-soft': 'rgba(140, 210, 255, 0.15)',
      '--ai-on': '#04111C',
      '--blue': '#8CD2FF',
      '--blue-soft': 'rgba(140, 210, 255, 0.15)',
      '--green': '#63F2C4',
      '--green-soft': 'rgba(99, 242, 196, 0.15)',
      '--amber': '#FFD27A',
      '--red': '#FF7A9A',
      '--red-fg': '#FF95AE',
      '--red-soft': 'rgba(255, 122, 154, 0.17)',
      '--course-c0': '#63F2C4', '--course-c1': '#8CD2FF', '--course-c2': '#FF8FB0',
      '--course-c3': '#C6F28A', '--course-c4': '#F2B5FF', '--course-c5': '#FFD27A',
      '--code-bg': 'rgba(5, 8, 18, 0.7)',
      '--shadow-card': '0 0 0 1px var(--border-hairline), 0 18px 40px -24px rgba(0, 0, 0, 0.8)',
      '--shadow-lg': '0 24px 60px -16px rgba(0, 0, 0, 0.75), 0 0 0 1px var(--border-strong)',
      '--kip-card-bg': 'linear-gradient(135deg, rgba(10, 52, 58, 0.72) 0%, rgba(10, 18, 38, 0.7) 60%, rgba(60, 18, 50, 0.66) 100%)',
      '--kip-card-border': 'rgba(130, 240, 210, 0.26)',
      '--kip-card-fill': 'linear-gradient(90deg, #3FD6A8 0%, #8CD2FF 55%, #FF8FB0 100%)',
    },
  });

  const dawn = api.themes.register({
    id: 'dawn',
    label: 'Aurora Dawn',
    base: 'light',
    swatch: { background: '#EEF2F8', text: '#07604F' },
    vars: {
      ...ROUND,
      '--bg-app': '#EDF1F8',
      '--bg-window': '#EEF2F8',
      '--bg-canvas': '#EEF2F8',
      '--bg-sidebar': 'rgba(255, 255, 255, 0.46)',
      '--bg-toolbar': 'rgba(255, 255, 255, 0.4)',
      '--bg-surface': 'rgba(255, 255, 255, 0.62)',
      '--bg-card': 'rgba(255, 255, 255, 0.62)',
      '--bg-card-subtle': 'rgba(255, 255, 255, 0.42)',
      '--bg-elevated': '#FFFFFF',
      '--bg-input': 'rgba(255, 255, 255, 0.82)',
      '--bg-hover': 'rgba(20, 32, 64, 0.05)',
      '--bg-active-row': 'rgba(11, 122, 104, 0.11)',
      '--bg-segment': 'rgba(20, 32, 64, 0.06)',
      '--bg-segment-active': '#FFFFFF',
      '--bg-hero': 'linear-gradient(120deg, rgba(12, 92, 86, 0.92) 0%, rgba(22, 52, 104, 0.9) 55%, rgba(132, 46, 92, 0.9) 100%)',
      '--hero-border': 'rgba(11, 122, 104, 0.3)',
      '--hero-text': '#F7FAFF',
      '--hero-muted': '#D3DDF2',
      '--hero-accent': '#7FF5D2',
      '--hero-primary-bg': '#7FF5D2',
      '--hero-primary-hover': '#A1F8DE',
      '--hero-primary-fg': '#03130E',
      '--border-hairline': 'rgba(20, 32, 64, 0.08)',
      '--border-medium': 'rgba(20, 32, 64, 0.12)',
      '--border-strong': 'rgba(20, 32, 64, 0.18)',
      '--text-primary': '#141B33',
      '--text-secondary': '#424D6B',
      '--text-tertiary': '#465170',
      '--accent': '#07604F',
      '--accent-hover': '#054A3D',
      '--accent-soft': 'rgba(11, 122, 104, 0.12)',
      '--accent-on': '#FFFFFF',
      '--ai': '#184A86',
      '--ai-soft': 'rgba(31, 95, 168, 0.11)',
      '--blue': '#184A86',
      '--green': '#07604F',
      '--red': '#B0304F',
      '--red-fg': '#A3284A',
      '--course-c0': '#07604F', '--course-c1': '#184A86', '--course-c2': '#B0406A',
      '--course-c3': '#46610C', '--course-c4': '#7A3F9A', '--course-c5': '#7A4B08',
      '--code-bg': 'rgba(255, 255, 255, 0.8)',
      '--shadow-card': '0 0 0 1px var(--border-hairline), 0 16px 36px -22px rgba(30, 50, 100, 0.35)',
      '--kip-card-bg': 'linear-gradient(135deg, rgba(220, 248, 240, 0.8) 0%, rgba(232, 240, 255, 0.78) 55%, rgba(252, 230, 240, 0.78) 100%)',
      '--kip-card-border': 'rgba(11, 122, 104, 0.22)',
      '--kip-card-fill': 'linear-gradient(90deg, #0B7A68 0%, #1F5FA8 55%, #B0406A 100%)',
    },
  });

  const OURS = new Set([night, dawn]);
  const html = document.documentElement;
  const drifting = () => api.storage.get('drift', true) !== false;
  let sky = null;
  let box = null;

  const build = () => {
    const el = document.createElement('div');
    el.className = 'aurora-sky';
    el.setAttribute('aria-hidden', 'true');
    for (const part of ['aurora-stars', 'aurora-stars aurora-stars-far', 'aurora-ribbon aurora-ribbon-a', 'aurora-ribbon aurora-ribbon-b', 'aurora-ribbon aurora-ribbon-c', 'aurora-ribbon aurora-ribbon-d', 'aurora-horizon']) {
      const span = document.createElement('span');
      span.className = part;
      el.appendChild(span);
    }
    return el;
  };

  const sync = () => {
    const on = OURS.has(html.getAttribute('data-pk-theme') || '');
    html.classList.toggle('aurora-on', on);
    html.classList.toggle('aurora-still', on && !drifting());
    if (on && !sky) {
      sky = build();
      document.body.prepend(sky);
    } else if (!on && sky) {
      sky.remove();
      sky = null;
    }
    if (box) box.checked = drifting();
    // The switch is there while one of these themes is on. PolyKit gives an addon's rows a card of their own, which goes with it.
    for (const el of [row, row.parentElement]) el?.classList.toggle('hidden', !on);
  };

  const row = api.settings.addRow({
    section: 'appearance',
    title: 'Aurora: let the sky drift',
    description: 'The northern lights move slowly behind the window. Turn this off for a still sky.',
    html: '<input type="checkbox" class="toggle-switch" id="aurora-drift-toggle" aria-label="Let the sky drift">',
  });
  box = row.querySelector('#aurora-drift-toggle');
  box.checked = drifting();
  box.addEventListener('change', () => {
    api.storage.set('drift', box.checked);
    sync();
  });

  new MutationObserver(sync).observe(html, { attributes: true, attributeFilter: ['data-pk-theme'] });
  sync();
});
