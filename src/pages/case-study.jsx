/* global React, ReactDOM, Nav, Footer, CTA, Reveal, Stagger, Counter, useButtonRipple, useTweaks, TweaksPanel, TweakSection, TweakColor, TweakToggle, TweakRadio */

function CaseHeader() {
  return (
    <section className="hero page-hero">
      <div className="hero-orb"></div>
      <div className="hero-orb b"></div>
      <div className="wrap">
        <Reveal as="div">
          <div className="breadcrumb">
            <a href="index.html">Helix</a>
            <span className="sep">/</span>
            <a href="pages/customers.html">Customers</a>
            <span className="sep">/</span>
            <span>Northwind</span>
          </div>
          <div className="case-header">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 24 }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 10,
                  background: 'var(--ink)', color: 'var(--bg)',
                  display: 'grid', placeItems: 'center',
                  fontFamily: 'var(--mono)', fontWeight: 700,
                }}>NW</div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 16 }}>Northwind</div>
                  <div style={{ fontFamily: 'var(--mono)', fontSize: 11.5, color: 'var(--ink-3)' }}>Fintech · Series C</div>
                </div>
              </div>
              <h1>How Northwind cut ticket time by <span className="accent">64%</span> with Helix agents.</h1>
              <p className="lede">
                When ticket volume tripled in nine months, Northwind&rsquo;s 14-person support team faced
                a choice: hire 40 more agents or fundamentally change how the queue worked. They chose option three.
              </p>
            </div>
            <div className="case-fact-list">
              <div className="case-fact"><div className="l">Resolution time</div><div className="v">2.4m<small> · −64%</small></div></div>
              <div className="case-fact"><div className="l">Auto-resolution</div><div className="v">91%</div></div>
              <div className="case-fact"><div className="l">Cost / ticket</div><div className="v">$0.12<small> · −82%</small></div></div>
              <div className="case-fact"><div className="l">Time to ROI</div><div className="v">12 weeks</div></div>
            </div>
          </div>
        </Reveal>

        <Reveal className="case-cover" as="div">
          <svg viewBox="0 0 800 400" style={{ width: '100%', height: 'auto' }}>
            <defs>
              <linearGradient id="csg" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="var(--accent)" stopOpacity=".35" />
                <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
              </linearGradient>
              <pattern id="dotgrid" width="20" height="20" patternUnits="userSpaceOnUse">
                <circle cx="1" cy="1" r="1" fill="var(--line)" />
              </pattern>
            </defs>
            <rect width="800" height="400" fill="url(#dotgrid)" />
            <path d="M0,320 C80,310 140,260 220,250 C300,240 360,200 450,180 C540,160 620,120 700,80 C740,60 770,50 800,40 L800,400 L0,400 Z" fill="url(#csg)" />
            <path d="M0,320 C80,310 140,260 220,250 C300,240 360,200 450,180 C540,160 620,120 700,80 C740,60 770,50 800,40" fill="none" stroke="var(--accent)" strokeWidth="2.5" />
            {[80, 220, 360, 500, 640, 780].map((x, i) => (
              <g key={i}>
                <circle cx={x} cy={320 - i * 48} r="5" fill="var(--bg)" stroke="var(--accent)" strokeWidth="2" />
              </g>
            ))}
            <text x="40" y="50" fontFamily="var(--mono)" fontSize="13" fill="var(--ink-3)" letterSpacing="2">TICKETS RESOLVED / DAY · 6 MONTHS</text>
            <text x="40" y="380" fontFamily="var(--mono)" fontSize="11" fill="var(--ink-3)">JAN</text>
            <text x="380" y="380" fontFamily="var(--mono)" fontSize="11" fill="var(--ink-3)">APR</text>
            <text x="740" y="380" fontFamily="var(--mono)" fontSize="11" fill="var(--ink-3)">JUN</text>
          </svg>
        </Reveal>
      </div>
    </section>
  );
}

