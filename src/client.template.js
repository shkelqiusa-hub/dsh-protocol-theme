// dsh-protocol-theme — Browser-Hälfte. Erzeugt von scripts/build.mjs (nicht von Hand bearbeiten).
window.__ModuleLoader__.load({
  id: 'dsh-protocol-theme',
  factory: (require) => {
    const React = require('react');
    const inject = ['theme', 'slots', 'locale'];

    const SOURCE = 'dsh-protocol-theme';
    const STORAGE_KEY = 'dsh-protocol-theme.enabled';
    const VARIANT_KEY = 'dsh-protocol-theme.variant';
    const WHALE_KEY = 'dsh-protocol-theme.hideWhale';
    const LOCALE_NS = 'dsh-protocol-theme';
    const ATTR = 'data-dsh-protocol';
    const WHALE_ATTR = 'data-dsh-protocol-whale';
    const THEME_CSS = /*__THEME_CSS__*/;
    const TOKENS = /*__TOKENS__*/;

    const LOCALES = {
      de: {
        'nav': 'Protocol-Theme',
        'title': 'Protocol-Theme',
        'description': 'Ruhiges Dark-Theme mit Seidenwelle, Haarlinien und Inter-Schrift. Die DSH-Farben und das DeepSeek-Blau bleiben erhalten.',
        'enabled.title': 'Protocol-Theme aktivieren',
        'enabled.description': 'Ausschalten stellt sofort das Original-Aussehen wieder her. Es werden keine Daten gesendet.',
        'dark.title': 'Benötigt den Dunkelmodus',
        'dark.description': 'Das Theme wirkt nur, wenn unter Allgemein → Darstellung „Dunkel“ aktiv ist.',
        'dark.action': 'Auf Dunkel umstellen',
        'variant.title': 'Farbtiefe',
        'variant.description': 'Original-Grau behält die DSH-Hintergründe exakt bei. Protocol-Schwarz ist tiefer wie in der Vorlage.',
        'variant.original': 'Original-Grau',
        'variant.deep': 'Protocol-Schwarz',
        'whale.title': 'Delfin auf der Startseite ausblenden',
        'whale.description': 'Blendet den springenden Delfin oben auf der Startseite aus. Gilt nur, solange das Theme aktiv ist.',
      },
      en: {
        'nav': 'Protocol theme',
        'title': 'Protocol theme',
        'description': 'A calm dark theme with a silk wave, hairlines and Inter. DSH colors and DeepSeek blue stay intact.',
        'enabled.title': 'Enable Protocol theme',
        'enabled.description': 'Turning it off restores the original look immediately. No data is sent.',
        'dark.title': 'Needs dark mode',
        'dark.description': 'The theme applies only while General → Appearance is set to Dark.',
        'dark.action': 'Switch to Dark',
        'variant.title': 'Depth',
        'variant.description': 'Original gray keeps the DSH backgrounds exactly. Protocol black goes deeper, like the reference.',
        'variant.original': 'Original gray',
        'variant.deep': 'Protocol black',
        'whale.title': 'Hide the dolphin on the start page',
        'whale.description': 'Hides the leaping dolphin at the top of the start page. Applies only while the theme is active.',
      },
    };
    let translate = (key) => LOCALES.en[key] ?? key;

    // ---- Zustand (an/aus) ----
    const readEnabled = () => {
      try { return localStorage.getItem(STORAGE_KEY) !== '0'; } catch { return true; }
    };
    const readVariant = () => {
      try { return localStorage.getItem(VARIANT_KEY) === 'deep' ? 'deep' : 'original'; } catch { return 'original'; }
    };
    const readHideWhale = () => {
      try { return localStorage.getItem(WHALE_KEY) === '1'; } catch { return false; }
    };
    let state = { enabled: readEnabled(), dark: true, variant: readVariant(), hideWhale: readHideWhale() };
    const listeners = new Set();
    const getState = () => state;
    const subscribe = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };
    const setState = (next) => {
      if (next.enabled === state.enabled && next.dark === state.dark && next.variant === state.variant && next.hideWhale === state.hideWhale) return;
      state = next;
      for (const fn of listeners) fn();
    };

    // ---- Stylesheet ----
    function ensureStyle() {
      if (document.head.querySelector('style[data-plugin-css="dsh-protocol-theme"]')) return;
      const style = document.createElement('style');
      style.dataset.plugin = SOURCE;
      style.dataset.pluginCss = SOURCE;
      style.textContent = THEME_CSS + SETTINGS_CSS;
      document.head.appendChild(style);
    }
    function removeStyle() {
      document.head.querySelectorAll('style[data-plugin-css="dsh-protocol-theme"]').forEach((n) => n.remove());
    }

    const SETTINGS_CSS = `
.dshp-settings{display:flex;flex-direction:column;width:100%;color:var(--dsw-alias-label-primary)}
.dshp-head{display:flex;flex-direction:column;gap:8px;padding:8px 0 22px}
.dshp-head .dshp-title{font-size:18px;line-height:26px;font-weight:600;letter-spacing:-.02em}
.dshp-preview{height:120px;border-radius:14px;margin:6px 0 4px;border:1px solid rgba(255,255,255,.08);background:#0b0c0f var(--p-wave-preview) 60% 35%/cover no-repeat;position:relative;overflow:hidden}
.dshp-preview::after{content:"Ins Unbekannte";position:absolute;left:18px;bottom:14px;font:300 22px/1 "Inter Protocol",system-ui,sans-serif;letter-spacing:-.03em;color:#eef2f8}
.dshp-title{font-size:14px;line-height:22px;font-weight:500}
.dshp-desc{color:var(--dsw-alias-label-secondary);font-size:13px;line-height:20px}
.dshp-row{display:flex;align-items:center;justify-content:space-between;gap:24px;padding:18px 0;border-top:1px solid var(--dsw-alias-border-l1)}
.dshp-text{display:flex;flex-direction:column;gap:4px;min-width:0}
.dshp-switch{position:relative;flex:none;box-sizing:border-box;width:42px;height:24px;border:1px solid var(--dsw-alias-border-l2);border-radius:999px;background:var(--dsw-alias-interactive-bg-hover);cursor:pointer;padding:0;transition:background-color .15s,border-color .15s}
.dshp-switch.dshp-on{background:#4d6bfe;border-color:transparent}
.dshp-knob{position:absolute;top:2px;left:2px;width:18px;height:18px;border-radius:50%;background:#f4f6f9;box-shadow:0 1px 2px rgb(0 0 0/.3);transition:transform .15s}
.dshp-switch.dshp-on .dshp-knob{transform:translateX(18px)}
.dshp-switch:focus-visible,.dshp-btn:focus-visible{outline:2px solid rgba(86,134,254,.6);outline-offset:2px}
.dshp-segs{flex:none;display:inline-flex;padding:3px;gap:3px;border-radius:11px;border:1px solid var(--dsw-alias-border-l2);background:rgba(255,255,255,.02)}
.dshp-seg{height:28px;padding:0 12px;border:0;border-radius:8px;background:transparent;color:var(--dsw-alias-label-secondary);font:500 12.5px/1 inherit;cursor:pointer;white-space:nowrap}
.dshp-seg:hover:not(:disabled){color:var(--dsw-alias-label-primary);background:rgba(255,255,255,.04)}
.dshp-seg-on{background:rgba(86,134,254,.16);color:#fff;box-shadow:inset 0 0 0 1px rgba(86,134,254,.5)}
.dshp-seg:disabled{opacity:.45;cursor:not-allowed}
.dshp-seg:focus-visible{outline:2px solid rgba(86,134,254,.6);outline-offset:2px}
.dshp-btn{flex:none;height:30px;padding:0 14px;border-radius:9px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-button-primary-fill);color:var(--dsw-alias-label-primary-foreground);font:500 13px/1 inherit;cursor:pointer}
`;

    // ---- Token-Layer (offizielle Theme-API) ----
    const toModes = (tokens) => {
      const modes = {};
      for (const [name, value] of Object.entries(tokens)) modes[name] = { light: value, dark: value };
      return modes;
    };
    const MODES = { deep: toModes(TOKENS.deep), original: toModes(TOKENS.original) };

    function apply(ctx) {
      let layer = null;
      let layerVariant = null;
      let busy = false;

      ctx.effect(() => {
        const off = ctx.locale.register(LOCALE_NS, LOCALES);
        return typeof off === 'function' ? off : undefined;
      }, 'dsh-protocol-theme: locale');
      translate = ctx.locale.bind(LOCALE_NS);

      // Synchronisiert Token-Layer + body-Attribut mit (an/aus) × (dunkel/hell).
      const sync = (snapshot) => {
        if (busy) return;
        busy = true;
        try {
          const snap = snapshot ?? ctx.theme.getTheme();
          const dark = snap?.active?.colorScheme === 'dark';
          setState({ ...state, dark });
          const want = state.enabled && dark;
          if (want) {
            ensureStyle();
            if (!layer || layerVariant !== state.variant) {
              layer = ctx.theme.overrideTokens(SOURCE, MODES[state.variant]);
              layerVariant = state.variant;
            }
            document.body.setAttribute(ATTR, state.variant);
            if (state.hideWhale) document.body.setAttribute(WHALE_ATTR, 'off');
            else document.body.removeAttribute(WHALE_ATTR);
          } else {
            if (layer) { const dispose = layer; layer = null; layerVariant = null; dispose(); }
            document.body.removeAttribute(ATTR);
            document.body.removeAttribute(WHALE_ATTR);
          }
        } finally {
          busy = false;
        }
      };

      ctx.effect(() => {
        ensureStyle();
        sync();
        const off = ctx.on('theme/change', (snapshot) => sync(snapshot));
        // Falls der Host Styles neu aufbaut (Theme-Wechsel, HMR), Stylesheet selbst heilen.
        const heal = new MutationObserver(() => {
          if (state.enabled && state.dark) ensureStyle();
        });
        heal.observe(document.head, { childList: true });
        return () => {
          off?.();
          heal.disconnect();
          if (layer) { const dispose = layer; layer = null; dispose(); }
          document.body.removeAttribute(ATTR);
          removeStyle();
        };
      }, 'dsh-protocol-theme: presentation');

      const setEnabled = (value) => {
        try { localStorage.setItem(STORAGE_KEY, value ? '1' : '0'); } catch { /* Speicher gesperrt – gilt dann nur für diese Sitzung */ }
        setState({ ...state, enabled: value });
        sync();
      };
      const setVariant = (value) => {
        try { localStorage.setItem(VARIANT_KEY, value); } catch { /* nur für diese Sitzung */ }
        setState({ ...state, variant: value });
        sync();
      };
      const setHideWhale = (value) => {
        try { localStorage.setItem(WHALE_KEY, value ? '1' : '0'); } catch { /* nur fuer diese Sitzung */ }
        setState({ ...state, hideWhale: value });
        sync();
      };
      const switchToDark = () => {
        try { ctx.theme.setTheme('dark'); } catch { /* ältere Hosts */ }
      };

      function ProtocolSettings() {
        const { enabled, dark, variant, hideWhale } = React.useSyncExternalStore(subscribe, getState, getState);
        const seg = (value) => React.createElement('button', {
          type: 'button', role: 'radio', 'aria-checked': variant === value,
          className: 'dshp-seg' + (variant === value ? ' dshp-seg-on' : ''),
          disabled: !enabled, onClick: () => setVariant(value),
        }, translate('variant.' + value));
        const row = (children) => React.createElement('div', { className: 'dshp-row' }, ...children);
        const text = (title, desc) => React.createElement('div', { className: 'dshp-text' },
          React.createElement('div', { className: 'dshp-title' }, title),
          React.createElement('div', { className: 'dshp-desc' }, desc));
        return React.createElement('div', { className: 'dshp-settings', style: { '--p-wave-preview': 'var(--p-wave)' } },
          React.createElement('div', { className: 'dshp-head' },
            React.createElement('div', { className: 'dshp-title' }, translate('title')),
            React.createElement('div', { className: 'dshp-desc' }, translate('description')),
            React.createElement('div', { className: 'dshp-preview', 'aria-hidden': true })),
          row([
            text(translate('enabled.title'), translate('enabled.description')),
            React.createElement('button', {
              type: 'button', role: 'switch', 'aria-checked': enabled, 'aria-label': translate('enabled.title'),
              className: 'dshp-switch' + (enabled ? ' dshp-on' : ''),
              onClick: () => setEnabled(!enabled),
            }, React.createElement('span', { className: 'dshp-knob' })),
          ]),
          row([
            text(translate('variant.title'), translate('variant.description')),
            React.createElement('div', { className: 'dshp-segs', role: 'radiogroup', 'aria-label': translate('variant.title') }, seg('original'), seg('deep')),
          ]),
          row([
            text(translate('whale.title'), translate('whale.description')),
            React.createElement('button', {
              type: 'button', role: 'switch', 'aria-checked': hideWhale, 'aria-label': translate('whale.title'),
              className: 'dshp-switch' + (hideWhale ? ' dshp-on' : ''),
              onClick: () => setHideWhale(!hideWhale),
            }, React.createElement('span', { className: 'dshp-knob' })),
          ]),
          dark ? null : row([
            text(translate('dark.title'), translate('dark.description')),
            React.createElement('button', { type: 'button', className: 'dshp-btn', onClick: switchToDark }, translate('dark.action')),
          ]));
      }

      ctx.slots.inject('settings.section', () => ctx.slots.register({
        name: 'settings.section',
        id: 'protocol-theme',
        order: 24,
        label: () => translate('nav'),
      }, ProtocolSettings));
    }

    return { apply, inject };
  },
});
