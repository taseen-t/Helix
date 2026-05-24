/* global React, ReactDOM, Nav, Footer, CTA, Reveal, Stagger, Counter, useButtonRipple, useTweaks, TweaksPanel, TweakSection, TweakColor, TweakToggle, TweakRadio */

const TEAM = [
  ['Maya Reyes', 'Co-founder & CEO'],
  ['Devin Park', 'Co-founder & CTO'],
  ['Anouk Visser', 'Head of Design'],
  ['Tomás Aguirre', 'Head of Engineering'],
  ['Priya Mehta', 'Head of AI'],
  ['Sasha Kovac', 'Head of Customer'],
  ['Linn Berg', 'Head of Operations'],
  ['Jules Okafor', 'Head of Security'],
];

const VALUES = [
  { num: '01', t: 'Production is the only proof.', p: 'A demo is a hypothesis. We ship to real workloads early — even if it\'s uncomfortable — because that\'s where the failure modes live.' },
  { num: '02', t: 'Be explicit about trade-offs.', p: 'Every product decision documents what we sacrificed and why. The implicit ones cost the most later.' },
  { num: '03', t: 'Default to observability.', p: 'If we can\'t replay it, we can\'t debug it. Every action our system takes is loggable, traceable, and reversible.' },
  { num: '04', t: 'Hire for taste, not pedigree.', p: 'The best operators we know didn\'t come up through the obvious paths. We optimize for clear-eyed judgment over signaling.' },
];

const OFFICES = [
  { city: 'San Francisco', addr: '548 Market St,\nSan Francisco, CA 94104\nUnited States', meta: 'Headquarters · 38 people' },
  { city: 'Lisbon', addr: 'Rua do Alecrim 26,\n1200-014 Lisboa\nPortugal', meta: 'EU engineering · 22 people' },
  { city: 'Remote', addr: 'Distributed across\n14 countries,\n4 time zones', meta: 'Always-on · 18 people' },
];

const INVESTORS = ['Sequoia', 'Index Ventures', 'Conviction', 'South Park Commons', 'a16z', 'BoxGroup', 'Felicis'];

function AboutHero() {
  return (
    <section className="hero page-hero center">
      <div className="hero-orb"></div>
      <div className="hero-orb b"></div>
      <div className="wrap">
        <Reveal as="div">
          <span className="eyebrow" style={{ justifyContent: 'center' }}>About Helix</span>
          <h1>We&rsquo;re building the<br />operating layer for <span className="accent">serious AI work.</span></h1>
          <p className="lede">
            Helix started in 2024 as a side project — three engineers tired of duct-taping LLM calls
            into something that could survive a Monday morning. Two years later, we run the back office
            for thousands of teams.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function AboutStats() {
  return (
    <section>
      <div className="wrap">
        <Reveal as="div" className="stat-strip">
          <div className="s"><div className="v">2024</div><div className="l">Founded</div></div>
          <div className="s"><div className="v"><Counter to={4200} />+</div><div className="l">Teams running Helix</div></div>
          <div className="s"><div className="v"><Counter to={78} /></div><div className="l">Helixians worldwide</div></div>
          <div className="s"><div className="v">$48M</div><div className="l">Raised through Series B</div></div>
        </Reveal>
      </div>
    </section>
  );
}

function AboutMission() {
  return (
    <section>
      <div className="wrap" style={{ maxWidth: 880 }}>
        <Reveal as="div">
          <span className="eyebrow">Why Helix</span>
          <h2 style={{ fontSize: 'clamp(28px, 3.4vw, 44px)', marginTop: 14, letterSpacing: '-0.025em', lineHeight: 1.1 }}>
            The hard part of AI isn't the model — it's everything around it.
          </h2>
          <p style={{ marginTop: 24, fontSize: 17, lineHeight: 1.65, color: 'var(--ink-2)' }}>
            Every team we talked to had the same arc: they prototyped an agent in a weekend,
            it looked magical, and then they spent six months trying to make it safe enough,
            observable enough, and reliable enough to actually deploy. Most of them gave up.
          </p>
          <p style={{ marginTop: 16, fontSize: 17, lineHeight: 1.65, color: 'var(--ink-2)' }}>
            Helix is the answer to "what would it take to make that last six months a Tuesday?"
            We build the runtime, observability, guardrails, and integrations — so the only
            thing our customers have to build is the actual workflow.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function AboutValues() {
  return (
    <section>
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="eyebrow">How we work</span>
          <h2 style={{ marginTop: 12 }}>Our operating principles.</h2>
        </Reveal>
        <Stagger className="values-grid">
          {VALUES.map((v) => (
            <div className="value" key={v.num}>
              <div className="num">{v.num}</div>
              <h3>{v.t}</h3>
              <p>{v.p}</p>
            </div>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function AboutTeam() {
  return (
    <section>
      <div className="wrap">
        <Reveal className="sec-head" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', maxWidth: 'none' }}>
          <div style={{ maxWidth: 560 }}>
            <span className="eyebrow">Team</span>
            <h2 style={{ marginTop: 12 }}>The people building it.</h2>
            <p className="lede" style={{ marginTop: 16 }}>
              78 humans in three offices and one Slack workspace.
              Hand-picked from teams at Stripe, Anthropic, Linear, Figma, and Vercel.
            </p>
          </div>
          <a href="#" className="btn btn-ghost">See open roles →</a>
        </Reveal>
        <Stagger className="team-grid">
          {TEAM.map(([nm, ro]) => (
            <div className="member" key={nm}>
              <div className="av"></div>
              <div>
                <div className="nm">{nm}</div>
                <div className="ro">{ro}</div>
              </div>
            </div>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function AboutInvestors() {
  return (
    <section>
      <div className="wrap">
        <Reveal className="sec-head center">
          <span className="eyebrow" style={{ justifyContent: 'center' }}>Backed by</span>
          <h2>Investors we trust to disagree with us.</h2>
        </Reveal>
        <Reveal className="investors-row" as="div">
          {INVESTORS.map((inv) => <div key={inv} className="lg-mock">{inv}</div>)}
        </Reveal>
      </div>
    </section>
  );
}

function AboutOffices() {
  return (
    <section>
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="eyebrow">Where we are</span>
          <h2 style={{ marginTop: 12 }}>Three offices, one team.</h2>
        </Reveal>
        <Stagger className="offices-grid">
          {OFFICES.map(o => (
            <div className="office" key={o.city}>
              <div className="city">{o.city}</div>
              <div className="addr">{o.addr}</div>
              <div className="meta">{o.meta}</div>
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
      <Nav dark={t.dark} onToggleDark={() => setTweak('dark', !t.dark)} current="about" />
      <main>
        <AboutHero />
        <AboutStats />
        <AboutMission />
        <AboutValues />
        <AboutTeam />
        <AboutInvestors />
        <AboutOffices />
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