function CaseBody() {
  return (
    <section>
      <div className="wrap">
        <div className="case-body">
          <aside className="toc">
            <h4>On this page</h4>
            <ol>
              <li><a href="#challenge">The challenge</a></li>
              <li><a href="#approach">The approach</a></li>
              <li><a href="#workflow">First workflow</a></li>
              <li><a href="#scaling">Scaling up</a></li>
              <li><a href="#outcome">The outcome</a></li>
              <li><a href="#stack">Tech stack</a></li>
            </ol>
          </aside>
          <div className="case-prose">
            <h2 id="challenge">The challenge</h2>
            <p>
              In Q1 of last year, Northwind's customer base doubled. By Q3 it had tripled. The support queue followed —
              ticket volume jumped from <strong>4,100 a day to over 14,800</strong>. The team tried the obvious
              first: more macros, more triage tiers, a second support tool layered onto the first.
            </p>
            <p>None of it scaled. "We were drowning in pattern-matching," says Maya Chen, Northwind's Head of Operations.</p>

            <div className="pull-quote">
              <p>"Every new tier of automation we built was already obsolete by the time we deployed it. We needed something that could read context, not just match keywords."</p>
              <cite>Maya Chen · Head of Operations</cite>
            </div>

            <h2 id="approach">The approach</h2>
            <p>
              Northwind's engineering team spent two weeks evaluating five platforms before landing on Helix.
              The deciding factors:
            </p>
            <ul>
              <li><strong>Bring-your-own-model.</strong> They were already paying for Claude and GPT seats; Helix let them route per-step instead of paying twice.</li>
              <li><strong>Trace + replay.</strong> Their compliance team blocked the other vendors over auditability.</li>
              <li><strong>VPC deploy.</strong> No customer data left their AWS perimeter.</li>
              <li><strong>The composer.</strong> Their ops team — not their engineers — built the first workflow.</li>
            </ul>

            <h2 id="workflow">First workflow: refund triage</h2>
            <p>
              Northwind shipped their first agent in 48 hours: a refund-triage workflow that read the ticket, pulled
              the order from Stripe, checked the policy ledger, and either drafted a reply or escalated to a human.
            </p>
            <div className="case-visual">
              <div style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--ink-3)', marginBottom: 14, letterSpacing: '.04em', textTransform: 'uppercase' }}>
                Workflow · refund-triage v3
              </div>
              <div className="wf">
                {[
                  ['Trigger', ['Slack mention', 'Email tag', 'Zendesk webhook']],
                  ['Resolve', ['Stripe lookup', 'Policy check', 'PII redact']],
                  ['Reply', ['Draft response', 'Approve · @lead', 'Issue refund']],
                ].map(([col, items], i) => (
                  <div key={i} className="wf-col">
                    <div className="ch">{col}</div>
                    {items.map((it, j) => (
                      <div key={j} className="wf-card">
                        <div className="tt">{it}</div>
                        <div className="mt">{['8ms', '120ms', '210ms', '40ms', '60ms', '90ms', '180ms', '15ms', '320ms'][i*3 + j]}</div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
            <p>
              Within 30 days, the refund agent handled <strong>78% of incoming refund requests end-to-end</strong>.
              Average resolution time dropped from 4.2 hours to 2.4 minutes. Northwind's team focused on the harder 22%.
            </p>

            <h2 id="scaling">Scaling to 14 workflows</h2>
            <p>
              Northwind now runs 14 production workflows across support, billing, and account onboarding. Each one
              was built by the operations team in the composer, deployed by an engineer through Helix's CLI, and
              evaluated against a golden set before traffic-shifting.
            </p>

            <div className="pull-quote">
              <p>"What used to be a quarter-long Jira epic is now a Tuesday afternoon. The whole 'AI rollout' framing doesn't apply anymore — it's just how we ship ops."</p>
              <cite>Dev Patel · Staff Engineer</cite>
            </div>

            <h2 id="outcome">The outcome</h2>
            <ul>
              <li><strong>14,820 tickets/day</strong> handled by Helix workflows — a 264% lift in throughput.</li>
              <li><strong>91% auto-resolution rate</strong> with human-in-the-loop for sensitive cases.</li>
              <li><strong>$1.8M annualized savings</strong> from headcount avoided and tooling consolidated.</li>
              <li><strong>12 weeks</strong> from kickoff to positive ROI.</li>
            </ul>
            <p>
              Maya's team didn't shrink — it grew, by hiring senior ops engineers instead of L1 agents. The work changed.
              "We're shipping features now," she says. "Not putting out fires."
            </p>

            <h2 id="stack">What they ran</h2>
            <p>The Northwind workflow stack, in their own words:</p>
            <div className="stack-grid">
              {['claude-sonnet-4.5', 'gpt-5-mini', 'stripe', 'zendesk', 'slack', 'snowflake', 'postgres', 'linear', 'pagerduty', 'okta', 'aws-vpc', 'datadog'].map(t => (
                <span key={t} className="t">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function RelatedCases() {
  const more = [
    { lg: 'PX', name: 'Parallax', metric: '$1.2M / yr reclaimed', tag: 'B2B SaaS' },
    { lg: 'VX', name: 'Vertex Health', metric: '12-day onboarding', tag: 'Healthtech' },
    { lg: 'HA', name: 'Halcyon', metric: '94% auto-resolution', tag: 'E-commerce' },
  ];
  return (
    <section>
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="eyebrow">Keep reading</span>
          <h2 style={{ marginTop: 12 }}>More stories.</h2>
        </Reveal>
        <Stagger className="cases-grid">
          {more.map((c) => (
            <a href="#" key={c.name} className="case-card">
              <div className="top">
                <div className="lg-mock"><span className="glyph">{c.lg}</span>{c.name}</div>
                <span className="tag">{c.tag}</span>
              </div>
              <div className="metric" style={{ fontSize: 28 }}>{c.metric}</div>
              <div className="read-more">Read case study →</div>
            </a>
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
        <CaseHeader />
        <CaseBody />
        <RelatedCases />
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
