/* global React, ReactDOM, Nav, Footer, CTA, Reveal, Stagger, Counter, useButtonRipple, useTweaks, TweaksPanel, TweakSection, TweakColor, TweakToggle, TweakRadio */

const CASES = [
  { lg: 'NW', name: 'Northwind', tag: 'Fintech', metric: '64%', metricLabel: 'ticket time cut',
    quote: 'Helix paid for itself in the first quarter. Our support team now handles 3× the volume with the same headcount.' },
  { lg: 'PX', name: 'Parallax', tag: 'B2B SaaS', metric: '$1.2M', metricLabel: 'reclaimed annually',
    quote: 'Lead enrichment used to be an SDR\'s entire morning. Now it happens before they sit down.' },
  { lg: 'VX', name: 'Vertex Health', tag: 'Healthtech', metric: '12 days', metricLabel: 'avg. onboarding',
    quote: 'We moved from "build vs. buy" to "build with Helix." The agents are quietly running half the back office.' },
  { lg: 'HA', name: 'Halcyon', tag: 'E-commerce', metric: '94%', metricLabel: 'auto-resolution rate',
    quote: 'It\'s the first AI tool that has actually held up to prod. Observability is the difference.' },
  { lg: 'MD', name: 'Meridian Logistics', tag: 'Logistics', metric: '38%', metricLabel: 'fewer escalations',
    quote: 'We turned a 14-person ops team into a 14-person ops team that ships features.' },
  { lg: 'GP', name: 'Glyph', tag: 'Design tools', metric: '5 hrs', metricLabel: 'saved per IC / week',
    quote: 'Helix runs our changelog, release notes, and customer email blasts. We just approve.' },
  { lg: 'OB', name: 'Orbital', tag: 'Climatetech', metric: '2.4 min', metricLabel: 'median resolution',
    quote: 'Auto-redaction + policy guardrails were the unlock for letting agents touch customer data.' },
  { lg: 'LM', name: 'Lumen Bank', tag: 'Financial services', metric: 'SOC 2', metricLabel: 'shipped on day one',
    quote: 'We deployed Helix in our VPC and it cleared our compliance review in a single sprint.' },
  { lg: 'CB', name: 'Cobalt', tag: 'Security', metric: '11k', metricLabel: 'triages / week',
    quote: 'Helix handles the noise so our analysts can stay on real threats.' },
];

const TESTIMONIALS = [
  { q: 'We replaced four point tools with Helix and our ops team finally stopped duct-taping things together.',
    nm: 'Maya Chen', ro: 'Head of Operations · Northwind' },
  { q: 'Trace replay alone is worth the seat fee. We caught a regression in pre-prod that would\'ve cost six figures.',
    nm: 'Dev Patel', ro: 'Staff Engineer · Halcyon' },
  { q: 'The composer feels like a real product, not a wrapper. My team picked it up in an afternoon.',
    nm: 'Lukas Bergström', ro: 'Founder · Glyph' },
  { q: 'Bring-your-own-model meant we kept our existing AI bill flat and added Helix on top.',
    nm: 'Priya Iyer', ro: 'CTO · Vertex Health' },
  { q: 'Honestly the most boring AI rollout we\'ve ever done. In the best way.',
    nm: 'Tomás Reyes', ro: 'VP Engineering · Lumen Bank' },
  { q: 'Their evals & A/B testing changed how we ship workflow changes. No more "deploy and hope."',
    nm: 'Sasha Petrov', ro: 'Head of AI · Parallax' },
];

