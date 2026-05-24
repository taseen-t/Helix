/* global React, ReactDOM, useTweaks, TweaksPanel, TweakSection, TweakColor, TweakToggle, TweakRadio, TweakSelect, Nav, Hero, Logos, FeaturesGrid, Stories, Pricing, FAQ, CTA, Footer */

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#5b6cff",
  "dark": false,
  "density": "regular",
  "heroVariant": "split",
  "fontPair": "tight"
}/*EDITMODE-END*/;

const ACCENTS = ['#5b6cff', '#0e8a6b', '#d6562a', '#7a3df1', '#0f0f12'];

const FONT_PAIRS = {
  tight: {
    display: '"Inter Tight", ui-sans-serif, system-ui',
    body: '"Inter", ui-sans-serif, system-ui',
    mono: '"JetBrains Mono", ui-monospace, monospace',
  },
  geist: {
    display: '"Geist", "Inter Tight", ui-sans-serif',
    body: '"Geist", "Inter", ui-sans-serif',
    mono: '"Geist Mono", "JetBrains Mono", monospace',
  },
  serif: {
    display: '"Instrument Serif", "Source Serif Pro", Georgia, serif',
    body: '"Inter", ui-sans-serif, system-ui',
    mono: '"JetBrains Mono", ui-monospace, monospace',
  },
  manrope: {
    display: '"Manrope", ui-sans-serif, system-ui',
    body: '"Manrope", ui-sans-serif, system-ui',
    mono: '"JetBrains Mono", ui-monospace, monospace',
  },
};

function contrastInk(hex) {
  // simple luminance check
  const h = hex.replace('#', '');
  const r = parseInt(h.substr(0, 2), 16);
  const g = parseInt(h.substr(2, 2), 16);
  const b = parseInt(h.substr(4, 2), 16);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum > 0.6 ? '#0e0f12' : '#ffffff';
}

function App() {
  const [t, setTweak] = useTweaks({ ...TWEAK_DEFAULTS, ...readPersistedTokens() });
  usePersistTokens(t);
  useButtonRipple();

  React.useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', t.dark ? 'dark' : 'light');
    root.setAttribute('data-density', t.density);
    root.style.setProperty('--accent', t.accent);
    root.style.setProperty('--accent-ink', contrastInk(t.accent));
    const pair = FONT_PAIRS[t.fontPair] || FONT_PAIRS.tight;
    root.style.setProperty('--display', pair.display);
    root.style.setProperty('--body', pair.body);
    root.style.setProperty('--mono', pair.mono);
  }, [t.dark, t.density, t.accent, t.fontPair]);

  return (
    <React.Fragment>
      <Nav dark={t.dark} onToggleDark={() => setTweak('dark', !t.dark)} />
      <main>
        <Hero variant={t.heroVariant} />
        <Logos />
        <FeaturesGrid />
        <Stories />
        <Pricing />
        <FAQ />
        <CTA />
      </main>
      <Footer />

      <TweaksPanel>
        <TweakSection label="Brand" />
        <TweakColor
          label="Accent"
          value={t.accent}
          options={ACCENTS}
          onChange={(v) => setTweak('accent', v)}
        />
        <TweakToggle
          label="Dark mode"
          value={t.dark}
          onChange={(v) => setTweak('dark', v)}
        />
        <TweakSection label="Layout" />
        <TweakRadio
          label="Density"
          value={t.density}
          options={['compact', 'regular', 'roomy']}
          onChange={(v) => setTweak('density', v)}
        />
        <TweakSelect
          label="Hero layout"
          value={t.heroVariant}
          options={['split', 'centered']}
          onChange={(v) => setTweak('heroVariant', v)}
        />
        <TweakSection label="Typography" />
        <TweakSelect
          label="Font pairing"
          value={t.fontPair}
          options={['tight', 'geist', 'serif', 'manrope']}
          onChange={(v) => setTweak('fontPair', v)}
        />
      </TweaksPanel>
    </React.Fragment>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
