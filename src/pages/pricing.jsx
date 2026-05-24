/* global React, ReactDOM, Nav, Footer, CTA, FAQ, Pricing, Reveal, Stagger, Counter, useButtonRipple, useTweaks, TweaksPanel, TweakSection, TweakColor, TweakToggle, TweakRadio, TweakSelect */

const { useState: usePricingS } = React;

const COMPARE = [
  { sec: 'Core' },
  ['Active agents', '5', 'Unlimited', 'Unlimited'],
  ['Tasks / month included', '2,000', '50,000', 'Custom'],
  ['Models', 'Standard', 'Bring your own', 'Bring your own'],
  ['Concurrent runs', '2', '50', 'Custom'],
  { sec: 'Workflow' },
  ['Pre-built playbooks', '12', '120+', '120+ + custom'],
  ['Visual workflow builder', '✓', '✓', '✓'],
  ['Version history & rollback', '7 days', '90 days', 'Unlimited'],
  ['Branch & A/B test variants', '—', '✓', '✓'],
  { sec: 'Observability' },
  ['Trace viewer', 'Basic', 'Full + replay', 'Full + replay'],
  ['Custom evals & golden sets', '—', '✓', '✓'],
  ['Slack / on-call alerts', '—', '✓', '✓ + PagerDuty'],
  ['Data retention', '30 days', '180 days', 'Custom'],
  { sec: 'Security & compliance' },
  ['SAML SSO', '—', '✓', '✓'],
  ['Audit log', '—', '90 days', 'Unlimited'],
  ['Role-based access', 'Basic', 'Advanced', 'Advanced + custom'],
  ['SOC 2 Type II / HIPAA', '—', 'SOC 2', 'SOC 2 + HIPAA + ISO 27001'],
  ['VPC / on-prem deploy', '—', '—', '✓'],
  { sec: 'Support' },
  ['Channel', 'Community', 'Email + Slack', 'Dedicated success'],
  ['Response time SLA', '—', 'Next-day', '1 hour'],
  ['Onboarding', 'Self-serve', 'Guided', 'White-glove'],
  ['Uptime SLA', '—', '99.9%', '99.99%'],
];

const PRICING_FAQS = [
  { q: 'How do you count a "task"?', a: 'One task is a single end-to-end run of a workflow — from trigger to terminal step. Internal sub-steps, retries within a run, and tool calls are not counted separately.' },
  { q: 'Can I switch plans mid-cycle?', a: 'Yes. Upgrades take effect immediately and we prorate. Downgrades take effect at the start of your next cycle.' },
  { q: 'Do you offer annual discounts?', a: 'Yes — 20% off when billed annually. Toggle annual above to see the discounted price.' },
  { q: 'What happens when I hit my task limit?', a: 'You can set hard caps or burst beyond included usage at $0.04 per task. We notify you at 80% and 100% of your included allotment.' },
  { q: 'Is the Starter plan really free forever?', a: 'Yes. No credit card required, no time limit. We make money when teams scale into Team or Enterprise.' },
  { q: 'How does enterprise pricing work?', a: 'Volume-tiered platform fee + per-task rate, with custom retention, SLA, deploy, and support terms. Typical engagements start at $36k/yr.' },
];