function CustomersHero() {
  return (
    <section className="hero page-hero">
      <div className="hero-orb"></div>
      <div className="hero-orb b"></div>
      <div className="wrap">
        <Reveal as="div" style={{ maxWidth: 880 }}>
          <span className="eyebrow">Customers</span>
          <h1>Teams that ship <span className="accent">more, faster.</span></h1>
          <p className="lede">
            From two-person startups to Fortune 500 ops teams — operators on every continent
            are running real work on Helix. Here&rsquo;s what they shipped.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function FeaturedCase() {
  return (
    <section>
      <div className="wrap">
        <Reveal className="featured-case" as="div">
          <div className="body">
            <span className="eyebrow">Featured · Fintech</span>
            <h2>How Northwind cut ticket time by 64% with Helix agents.</h2>
            <p className="quote">
              "Helix paid for itself in the first quarter. Our support team now handles 3× the volume with the same headcount."
            </p>
            <cite>
              <span className="av"></span>
              <span><b style={{ color: 'var(--ink)' }}>Maya Chen</b> · Head of Operations, Northwind</span>
            </cite>
            <div className="metrics">
              <div className="m"><div className="v"><Counter to={64} suffix="%" /></div><div className="l">Faster resolution</div></div>
              <div className="m"><div className="v">$1.8<small>M</small></div><div className="l">Annual savings</div></div>
              <div className="m"><div className="v"><Counter to={12} /></div><div className="l">Weeks to ROI</div></div>
            </div>
            <a href="pages/case-study.html" className="btn btn-primary" style={{ alignSelf: 'flex-start', marginTop: 14 }}>
              Read the story <span className="arrow">→</span>
            </a>
          </div>
          <div className="visual">
            <div style={{ position: 'relative', width: '100%', maxWidth: 380, perspective: 1200 }}>
              <div style={{
                background: 'var(--surface)',
                border: '1px solid var(--line-strong)',
                borderRadius: 18, padding: 24,
                boxShadow: '0 30px 60px -30px rgba(14,15,18,.35)',
                transform: 'rotateX(8deg) rotateY(-10deg)',
              }}>
                <div style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--ink-3)', letterSpacing: '.04em', textTransform: 'uppercase' }}>Northwind · Tickets / day</div>
                <div style={{ fontFamily: 'var(--display)', fontSize: 56, fontWeight: 500, letterSpacing: '-0.04em', margin: '8px 0', lineHeight: 1 }}>14,820</div>
                <div style={{ fontFamily: 'var(--mono)', fontSize: 12, color: '#16a34a' }}>+264% vs. pre-Helix</div>
                <svg viewBox="0 0 280 80" style={{ width: '100%', marginTop: 20 }} preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="fcg" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="var(--accent)" stopOpacity=".4" />
                      <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path d="M0,70 C30,68 50,60 80,50 C110,40 130,20 170,15 C210,10 250,8 280,4 L280,80 L0,80 Z" fill="url(#fcg)" />
                  <path d="M0,70 C30,68 50,60 80,50 C110,40 130,20 170,15 C210,10 250,8 280,4" fill="none" stroke="var(--accent)" strokeWidth="2" />
                </svg>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function CasesGrid() {
  return (
    <section>
      <div className="wrap">
        <Reveal className="sec-head" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', maxWidth: 'none' }}>
          <div style={{ maxWidth: 560 }}>
            <span className="eyebrow">Case studies</span>
            <h2 style={{ marginTop: 12 }}>Real teams. <span className="accent">Real numbers.</span></h2>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {['All', 'Fintech', 'B2B SaaS', 'Healthtech', 'E-comm', 'Logistics'].map((t, i) => (
              <span key={t} className="t" style={{
                fontFamily: 'var(--mono)', fontSize: 12, padding: '8px 14px',
                borderRadius: 99, background: i === 0 ? 'var(--ink)' : 'var(--chip)',
                color: i === 0 ? 'var(--bg)' : 'var(--ink-2)',
              }}>{t}</span>
            ))}
          </div>
        </Reveal>
        <Stagger className="cases-grid">
          {CASES.map((c, i) => (
            <a href="pages/case-study.html" key={i} className="case-card">
              <div className="top">
                <div className="lg-mock"><span className="glyph">{c.lg}</span>{c.name}</div>
                <span className="tag">{c.tag}</span>
              </div>
              <div className="quote">"{c.quote}"</div>
              <div className="metric">{c.metric}<small>{c.metricLabel}</small></div>
              <div className="read-more">Read case study →</div>
            </a>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function TestimonialWall() {
  return (
    <section>
      <div className="wrap">
        <Reveal className="sec-head center">
          <span className="eyebrow" style={{ justifyContent: 'center' }}>Operators love it</span>
          <h2>The receipts.</h2>
          <p className="lede" style={{ marginLeft: 'auto', marginRight: 'auto' }}>
            What teams are saying after 90 days on Helix.
          </p>
        </Reveal>
        <Stagger className="testimonial-grid">
          {TESTIMONIALS.map((t, i) => (
            <div className="testimonial" key={i}>
              <blockquote>"{t.q}"</blockquote>
              <div className="who">
                <span className="av"></span>
                <div>
                  <div className="nm">{t.nm}</div>
                  <div className="ro">{t.ro}</div>
                </div>
              </div>
            </div>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#5b6cff",
  "dark": false,
  "density": "regular"
}/*EDITMODE-END*/;

const ACCENTS = ['#5b6cff', '#0e8a6b', '#d6562a', '#7a3df1', '#0f0f12'];

function contrastInk(hex) {
  const h = hex.replace('#', '');
  const r = parseInt(h.substr(0,2),16), g = parseInt(h.substr(2,2),16), b = parseInt(h.substr(4,2),16);
  return (0.299*r + 0.587*g + 0.114*b) / 255 > 0.6 ? '#0e0f12' : '#ffffff';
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
  }, [t.dark, t.density, t.accent]);

  return (
    <React.Fragment>
      <Nav dark={t.dark} onToggleDark={() => setTweak('dark', !t.dark)} current="customers" />
      <main>
        <CustomersHero />
        <FeaturedCase />
        <CasesGrid />
        <TestimonialWall />
        <CTA />
      </main>
      <Footer />

      <TweaksPanel>
        <TweakSection label="Brand" />
        <TweakColor label="Accent" value={t.accent} options={ACCENTS} onChange={(v) => setTweak('accent', v)} />
        <TweakToggle label="Dark mode" value={t.dark} onChange={(v) => setTweak('dark', v)} />
        <TweakSection label="Layout" />
        <TweakRadio label="Density" value={t.density} options={['compact', 'regular', 'roomy']} onChange={(v) => setTweak('density', v)} />
      </TweaksPanel>
    </React.Fragment>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
