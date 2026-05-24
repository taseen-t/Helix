/* global React */
const { useState, useEffect, useRef } = React;

/* ===================== NAV ===================== */
function Nav({ dark, onToggleDark, current }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', on, { passive: true });
    on();
    return () => window.removeEventListener('scroll', on);
  }, []);
  const isCurr = (k) => current === k ? ' is-current' : '';
  return (
    <nav className={"nav " + (scrolled ? 'scrolled' : '')}>
      <div className="nav-inner">
        <div className="nav-left">
          <a href="index.html" className="brand">
            <span className="brand-mark"></span>
            <span>Helix</span>
          </a>
          <div className="nav-links">
            <a href="index.html#features" className={isCurr('platform')}>Platform</a>
            <a href="pages/customers.html" className={isCurr('customers')}>Customers</a>
            <a href="pages/pricing.html" className={isCurr('pricing')}>Pricing</a>
            <a href="pages/about.html" className={isCurr('about')}>About</a>
            <a href="#" className={isCurr('docs')}>Docs</a>
          </div>
        </div>
        <div className="nav-right">
          <button
            className={"theme-toggle " + (dark ? 'is-dark' : '')}
            onClick={onToggleDark}
            aria-label="Toggle dark mode"
            title={dark ? 'Switch to light mode' : 'Switch to dark mode'}>
            
            <span className="tt-thumb">
              <svg className="tt-sun" viewBox="0 0 20 20" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                <circle cx="10" cy="10" r="3.4" />
                <path d="M10 2v2M10 16v2M2 10h2M16 10h2M4.2 4.2l1.4 1.4M14.4 14.4l1.4 1.4M4.2 15.8l1.4-1.4M14.4 5.6l1.4-1.4" />
              </svg>
              <svg className="tt-moon" viewBox="0 0 20 20" width="12" height="12" fill="currentColor">
                <path d="M14.5 12.8A6 6 0 0 1 7.2 5.5a6.2 6.2 0 0 0-.2 1.7A6 6 0 0 0 13 13.2c.5 0 1-.06 1.5-.18a.5.5 0 0 0 0-.22z" />
              </svg>
            </span>
          </button>
          <a href="pages/contact.html" className="nav-signin">Sign in</a>
          <a href="pages/contact.html" className="btn btn-primary">
            Start free <span className="arrow">→</span>
          </a>
        </div>
      </div>
    </nav>);

}

/* ===================== HERO ===================== */
const ROTATING_WORDS = ['support', 'finance', 'sales', 'onboarding', 'ops'];

function Typer() {
  const [i, setI] = useState(0);
  const [txt, setTxt] = useState('');
  const [phase, setPhase] = useState('type'); // type | hold | erase
  useEffect(() => {
    const word = ROTATING_WORDS[i];
    let t;
    if (phase === 'type') {
      if (txt.length < word.length) t = setTimeout(() => setTxt(word.slice(0, txt.length + 1)), 70);else
      t = setTimeout(() => setPhase('hold'), 1500);
    } else if (phase === 'hold') {
      t = setTimeout(() => setPhase('erase'), 100);
    } else {
      if (txt.length > 0) t = setTimeout(() => setTxt(txt.slice(0, -1)), 35);else
      {
        setI((i + 1) % ROTATING_WORDS.length);
        setPhase('type');
      }
    }
    return () => clearTimeout(t);
  }, [txt, phase, i]);
  return (
    <span className="accent-word">
      {txt}
      <span className="caret"></span>
    </span>);

}

