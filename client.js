/**
 * Haruno Sakura theme for the DSH Web GUI (Client half).
 *
 * The built-in Light / Dark / System appearance preference keeps owning which
 * base palette is active. This plugin stacks one token override layer on top
 * of it: light appearance always renders Sakura Bloom, while dark appearance
 * renders Sakura Dusk or Night Sakura. Tokens are alias-layer values only; the
 * dark-variant choice lives in General Settings and is stored in the profile
 * configuration, not in a browser.
 */
window.__ModuleLoader__.load({
  id: 'dsh-harunosakura-theme',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    const PKG = 'dsh-harunosakura-theme'
    const NS = 'dsh-harunosakura-theme'
    // Loader entry id (see cordis.patch.yml) — also the settings namespace of
    // this plugin's Host Config, which is where the dark variant lives.
    const ENTRY_ID = 'harunosakura-theme'

    /**
     * Sakura palettes. Each palette carries the same roles; the `roles()`
     * projection below maps them onto the Web client's alias tokens.
     *
     * Palette intention: warm cream paper and blossom ink in the light scheme,
     * plum dusk and moonlit wisteria in the two dark schemes. `skra` is the
     * blossom brand ink, while `leaf` and `foam` stay a young-leaf green and a
     * stalk teal so success and links do not disappear into the pink.
     */
    const PALETTE = {
      bloom: {
        base: '#fdf6f3', surface: '#fffbfa', overlay: '#f8e9e7', layer3: '#f3dedf',
        sidebar: '#fbf0ee', code: '#f9efee', banner: '#f4e4e3', inline: '#f7eae8',
        module: '#f7e7e5', bubble: '#f9e6ea', bubbleHi: '#f2d3db', hero: '#f1dce1',
        text: '#443039', subtle: '#6a4f59', muted: '#735863',
        skra: '#a83258', love: '#a8352e', gold: '#81530d',
        leaf: '#306944', foam: '#246863', iris: '#784c8a',
        hlLow: '#fbf1f0', hlMed: '#efdade', hlHigh: '#e3c8ce',
      },
      dusk: {
        base: '#1e151a', surface: '#271c22', overlay: '#33242c', layer3: '#3f2d36',
        sidebar: '#231920', code: '#231920', banner: '#2c2027', inline: '#2c2027',
        module: '#2f222a', bubble: '#33242c', bubbleHi: '#402e38', hero: '#3f2d36',
        text: '#f7e9e9', subtle: '#d4b8c0', muted: '#b3a0a9',
        skra: '#f2a3ba', love: '#f28b80', gold: '#e9b76f',
        leaf: '#93cba1', foam: '#8fc7bd', iris: '#d3a6dc',
        hlLow: '#261a20', hlMed: '#46313b', hlHigh: '#594050',
      },
      night: {
        base: '#16131d', surface: '#1f1a29', overlay: '#2a2336', layer3: '#352c43',
        sidebar: '#1b1724', code: '#1d1827', banner: '#272134', inline: '#272134',
        module: '#292232', bubble: '#2e263b', bubbleHi: '#3a2f49', hero: '#352b44',
        text: '#f0e8f6', subtle: '#cbbbd8', muted: '#a897b6',
        skra: '#f4a6c2', love: '#f78f8f', gold: '#ecc37b',
        leaf: '#92c9a5', foam: '#90cbd5', iris: '#c9a8f2',
        hlLow: '#1c1725', hlMed: '#382e46', hlHigh: '#4a3c5b',
      },
    }

    /** Dark material shared by hover cards, toasts and tooltips in both schemes. */
    const DEEP = {
      bg: '#3a2832', text: '#fdf6f3', subtle: '#e2c7ce', muted: '#b99ba5',
      skra: '#f7b3c8', iris: '#e2b8ef', love: '#ff9a8f',
    }

    const alpha = (hex, percent) => `color-mix(in srgb, ${hex} ${percent}%, transparent)`
    const mix = (a, b, percent) => `color-mix(in srgb, ${a} ${percent}%, ${b})`
    /** Shift a color toward black on light schemes and toward white on dark ones. */
    const lift = (hex, isDark, percent) => isDark ? mix(hex, '#ffffff', percent) : mix(hex, '#000000', percent)

    /**
     * Project one palette onto the tokens the Web client consumes.
     * @param {typeof PALETTE.bloom} p palette roles.
     * @param {boolean} isDark whether this palette is being worn as dark.
     * @returns {Record<string, string>} CSS custom property values.
     */
    function roles(p, isDark) {
      const onBrand = isDark ? p.base : p.surface
      const selectedFill = mix(p.overlay, p.skra, isDark ? 82 : 86)
      return {
        // Base surfaces.
        '--dsw-alias-bg-base': p.base,
        '--dsw-alias-bg-layer-1': p.surface,
        '--dsw-alias-bg-layer-2': p.overlay,
        '--dsw-alias-bg-layer-3': p.layer3,
        '--dsw-alias-bg-overlay': p.overlay,
        '--dsw-alias-bg-document-preview': isDark ? p.base : p.overlay,
        '--dsw-alias-label-document-preview': p.subtle,
        '--dsw-alias-bg-document-selection': alpha(p.skra, 30),
        '--dsw-alias-bg-module-platform': p.module,
        '--dsw-alias-bg-multi-select': p.module,
        '--dsw-alias-bg-skeleton': alpha(p.text, isDark ? 8 : 5),
        '--dsw-alias-bg-mask-drop': alpha(p.surface, 72),
        '--dsw-alias-settings-card-fill': p.surface,
        '--dsw-alias-settings-card-stroke': alpha(p.text, isDark ? 16 : 12),

        // Borders derive from the text tone so they read as plum, not gray.
        '--dsw-alias-border-l1': alpha(p.text, isDark ? 6 : 4),
        '--dsw-alias-border-l2': alpha(p.text, isDark ? 12 : 10),
        '--dsw-alias-border-l2-darkmode-thin': alpha(p.text, 12),
        '--dsw-alias-border-l3': alpha(p.text, isDark ? 16 : 12),
        '--dsw-alias-border-l4': alpha(p.text, isDark ? 22 : 16),
        '--dsw-alias-border-selected': p.skra,

        // Brand: switches, checkboxes, send and primary buttons wear blossom.
        '--dsw-alias-brand-primary': p.skra,
        '--dsw-alias-brand-primary-invert': isDark ? p.base : p.surface,
        '--dsw-alias-brand-text': p.text,
        '--dsw-alias-brand-primary-new-colorprimary-new-color': p.skra,
        '--dsw-alias-button-primary-fill': p.skra,
        '--dsw-alias-button-primary-hover': lift(p.skra, isDark, 86),
        '--dsw-alias-button-primary-dimmed': isDark ? p.hlLow : p.overlay,
        '--dsw-alias-button-contrast-fill': p.text,
        '--dsw-alias-button-elevated-fill': p.surface,
        '--dsw-alias-button-floating-fill': p.surface,
        '--dsw-alias-button-floating-hover': p.overlay,
        '--dsw-alias-button-ghost-active-border': isDark ? p.hlMed : p.hlHigh,
        '--dsw-alias-button-ghost-active-fill': selectedFill,
        '--dsw-alias-button-ghost-active-hover': mix(p.overlay, p.skra, isDark ? 74 : 78),
        // The composer's send/stop control rides the info-fill seat; in this
        // theme it should read as blossom, not as a cool secondary accent.
        '--dsw-alias-button-info-fill': p.skra,
        '--dsw-alias-button-info-hover': lift(p.skra, isDark, 86),
        '--dsw-alias-button-tool-bar-fill': alpha('#3b2730', isDark ? 58 : 40),
        '--dsw-alias-button-tool-bar-fill-invisible': alpha('#3b2730', isDark ? 38 : 30),
        '--dsw-alias-button-tool-bar-hover': alpha('#3b2730', isDark ? 68 : 52),

        // Labels.
        '--dsw-alias-label-primary': p.text,
        '--dsw-alias-label-primary-bluish': p.text,
        '--dsw-alias-label-primary-dimmed': p.text,
        '--dsw-alias-label-primary-foreground': onBrand,
        '--dsw-alias-label-primary-inverted': onBrand,
        '--dsw-alias-label-secondary': p.subtle,
        '--dsw-alias-label-tertiary': p.muted,
        '--dsw-alias-label-caption': p.muted,
        '--dsw-alias-label-dimmed': p.hlHigh,
        '--dsw-alias-label-on-color': onBrand,
        '--dsw-alias-label-shimmer': alpha(p.text, isDark ? 45 : 22),
        // Running-status shimmer: blossom base with wisteria sweeping through.
        '--dsw-alias-label-deep-diving': p.skra,
        '--dsw-alias-label-deep-diving-shimmer': mix(p.skra, p.iris, 60),
        '--dsw-alias-menu-icon': p.subtle,
        '--dsw-alias-link': p.foam,
        // Selection needs a fill step and a border that survives the tint.
        '--dsw-alias-appearance-selected-fill': selectedFill,
        '--dsw-alias-appearance-selected-border': mix(p.skra, p.text, 55),

        // Cards, charts and hover cards.
        '--dsw-alias-card-fill': p.surface,
        '--dsw-alias-card-fill-hover': p.overlay,
        '--dsw-alias-card-tile-fill': alpha(p.text, isDark ? 6 : 5),
        '--dsw-alias-chart-messages': p.skra,
        '--dsw-alias-chart-system': p.muted,
        '--dsw-alias-chart-tools': p.foam,
        '--dsw-alias-hovercard-bg': DEEP.bg,
        '--dsw-alias-hovercard-label-primary': DEEP.text,
        '--dsw-alias-hovercard-label-secondary': DEEP.subtle,
        '--dsw-alias-hovercard-label-tertiary': DEEP.muted,
        '--dsw-alias-hovercard-state-done': DEEP.iris,
        '--dsw-alias-hovercard-state-error': DEEP.love,

        // State colors. Pink is brand, coral is error, leaf green is success.
        '--dsw-alias-state-error-primary': p.love,
        '--dsw-alias-state-error-secondary': isDark ? lift(p.love, true, 78) : mix(p.love, p.text, 82),
        '--dsw-alias-state-success-primary': p.leaf,
        '--dsw-alias-state-success-secondary': lift(p.leaf, isDark, 80),
        '--dsw-alias-state-success-tertiary': alpha(p.leaf, isDark ? 18 : 14),
        '--dsw-alias-state-warn-primary': p.gold,
        '--dsw-alias-state-warn-secondary': lift(p.gold, isDark, 80),
        '--dsw-alias-state-warn-label': isDark ? p.gold : mix(p.gold, p.text, 82),
        '--dsw-alias-state-warn-tertiary': alpha(p.gold, isDark ? 16 : 14),
        '--dsw-alias-state-idle-primary': p.muted,
        '--dsw-alias-state-done-primary': p.iris,
        // Business dynamics (view tabs, caret, focus rings, tags) ride blossom
        // alongside brand; done stays wisteria so completion keeps its own hue.
        '--dsw-alias-state-business-primary': p.skra,
        '--dsw-alias-state-business-tertiary': alpha(p.skra, isDark ? 18 : 14),

        // Interactive layers.
        '--dsw-alias-interactive-bg-hover': alpha(p.text, isDark ? 8 : 6),
        '--dsw-alias-interactive-bg-active': alpha(p.text, isDark ? 14 : 10),
        '--dsw-alias-interactive-bg-hover-accent': alpha(p.text, isDark ? 20 : 14),
        '--dsw-alias-interactive-bg-hover-solid': p.overlay,
        '--dsw-alias-interactive-bg-hover-danger': alpha(p.love, isDark ? 16 : 8),

        // Markdown, code and JSON.
        '--dsw-alias-markdown-code-block': p.code,
        '--dsw-alias-markdown-code-block-banner': p.banner,
        '--dsw-alias-markdown-code-segment-selected': isDark ? p.overlay : p.surface,
        '--dsw-alias-markdown-code-segment-unselected': p.code,
        '--dsw-alias-markdown-inline-code': p.inline,
        '--dsw-alias-markdown-placeholder': isDark ? p.banner : p.overlay,
        '--dsw-alias-markdown-tag': isDark ? p.layer3 : p.banner,
        '--dsw-alias-markdown-citation': p.overlay,
        '--dsw-alias-json-tree-string': p.gold,
        '--dsw-alias-json-tree-number': p.iris,
        '--dsw-alias-json-tree-keyword': p.leaf,
        '--dsw-alias-json-tree-property': p.foam,
        '--dsw-alias-json-tree-punctuation': p.subtle,
        '--dsw-alias-json-tree-icon': p.muted,
        '--dsw-alias-json-tree-hover': alpha(p.text, 5),

        // Diff fills.
        '--dsw-alias-code-diff-added': alpha(p.leaf, isDark ? 14 : 10),
        '--dsw-alias-code-diff-deleted': alpha(p.love, isDark ? 14 : 10),
        '--dsw-alias-file-diff-added-bg': mix(p.leaf, p.base, isDark ? 18 : 10),
        '--dsw-alias-file-diff-added-gutter': mix(p.leaf, p.base, isDark ? 14 : 8),
        '--dsw-alias-file-diff-added-marker': p.leaf,
        '--dsw-alias-file-diff-deleted-bg': mix(p.love, p.base, isDark ? 16 : 9),
        '--dsw-alias-file-diff-deleted-gutter': mix(p.love, p.base, isDark ? 12 : 7),
        '--dsw-alias-file-diff-deleted-marker': p.love,

        // Scrollbars, switches and illustrations.
        '--dsw-alias-scrollbar-bg-l1': p.hlMed,
        '--dsw-alias-scrollbar-bg-l2': isDark ? p.hlMed : p.hlHigh,
        '--dsw-alias-scrollbar-hover-l1': p.hlHigh,
        '--dsw-alias-scrollbar-hover-l2': isDark ? p.hlHigh : p.muted,
        '--dsw-alias-switch-thumb': isDark ? p.subtle : p.surface,
        '--dsw-alias-illustration-background': p.hlLow,
        '--dsw-alias-illustration-backing': p.hlMed,
        '--dsw-alias-illustration-surface': p.overlay,
        '--dsw-alias-illustration-inset': isDark ? p.hlMed : p.surface,
        '--dsw-alias-illustration-shadow': p.hlMed,
        '--dsw-alias-illustration-detail': p.muted,

        // Onboarding materials.
        '--dsw-alias-onboarding-accent': p.skra,
        '--dsw-alias-onboarding-card-fill': alpha(p.surface, 80),
        '--dsw-alias-onboarding-secondary-fill': p.surface,
        '--dsw-alias-onboarding-checkbox-border': alpha(p.text, 20),
        // The onboarding card outlines interpolate these three stop lists; keep
        // them in the sakura range instead of leaving blue, violet and cyan.
        '--dsw-gradient-onboarding-violet-stops': `${p.iris} 33.102%, ${mix(p.iris, p.skra, 55)} 50.954%, ${mix(p.skra, p.surface, 35)} 85.326%, ${p.iris}`,
        '--dsw-gradient-onboarding-blue-stops': `${p.skra} 18.75%, ${mix(p.skra, p.iris, 50)} 51.78%, ${mix(p.skra, p.surface, 30)} 86.252%, ${p.skra}`,
        '--dsw-gradient-onboarding-cyan-stops': `${p.foam} 21.154%, ${mix(p.foam, p.leaf, 50)} 50.954%, ${mix(p.foam, p.surface, 30)} 85.326%, ${p.foam}`,

        // Overlays that stay dark in both schemes.
        '--dsw-alias-toast-bg': DEEP.bg,
        '--dsw-alias-toast-label': DEEP.text,
        '--dsw-alias-toast-action': DEEP.skra,
        '--dsw-alias-tooltip-bg': DEEP.bg,
        '--dsw-alias-tooltip-label': DEEP.text,
        '--dsw-alias-tooltip-key-bg': mix(DEEP.bg, '#ffffff', 82),
        '--dsw-alias-trajectory-accent': p.skra,
        '--dsw-alias-turn-trigger-bg': isDark ? p.overlay : p.code,
        '--dsw-alias-turn-trigger-bg-hover': isDark ? p.layer3 : p.banner,

        // Sidebar and other --dsw-specific seats.
        '--dsw-specific-sidebar-fill': p.sidebar,
        '--dsw-specific-sidebar-nav-item-active': p.overlay,
        '--dsw-specific-sidebar-nav-item-active-accent': alpha(p.skra, isDark ? 20 : 16),
        '--dsw-specific-sidebar-tint': isDark
          ? `color-mix(in srgb, ${p.sidebar} 48%, transparent)`
          : `color-mix(in srgb, color-mix(in srgb, ${p.sidebar} 97%, ${p.skra}) 40%, transparent)`,
        '--dsw-specific-sidebar-wash-bottom': alpha(p.leaf, isDark ? 7 : 8),
        '--dsw-specific-sidebar-wash-bottom-clear': 'transparent',
        '--dsw-specific-sidebar-wash-top': alpha(p.skra, isDark ? 8 : 10),
        '--dsw-specific-sidebar-wash-top-clear': 'transparent',
        '--dsw-specific-sidebar-glass-collapsed-fill': isDark
          ? 'rgba(255, 255, 255, 0.15)'
          : 'transparent',
        '--dsw-specific-sidebar-glass-collapsed-hover': isDark
          ? 'rgba(255, 255, 255, 0.20)'
          : alpha(p.text, 6),
        '--dsw-specific-sidebar-glass-fill': isDark
          ? 'rgba(255, 255, 255, 0.15)'
          : 'rgba(255, 251, 250, 0.55)',
        '--dsw-specific-sidebar-glass-hover': isDark
          ? 'rgba(255, 255, 255, 0.20)'
          : 'rgba(255, 251, 250, 0.30)',
        '--dsw-specific-bubble': p.bubble,
        '--dsw-specific-bubble-highlight': p.bubbleHi,
        '--dsw-specific-tip': p.overlay,
        '--dsw-specific-selector': p.overlay,
        '--dsw-specific-input-major': p.surface,
        '--dsw-specific-login-input': isDark ? p.hlLow : p.overlay,
        '--dsw-specific-guide-hero': p.hero,
        '--dsw-specific-file-upload-track': alpha(p.text, isDark ? 10 : 8),
        '--dsw-specific-sidebar-right-flash': p.skra,

        // Menu material and header fill.
        '--dsw-menu-surface-fill': alpha(p.surface, isDark ? 64 : 72),
        '--dsw-alias-menu-group-header-fill': alpha(isDark ? p.overlay : p.surface, 94),

        // Syntax highlighting (shiki css-variables theme).
        '--shiki-foreground': p.text,
        '--shiki-background': p.code,
        '--shiki-token-constant': p.gold,
        '--shiki-token-string': p.gold,
        '--shiki-token-comment': p.muted,
        '--shiki-token-keyword': p.skra,
        '--shiki-token-parameter': p.foam,
        '--shiki-token-function': p.iris,
        '--shiki-token-string-expression': p.gold,
        '--shiki-token-punctuation': p.subtle,
        '--shiki-token-link': p.foam,
      }
    }

    const LIGHT_ROLES = roles(PALETTE.bloom, false)

    /**
     * Build one `overrideTokens` layer: Bloom for light, the chosen dark
     * variant for dark. Every token needs both modes.
     * @param {string} darkVariant `dusk` or `night`.
     * @returns {Record<string, { light: string, dark: string }>} token layer.
     */
    function buildLayer(darkVariant) {
      const darkRoles = roles(PALETTE[darkVariant] || PALETTE.dusk, true)
      const layer = {}
      for (const name of Object.keys(LIGHT_ROLES)) {
        layer[name] = { light: LIGHT_ROLES[name], dark: darkRoles[name] }
      }
      return layer
    }

    const isVariant = (id) => id === 'dusk' || id === 'night'

    /** Variant cards: id, palette chips, and whether the palette is dark. */
    const VARIANTS = [
      {
        id: 'bloom', dark: false,
        chips: [PALETTE.bloom.base, PALETTE.bloom.overlay, PALETTE.bloom.skra, PALETTE.bloom.iris, PALETTE.bloom.leaf],
      },
      {
        id: 'dusk', dark: true,
        chips: [PALETTE.dusk.base, PALETTE.dusk.overlay, PALETTE.dusk.skra, PALETTE.dusk.iris, PALETTE.dusk.leaf],
      },
      {
        id: 'night', dark: true,
        chips: [PALETTE.night.base, PALETTE.night.overlay, PALETTE.night.skra, PALETTE.night.iris, PALETTE.night.leaf],
      },
    ]

    const ROW_CSS = `
.harunosakura-group {
  container: harunosakura / inline-size;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px 0;
  border-bottom: 0.5px solid var(--dsw-alias-border-l2);
}
.harunosakura-title {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  font-weight: 400;
  line-height: 22px;
  color: var(--dsw-alias-label-primary);
}
.harunosakura-mark {
  flex: none;
  color: var(--dsw-alias-brand-primary);
}
.harunosakura-hint {
  font-size: 12px;
  line-height: 18px;
  color: color-mix(in srgb, var(--dsw-alias-label-secondary) 55%, var(--dsw-alias-label-primary));
}
.harunosakura-cards {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}
@container harunosakura (max-width: 359px) {
  .harunosakura-cards { grid-template-columns: minmax(0, 1fr); }
}
.harunosakura-card {
  box-sizing: border-box;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 6px;
  padding: 12px;
  border: 0.5px solid transparent;
  border-radius: var(--dsw-radius-xl);
  background: var(--dsw-alias-bg-module-platform);
  font: inherit;
  color: var(--dsw-alias-label-primary);
  text-align: left;
  cursor: pointer;
}
@media (hover: hover) {
  .harunosakura-card:hover:not(.harunosakura-selected):not(:disabled) {
    background: var(--dsw-alias-interactive-bg-hover);
  }
}
.harunosakura-card:disabled {
  cursor: default;
}
.harunosakura-card:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary);
  outline-offset: 2px;
}
.harunosakura-selected {
  background: var(--dsw-alias-appearance-selected-fill);
  border-color: var(--dsw-alias-appearance-selected-border);
}
.harunosakura-swatches {
  display: flex;
  height: 28px;
  overflow: hidden;
  border-radius: var(--dsw-radius-sm);
  box-shadow: inset 0 0 0 0.5px var(--dsw-alias-border-l1);
}
.harunosakura-swatch { flex: 1 1 0; }
.harunosakura-name {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
}
.harunosakura-check {
  flex: none;
  margin-left: auto;
}
.harunosakura-scheme {
  font-size: 11px;
  line-height: 16px;
  color: var(--dsw-alias-label-primary);
}
.harunosakura-status {
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
}
.harunosakura-status-warn {
  color: var(--dsw-alias-state-warn-label);
}
.harunosakura-status-error {
  color: var(--dsw-alias-state-error-primary);
}
`

    /** Small check mark rendered beside the selected variant name. */
    function checkIcon() {
      return h('svg', {
        className: 'harunosakura-check',
        viewBox: '0 0 16 16',
        width: 14,
        height: 14,
        'aria-hidden': true,
        focusable: 'false',
      }, h('path', {
        d: 'M3 8.5l3.2 3.2L13 5',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 2,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
      }))
    }

    /** Five-petal blossom drawn before the row title. */
    function blossomIcon() {
      const petals = [0, 1, 2, 3, 4].map((index) => {
        const angle = (index * 72) * Math.PI / 180
        return h('circle', {
          key: index,
          cx: 10 + Math.cos(angle) * 3.1,
          cy: 10 + Math.sin(angle) * 3.1,
          r: 2.8,
          fill: 'currentColor',
          opacity: 0.9,
        })
      })
      return h('svg', {
        className: 'harunosakura-mark',
        viewBox: '0 0 20 20',
        width: 15,
        height: 15,
        'aria-hidden': true,
        focusable: 'false',
      }, petals, h('circle', { cx: 10, cy: 10, r: 1.5, fill: 'currentColor' }))
    }

    /**
     * General Settings row: three palette cards.
     * @param {object} props slot props (`t`, `useTheme`, `form`, `applied`, `setVariant`).
     * @returns {object} React element.
     */
    function SakuraRow({ t, useTheme, form, applied, setVariant }) {
      const theme = useTheme(s => s)
      const [saved, setSaved] = React.useState(() => form.getSnapshot())
      const [variant, setVariantState] = React.useState(() => applied.get())
      const [saving, setSaving] = React.useState(false)
      const [failure, setFailure] = React.useState(null)
      const mounted = React.useRef(true)
      const inFlight = React.useRef(false)
      React.useEffect(() => {
        mounted.current = true
        setSaved(form.getSnapshot())
        return form.subscribe(() => setSaved(form.getSnapshot()))
      }, [form])
      React.useEffect(() => {
        setVariantState(applied.get())
        return applied.subscribe(() => setVariantState(applied.get()))
      }, [applied])
      React.useEffect(() => () => { mounted.current = false }, [])
      React.useEffect(() => {
        if (failure === null) return
        const timer = setTimeout(() => setFailure(null), 6000)
        return () => clearTimeout(timer)
      }, [failure])
      const isLight = theme.active.colorScheme === 'light'
      const selected = isLight ? 'bloom' : variant
      const pick = (id) => {
        // Under System, clicking the checked card would only replace System
        // without changing what the user sees; Bloom never stores a dark
        // variant, so it stays a no-op in light appearance.
        if (inFlight.current || saved.status === 'loading') return
        if (id === selected && (theme.preference === 'system' || id === 'bloom')) return
        inFlight.current = true
        setFailure(null)
        setSaving(true)
        Promise.resolve(setVariant(id)).then((error) => {
          inFlight.current = false
          if (!mounted.current) return
          setSaving(false)
          setFailure(error ?? null)
        }).catch(() => {
          inFlight.current = false
          if (!mounted.current) return
          setSaving(false)
          setFailure('failed')
        })
      }
      const card = (item) => {
        const active = item.id === selected
        const schemeKey = theme.preference === 'system' && active
          ? 'scheme.system'
          : item.dark ? 'scheme.dark' : 'scheme.light'
        return h('button', {
          key: item.id,
          type: 'button',
          className: active ? 'harunosakura-card harunosakura-selected' : 'harunosakura-card',
          'aria-pressed': active,
          'aria-disabled': saving ? true : undefined,
          disabled: saved.status === 'loading',
          onClick: () => { pick(item.id) },
        },
        h('span', { className: 'harunosakura-swatches', 'aria-hidden': true },
          item.chips.map((color, index) => h('span', {
            key: index,
            className: 'harunosakura-swatch',
            style: { background: color },
          }))),
        h('span', { className: 'harunosakura-name' },
          t(`variant.${item.id}`),
          active ? checkIcon() : null),
        h('span', { className: 'harunosakura-scheme' }, t(schemeKey)))
      }
      const label = t(`variant.${variant}`)
      const variantLabel = `${t('darkVariantPrefix')}${t('prefixSeparator')}${label}`
      let status
      let tone = 'normal'
      if (saved.status === 'loading') status = t('status.loading')
      else if (saved.status === 'unavailable') { status = t('status.unavailable'); tone = 'warn' }
      else if (failure === 'unavailable') { status = t('status.unavailable'); tone = 'warn' }
      else if (failure === 'readOnly') { status = t('status.readOnly'); tone = 'warn' }
      else if (failure === 'rejected') { status = t('status.rejected'); tone = 'error' }
      else if (failure === 'failed') { status = t('status.failed'); tone = 'error' }
      else if (saving) status = `${variantLabel} · ${t('status.saving')}`
      else if (saved.writable === false) { status = t('status.readOnly'); tone = 'warn' }
      else if (saved.user?.darkVariant) status = `${variantLabel} · ${t('status.saved')}`
      else status = t('status.default')
      const statusClass = tone === 'error'
        ? 'harunosakura-status harunosakura-status-error'
        : tone === 'warn'
          ? 'harunosakura-status harunosakura-status-warn'
          : 'harunosakura-status'
      // One element root: the settings page draws the row separator on it.
      return h('div', { className: 'harunosakura-group' },
        h('style', { key: 'style' }, ROW_CSS),
        h('div', { className: 'harunosakura-title', id: 'harunosakura-theme-title' },
          blossomIcon(), t('title')),
        h('div', { className: 'harunosakura-hint', id: 'harunosakura-theme-hint' }, t('hint')),
        h('div', {
          className: 'harunosakura-cards',
          role: 'group',
          'aria-labelledby': 'harunosakura-theme-title',
          'aria-describedby': 'harunosakura-theme-hint',
          'aria-busy': saving || saved.status === 'loading',
        }, VARIANTS.map(card)),
        h('div', {
          className: statusClass,
          role: 'status',
          'aria-live': 'polite',
        }, status))
    }

    return {
      inject: ['theme', 'slots', 'locale'],
      apply(ctx) {
        const dictionaries = {
          en: {
            'title': 'Sakura palette',
            'hint': 'Light appearance is always Sakura Bloom; dark appearance uses the variant chosen here. Picking a card also switches appearance and replaces System; the choice is saved in this profile.',
            'variant.bloom': 'Sakura Bloom',
            'variant.dusk': 'Sakura Dusk',
            'variant.night': 'Night Sakura',
            'scheme.dark': 'Dark',
            'scheme.light': 'Light',
            'scheme.system': 'System',
            'darkVariantPrefix': 'Dark variant',
            'prefixSeparator': ': ',
            'status.loading': 'Reading the saved dark variant…',
            'status.unavailable': 'Applied for this session. This profile does not expose plugin configuration, so the choice won\'t be remembered.',
            'status.readOnly': 'Applied for this session. This profile is read-only, so the choice won\'t be remembered.',
            'status.rejected': 'The configuration was refused; the saved variant is unchanged.',
            'status.failed': 'The choice could not be saved.',
            'status.saving': 'Saving…',
            'status.saved': 'saved in this profile.',
            'status.default': 'No dark variant saved yet. Pick Sakura Dusk or Night Sakura to save one.',
          },
          zh: {
            'title': '樱花配色',
            'hint': '浅色外观固定使用「樱昼」，深色外观使用这里选择的变体。点击卡片会同时切换外观并替换「跟随系统」；选择会保存在本 profile。',
            'variant.bloom': '樱昼',
            'variant.dusk': '樱暮',
            'variant.night': '夜樱',
            'scheme.dark': '深色',
            'scheme.light': '浅色',
            'scheme.system': '跟随系统',
            'darkVariantPrefix': '深色变体',
            'prefixSeparator': '：',
            'status.loading': '正在读取已保存的深色变体…',
            'status.unavailable': '本次会话已生效；本 profile 未暴露插件配置，因此不会记住选择。',
            'status.readOnly': '本次会话已生效；本 profile 只读，因此不会记住选择。',
            'status.rejected': '配置写入被拒绝，已保存的深色变体未改变。',
            'status.failed': '无法保存这次选择。',
            'status.saving': '正在保存…',
            'status.saved': '已保存到 profile 配置。',
            'status.default': '尚未保存深色变体。点击「樱暮」或「夜樱」即可保存。',
          },
        }
        for (const [locale, dict] of Object.entries(dictionaries)) {
          ctx.effect(() => ctx.locale.register(NS, locale, dict), `harunosakura: ${locale} dictionary`)
        }

        // Trajectory tags use business-primary for the user side and the brand
        // seat for the assistant side. Both are blossom in this theme, so give
        // the user tag the remaining iris seat to keep the two roles distinct.
        // `_detailsHeader` is the one place the kind tag omits data-role-kind.
        const TRAJECTORY_USER_CSS = `
[data-role-kind='user'][class] {
  color: var(--dsw-alias-state-done-primary);
  background: color-mix(in srgb, var(--dsw-alias-state-done-primary) 14%, transparent);
}
body[data-ds-dark-theme] [data-role-kind='user'][class] {
  background: color-mix(in srgb, var(--dsw-alias-state-done-primary) 18%, transparent);
}
[class*='_detailsHeader'] [class*='_kindTag'][class$='_user'] {
  color: var(--dsw-alias-state-done-primary);
  background: color-mix(in srgb, var(--dsw-alias-state-done-primary) 14%, transparent);
}
body[data-ds-dark-theme] [class*='_detailsHeader'] [class*='_kindTag'][class$='_user'] {
  background: color-mix(in srgb, var(--dsw-alias-state-done-primary) 18%, transparent);
}
body [data-timeline-span='user'][class] {
  background: var(--dsw-alias-state-done-primary);
}
`
        ctx.effect(() => {
          if (typeof document === 'undefined') return
          const style = document.createElement('style')
          style.dataset.harunosakuraRole = 'trajectory-user'
          style.textContent = TRAJECTORY_USER_CSS
          document.head.appendChild(style)
          return () => style.remove()
        }, 'harunosakura: trajectory user tag tone')

        // The worktree option uses a native checkbox. `accent-color` only
        // themes its checked fill, so Chromium leaves the unchecked box with
        // a neutral system background. Draw both states from theme tokens.
        const WORKTREE_CHECKBOX_CSS = `
[data-forge-worktree] input[type='checkbox'] {
  position: relative;
  box-sizing: border-box;
  appearance: none;
  -webkit-appearance: none;
  border: 1px solid var(--dsw-alias-label-secondary);
  border-radius: 3px;
  background: var(--dsw-alias-bg-layer-3);
  transition: background-color 120ms ease, border-color 120ms ease;
}
/* Draw the mark on the label: Firefox does not generate pseudo-elements on
   input elements. The label's 8px inline padding puts the 14px box at 8..22px,
   so its center is 15px from the label's inline-start edge. */
[data-forge-worktree] label:has(> input[type='checkbox']) {
  position: relative;
}
[data-forge-worktree] label:has(> input[type='checkbox'])::after {
  content: '';
  position: absolute;
  left: 15px;
  top: calc(50% - 1.5px);
  box-sizing: border-box;
  width: 4px;
  height: 8px;
  border: solid var(--dsw-alias-brand-primary-invert);
  border-width: 0 1.5px 1.5px 0;
  opacity: 0;
  pointer-events: none;
  transform: translate(-50%, -50%) rotate(45deg);
}
[data-forge-worktree] input[type='checkbox']:checked {
  border-color: var(--dsw-alias-brand-primary);
  background: var(--dsw-alias-brand-primary);
}
[data-forge-worktree] label:has(> input[type='checkbox']:checked)::after {
  opacity: 1;
}
[data-forge-worktree] input[type='checkbox']:disabled {
  opacity: 0.45;
}
[data-forge-worktree] label:has(> input[type='checkbox']:disabled)::after {
  opacity: 0.45;
}
@media (forced-colors: active) {
  [data-forge-worktree] input[type='checkbox'] {
    appearance: auto;
    -webkit-appearance: auto;
  }
  [data-forge-worktree] label:has(> input[type='checkbox'])::after {
    display: none;
  }
}
`
        ctx.effect(() => {
          if (typeof document === 'undefined') return
          const style = document.createElement('style')
          style.dataset.harunosakuraRole = 'worktree-checkbox'
          style.textContent = WORKTREE_CHECKBOX_CSS
          document.head.appendChild(style)
          return () => style.remove()
        }, 'harunosakura: worktree checkbox fill')

        let layer
        // The variant actually worn, published to the row so the checked card
        // follows the optimistic layer instead of lagging a write round-trip.
        const applied = {
          variant: 'dusk',
          listeners: new Set(),
          get() { return applied.variant },
          subscribe(listener) {
            applied.listeners.add(listener)
            return () => { applied.listeners.delete(listener) }
          },
          publish(next) {
            if (next === applied.variant) return
            applied.variant = next
            for (const listener of [...applied.listeners]) listener()
          },
        }
        const setLayer = (variant) => {
          applied.publish(variant)
          // Re-calling with the same source replaces this package's layer.
          layer = ctx.theme.overrideTokens(PKG, buildLayer(variant))
        }
        ctx.effect(() => () => { layer?.() }, 'harunosakura: token override layer')
        // Sakura Dusk immediately; the profile's saved variant replaces it as
        // soon as the settings document arrives.
        setLayer('dusk')

        ctx.inject(['configForms'], (scope) => {
          const form = scope.configForms.get(ENTRY_ID)

          /** The variant in effect: an explicit profile value, then the
           *  resolved value (schema default included), then Sakura Dusk. */
          const effectiveVariant = (snapshot) => {
            if (isVariant(snapshot.user?.darkVariant)) return snapshot.user.darkVariant
            if (snapshot.status === 'ready' && isVariant(snapshot.value?.darkVariant)) {
              return snapshot.value.darkVariant
            }
            return 'dusk'
          }

          /** Follow the profile value. */
          const adopt = () => {
            const snapshot = form.getSnapshot()
            const next = effectiveVariant(snapshot)
            if (next !== applied.get()) setLayer(next)
          }

          scope.effect(() => form.subscribe(adopt), 'harunosakura: saved dark variant')
          adopt()

          const setVariant = async (id) => {
            if (id === 'bloom') {
              ctx.theme.setTheme('light')
              return null
            }
            if (!isVariant(id)) return 'rejected'
            setLayer(id)
            ctx.theme.setTheme('dark')
            const snapshot = form.getSnapshot()
            if (snapshot.status !== 'ready') return 'unavailable'
            // The layer above decides this row: apply for the session, do not
            // attempt a write that the settings service would refuse.
            if (snapshot.writable === false) return 'readOnly'
            try {
              const accepted = await form.set('darkVariant', id)
              if (!accepted) { adopt(); return 'rejected' }
              return null
            } catch {
              adopt()
              return 'failed'
            }
          }

          scope.slots.inject('settings.general.item', () => scope.slots.register({
            name: 'settings.general.item',
            id: 'harunosakura-theme',
            order: 10.5,
            locale: NS,
            inject: () => ({ form, applied, setVariant }),
          }, SakuraRow))
        })
      },
    }
  },
})