function PricingHero() {
  return (
    <section className="hero page-hero center">
      <div className="hero-orb"></div>
      <div className="hero-orb b"></div>
      <div className="wrap">
        <Reveal as="div">
          <span className="eyebrow" style={{ justifyContent: 'center', display: 'inline-flex' }}>Pricing</span>
          <h1>Pay for outcomes, <span className="accent">not seats.</span></h1>
          <p className="lede">
            Start free. Scale into a flat seat fee plus a fraction of a cent per task.
            No per-feature gates, no surprise overages.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function PricingPlans() {
  const [billing, setBilling] = usePricingS('monthly');
  const yearly = billing === 'yearly';
  return (
    <section>
      <div className="wrap">
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 40 }}>
          <div className="toggle-group" role="tablist">
            <button className={billing === 'monthly' ? 'on' : ''} onClick={() => setBilling('monthly')}>Monthly</button>
            <button className={billing === 'yearly' ? 'on' : ''} onClick={() => setBilling('yearly')}>
              Yearly <span className="save">−20%</span>
            </button>
          </div>
        </div>
        <Stagger className="price-grid">
          <div className="plan">
            <div>
              <div className="plan-name">Starter</div>
              <p className="plan-desc">For teams kicking the tires.</p>
            </div>
            <div className="plan-price">$0<small>/forever</small></div>
            <ul className="plan-feat-list">
              <li>5 active agents</li>
              <li>2k tasks / month</li>
              <li>Community Slack</li>
              <li>Standard models</li>
            </ul>
            <a href="pages/contact.html" className="btn btn-ghost btn-block">Get started</a>
          </div>
          <div className="plan featured">
            <span className="ribbon">Most popular</span>
            <div>
              <div className="plan-name">Team</div>
              <p className="plan-desc">For growing ops &amp; engineering teams.</p>
            </div>
            <div className="plan-price">${yearly ? 39 : 49}<small>/seat / mo</small></div>
            <ul className="plan-feat-list">
              <li>Unlimited agents</li>
              <li>50k tasks / month included</li>
              <li>Observability + replay</li>
              <li>Bring your own model</li>
              <li>SSO + audit log</li>
              <li>Email &amp; Slack support</li>
            </ul>
            <a href="pages/contact.html" className="btn btn-accent btn-block">Start 14-day trial</a>
          </div>
          <div className="plan">
            <div>
              <div className="plan-name">Enterprise</div>
              <p className="plan-desc">For regulated, high-volume teams.</p>
            </div>
            <div className="plan-price">Custom</div>
            <ul className="plan-feat-list">
              <li>Volume discounts</li>
              <li>VPC / on-prem deploy</li>
              <li>HIPAA, ISO 27001</li>
              <li>Dedicated success engineer</li>
              <li>99.99% uptime SLA</li>
            </ul>
            <a href="pages/contact.html" className="btn btn-ghost btn-block">Talk to sales</a>
          </div>
        </Stagger>
      </div>
    </section>
  );
}

function PricingTable() {
  return (
    <section>
      <div className="wrap">
        <Reveal className="sec-head center">
          <span className="eyebrow" style={{ justifyContent: 'center' }}>Compare</span>
          <h2>Everything, side by side.</h2>
        </Reveal>
        <Reveal className="compare-wrap" as="div">
          <div className="compare">
            <div className="hd"></div>
            <div className="hd">Starter<small>Free</small></div>
            <div className="hd">Team<small>$49/seat</small></div>
            <div className="hd">Enterprise<small>Custom</small></div>
            {COMPARE.map((row, i) => {
              if (row.sec) return <div key={i} className="sec-row">{row.sec}</div>;
              return [
                <div key={i+'a'}>{row[0]}</div>,
                <div key={i+'b'} className={row[1] === '✓' ? 'y' : ''}>{row[1]}</div>,
                <div key={i+'c'} className={row[2] === '✓' ? 'y' : ''}>{row[2]}</div>,
                <div key={i+'d'} className={row[3] === '✓' ? 'y' : ''}>{row[3]}</div>,
              ];
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function PricingAddons() {
  return (
    <section>
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="eyebrow">Add-ons</span>
          <h2>Power-ups, à la carte.</h2>
          <p className="lede">Stack on top of any plan. Same billing cycle, no contracts.</p>
        </Reveal>
        <Stagger className="addon-grid">
          <div className="addon">
            <div className="hd"><h3>Task packs</h3><div className="price">$0.04</div></div>
            <p>Burst beyond your included quota at $0.04 per resolved task. Volume tiers kick in past 100k.</p>
            <a href="pages/contact.html" className="btn btn-ghost" style={{ alignSelf: 'flex-start' }}>Configure</a>
          </div>
          <div className="addon">
            <div className="hd"><h3>Dedicated runtime</h3><div className="price">$1,800<small style={{ fontFamily: 'var(--body)', fontSize: 13, color: 'var(--ink-3)', fontWeight: 400, letterSpacing: 0 }}>/mo</small></div></div>
            <p>Isolated infrastructure, custom regions, and dedicated capacity. Required for HIPAA workloads.</p>
            <a href="pages/contact.html" className="btn btn-ghost" style={{ alignSelf: 'flex-start' }}>Talk to sales</a>
          </div>
          <div className="addon">
            <div className="hd"><h3>Solutions support</h3><div className="price">$3,500<small style={{ fontFamily: 'var(--body)', fontSize: 13, color: 'var(--ink-3)', fontWeight: 400, letterSpacing: 0 }}>/mo</small></div></div>
            <p>Embedded solutions engineer for 20h/mo — workflow design, evals, onboarding sprints.</p>
            <a href="pages/contact.html" className="btn btn-ghost" style={{ alignSelf: 'flex-start' }}>Add it on</a>
          </div>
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
      <Nav dark={t.dark} onToggleDark={() => setTweak('dark', !t.dark)} current="pricing" />
      <main>
        <PricingHero />
        <PricingPlans />
        <PricingTable />
        <PricingAddons />
        <FAQ data={PRICING_FAQS} />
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

// no global override needed; FAQ accepts a data prop

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