function IsoDashboard() {
  return (
    <div className="dash">
      <div className="dash-hd">
        <div>
          <div className="dash-title">Operations · Overview</div>
          <div className="dash-sub">last 7 days</div>
        </div>
        <div className="dot-row">
          <span className="dot"></span><span className="dot"></span><span className="dot"></span>
        </div>
      </div>
      <div className="dash-row">
        <div className="dash-stat"><div className="l">Tasks</div><div className="v">1,284</div><div className="d">+24.6%</div></div>
        <div className="dash-stat"><div className="l">Saved</div><div className="v">412h</div><div className="d">+18.2%</div></div>
      </div>
      <div className="dash-chart">
        <svg viewBox="0 0 220 80" preserveAspectRatio="none">
          <defs>
            <linearGradient id="g1" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="var(--accent)" stopOpacity=".35" />
              <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0,60 C20,55 40,30 60,32 C80,34 100,52 120,46 C140,40 160,12 180,18 C200,24 210,28 220,22 L220,80 L0,80 Z" fill="url(#g1)" />
          <path d="M0,60 C20,55 40,30 60,32 C80,34 100,52 120,46 C140,40 160,12 180,18 C200,24 210,28 220,22" fill="none" stroke="var(--accent)" strokeWidth="1.6" />
        </svg>
      </div>
    </div>);

}

function IsoSide() {
  return (
    <div className="dash">
      <div className="dash-hd">
        <div className="dash-title">Active Agents</div>
        <div className="dash-sub">8 live</div>
      </div>
      <div className="dash-list">
        {[
        ['SC', 'Support Copilot', '98%'],
        ['BR', 'Billing Reconciler', '99%'],
        ['LE', 'Lead Enricher', '94%'],
        ['QA', 'QA Reviewer', '91%']].
        map(([a, n, v]) =>
        <div className="dash-item" key={n}>
            <span className="av" style={{ background: 'var(--accent)' }}></span>
            <span className="nm">{n}</span>
            <span className="vl">{v}</span>
          </div>
        )}
      </div>
    </div>);

}

function IsoChip() {
  return (
    <div className="chip-mock">
      <div className="ic">H</div>
      <div>
        <div className="ttl">Runtime</div>
        <div className="sub">99.99% uptime</div>
      </div>
    </div>);

}

function IsoMini() {
  return (
    <div className="dash">
      <div className="dash-hd">
        <div className="dash-title">Throughput</div>
        <div className="dash-sub">req/s</div>
      </div>
      <div className="dash-bar">
        {[40, 60, 35, 80, 55, 90, 70, 95, 65].map((h, i) =>
        <i key={i} style={{ height: h + '%' }}></i>
        )}
      </div>
    </div>);

}

function HeroStage() {
  const ref = useRef(null);
  useStageParallax(ref);
  return (
    <div className="stage-wrap">
      <div className="iso-grid"></div>
      <div className="iso-stage" ref={ref}>
        <div className="iso-card iso-main iso-float-0"><IsoDashboard /></div>
        <div className="iso-card iso-side iso-float-1"><IsoSide /></div>
        <div className="iso-card iso-chip iso-float-2"><IsoChip /></div>
        <div className="iso-card iso-mini iso-float-3"><IsoMini /></div>
      </div>
      <div className="iso-tag tag-1"><span className="pulse"></span><Counter to={247} suffix=" tasks shipped today" /></div>
      <div className="iso-tag tag-2"><span className="pulse"></span>Agent · resolving #4821</div>
      <div className="iso-tag tag-3"><span className="pulse"></span>+<Counter to={38} suffix="% faster vs last week" /></div>
    </div>);

}

function Hero({ variant }) {
  return (
    <section className="hero">
      <div className="hero-orb"></div>
      <div className="hero-orb b"></div>
      <div className="wrap">
        <div className="hero-grid" data-variant={variant}>
          <Reveal>
            <div className="hero-badge">
              <span className="pill">New</span>
              <span>Helix Workflows 2.0 — now in GA</span>
            </div>
            <h1>
              The AI workforce<br />
              for <Typer />.
            </h1>
            <p className="lede" style={{ marginTop: 22 }}>Helix runs your back-office on autopilot. Deploy purpose-built AI agents that read your data, follow your playbooks, and ship work end-to-end in days, not quarters.



            </p>
            <div className="hero-ctas">
              <a href="#" className="btn btn-primary">Start free <span className="arrow">→</span></a>
              <a href="#" className="btn btn-ghost">Book a demo</a>
            </div>
            <div className="hero-meta">
              <span><b><Counter to={4200} />+</b> teams running on Helix</span>
              <span><b>SOC 2</b> · Type II</span>
              <span><b>14-day</b> trial · no card</span>
            </div>
          </Reveal>
          <Reveal delay={2}>
            <HeroStage />
          </Reveal>
        </div>
      </div>
    </section>);

}

/* ===================== LOGOS ===================== */
function Logos() {
  const items = [
  ['dot', 'Northwind'], ['sq', 'Parallax'], ['tri', 'Vertex'], ['ring', 'Halcyon'],
  ['dot', 'Meridian'], ['sq', 'Glyph'], ['tri', 'Orbital'], ['ring', 'Lumen'],
  ['dot', 'Cobalt'], ['sq', 'Strata']];

  return (
    <section className="logos">
      <div className="wrap logos-inner">
        <span className="logos-label">Trusted by operators at</span>
        <div className="logos-marquee">
          <div className="logos-track">
            {[...items, ...items].map(([shape, name], i) =>
            <div className="logo-mock" key={i}>
                <span className={shape}></span>{name}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>);

}

/* ===================== FEATURES GRID ===================== */
function FeaturesGrid() {
  return (
    <section id="features">
      <div className="wrap">
        <div className="panel">
          <Reveal className="sec-head">
            <span className="eyebrow">Platform</span>
            <h2>One platform. <span className="accent">Every workflow.</span></h2>
            <p className="lede">A composable runtime for AI agents that plugs into the tools you already use. Compose, deploy, monitor no glue code.
            </p>
          </Reveal>
          <Stagger className="feat-grid">
          <div className="feat span-8">
            <div className="ic-box">01</div>
            <h3>Multi-agent orchestration</h3>
            <p>Route work across a team of specialized agents that hand off context, escalate, and stay in sync.</p>
            <div className="preview">
              <div className="mock-agents">
                {[
                  ['SC', 'Triage', 'idle'],
                  ['BR', 'Investigate', 'running'],
                  ['QA', 'Verify', 'queued']].
                  map(([a, n, s], i) =>
                  <div className="row" key={i}>
                    <span className="av">{a}</span>
                    <span className="nm">{n} · ticket #{4821 + i}</span>
                    <span className="st">{s}</span>
                  </div>
                  )}
              </div>
              <div className="hover-reveal">
                <span className="preview-label">Live agent graph →</span>
              </div>
            </div>
          </div>
          <div className="feat span-4">
            <div className="ic-box">02</div>
            <h3>Observability built in</h3>
            <p>Trace every decision, every prompt, every output. Replay any run.</p>
            <div className="preview">
              <Reveal className="mock-bars bar-grow">
                {[40, 70, 50, 85, 60, 95, 72, 88].map((h, i) => <i key={i} style={{ height: h + '%' }}></i>)}
              </Reveal>
              <div className="hover-reveal"><span className="preview-label">Open trace viewer →</span></div>
            </div>
          </div>
          <div className="feat span-4">
            <div className="ic-box">03</div>
            <h3>Guardrails by default</h3>
            <p>Policy, PII redaction, and human-in-the-loop, scoped per workflow.</p>
            <div className="preview">
              <div className="tag-grid" style={{ padding: 14 }}>
                <span className="t">policy:strict</span>
                <span className="t">pii:redact</span>
                <span className="t">budget:$200</span>
                <span className="t">approver:lead</span>
                <span className="t">retry:3</span>
              </div>
              <div className="hover-reveal"><span className="preview-label">Configure policies →</span></div>
            </div>
          </div>
          <div className="feat span-4">
            <div className="ic-box">04</div>
            <h3>200+ integrations</h3>
            <p>Salesforce, Stripe, Slack, Notion, Linear, Snowflake, Postgres, S3 …</p>
            <div className="preview">
              <div className="mock-flow">
                <div className="node"><span className="dot"></span>Slack message</div>
                <div className="arrow"></div>
                <div className="node"><span className="dot"></span>Linear issue</div>
                <div className="arrow"></div>
                <div className="node"><span className="dot"></span>PagerDuty</div>
              </div>
              <div className="hover-reveal"><span className="preview-label">Browse 200 connectors →</span></div>
            </div>
          </div>
          <div className="feat span-4">
            <div className="ic-box">05</div>
            <h3>Bring your own model</h3>
            <p>GPT, Claude, Gemini, Llama, or fine-tuned. Switch per step.</p>
            <div className="preview">
              <div className="tag-grid" style={{ padding: 14 }}>
                <span className="t">claude-sonnet-4.5</span>
                <span className="t">gpt-5</span>
                <span className="t">gemini-2.5</span>
                <span className="t">llama-4</span>
                <span className="t">fine-tuned:internal</span>
              </div>
              <div className="hover-reveal"><span className="preview-label">Model routing →</span></div>
            </div>
          </div>
          <div className="feat span-4">
            <div className="ic-box">06</div>
            <h3>Enterprise-ready</h3>
            <p>SOC 2 Type II, HIPAA-eligible, SSO, audit log, deploy in your VPC.</p>
            <div className="preview">
              <div className="tag-grid" style={{ padding: 14 }}>
                <span className="t">SOC 2 II</span>
                <span className="t">HIPAA</span>
                <span className="t">ISO 27001</span>
                <span className="t">SAML SSO</span>
                <span className="t">VPC deploy</span>
              </div>
              <div className="hover-reveal"><span className="preview-label">Security overview →</span></div>
            </div>
          </div>
          </Stagger>
        </div>
      </div>
    </section>);

}

Object.assign(window, { Nav, Hero, Logos, FeaturesGrid });