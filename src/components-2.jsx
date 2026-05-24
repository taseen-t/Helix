/* global React */
const { useState: useState2 } = React;

/* ===================== STORIES (alternating) ===================== */
function Stories() {
  return (
    <section id="stories">
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="eyebrow">How it works</span>
          <h2>From inbox to outcome —<br /><span style={{ color: 'var(--ink-3)' }}>without the babysitting.</span></h2>
        </Reveal>

        {/* STORY 1 */}
        <Reveal className="story" as="div">
          <div>
            <span className="eyebrow">Step 01 · Compose</span>
            <h2>Describe the job. Helix wires the workflow.</h2>
            <p>Write a prompt or pick a playbook. Helix proposes the steps, integrations, and guardrails — you approve, tweak, and ship.</p>
            <div className="story-list">
              {[
                'Natural-language workflow builder',
                '120+ pre-built playbooks for ops, sales, support',
                'Versioned, branchable, and rollback-safe',
              ].map(t => (
                <div className="it" key={t}><span className="ck">✓</span>{t}</div>
              ))}
            </div>
          </div>
          <div className="story-vis svis-1">
            <div className="topbar"><b>helix · /workflows/new</b><span>● draft</span></div>
            <div className="code-mock">
{`when `}<span className="k">slack</span>{` mentions `}<span className="s">"refund"</span>{`
  → `}<span className="v">extract</span>{`(order_id, amount)
  → `}<span className="v">lookup</span>{`(stripe.charges)
  `}<span className="c">{`// guardrails: amount <= $500`}</span>{`
  → `}<span className="v">draft</span>{`(reply, tone: `}<span className="s">"warm"</span>{`)
  → `}<span className="v">await</span>{` approval `}<span className="k">@lead</span>{`
  → `}<span className="v">issue</span>{` refund
  → `}<span className="v">log</span>{`(linear, `}<span className="n">"#ops-refunds"</span>{`)`}
            </div>
            <div className="tag-grid">
              <span className="t">3 steps · 0 errors</span>
              <span className="t">est. runtime 8s</span>
              <span className="t">cost: $0.014</span>
            </div>
          </div>
        </Reveal>

        {/* STORY 2 */}
        <Reveal className="story" data-flip="true" as="div">
          <div>
            <span className="eyebrow">Step 02 · Run</span>
            <h2>Agents work the queue, you watch the metrics.</h2>
            <p>Helix scales horizontally and routes each task to the right specialist. Every run is observable, replayable, and explainable.</p>
            <div className="story-list">
              {[
                'Auto-scaling agent pool with cost caps',
                'Full trace + replay for every decision',
                'Slack, email, and on-call alerts on anomalies',
              ].map(t => (
                <div className="it" key={t}><span className="ck">✓</span>{t}</div>
              ))}
            </div>
          </div>
          <div className="story-vis svis-2">
            <div className="topbar"><b>analytics · last 24h</b><span>● live</span></div>
            <div className="kpi-grid">
              <div className="kpi-tile"><div className="lab">Resolved</div><div className="num">1,284</div><div className="delta">+24.6%</div></div>
              <div className="kpi-tile"><div className="lab">Avg latency</div><div className="num">2.4s</div><div className="delta">−18%</div></div>
              <div className="kpi-tile"><div className="lab">Cost / task</div><div className="num">$0.04</div><div className="delta">−32%</div></div>
            </div>
            <div className="line-chart">
              <svg viewBox="0 0 400 140" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="lg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--accent)" stopOpacity=".4" />
                    <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M0,110 C40,100 60,70 90,75 C120,80 140,40 180,50 C220,60 240,20 280,30 C320,40 350,55 400,30 L400,140 L0,140 Z" fill="url(#lg)" className="draw-fill" />
                <path d="M0,110 C40,100 60,70 90,75 C120,80 140,40 180,50 C220,60 240,20 280,30 C320,40 350,55 400,30" fill="none" stroke="var(--accent)" strokeWidth="2" className="draw-path" />
                {[0, 80, 160, 240, 320, 400].map((x, i) => (
                  <line key={i} x1={x} y1="0" x2={x} y2="140" stroke="var(--line)" strokeDasharray="2 4" />
                ))}
              </svg>
            </div>
          </div>
        </Reveal>

        {/* STORY 3 */}
        <Reveal className="story" as="div">
          <div>
            <span className="eyebrow">Step 03 · Improve</span>
            <h2>Every run teaches the next one.</h2>
            <p>Helix surfaces failure modes, auto-suggests prompt and policy edits, and lets you A/B test variants in production safely.</p>
            <div className="story-list">
              {[
                'Continuous evals against your golden set',
                'Auto-suggested prompt and policy edits',
                'Safe A/B tests with traffic shaping',
              ].map(t => (
                <div className="it" key={t}><span className="ck">✓</span>{t}</div>
              ))}
            </div>
          </div>
          <div className="story-vis svis-3" data-flip="true">
            <div className="topbar"><b>queue · all teams</b><span>4 active</span></div>
            <div className="table-mock">
              {[
                ['#4821', 'Refund · order_3091', 'resolved', 'ok'],
                ['#4822', 'Lead enrichment · acme.co', 'resolved', 'ok'],
                ['#4823', 'PII redaction · ticket_882', 'review', 'warn'],
                ['#4824', 'Invoice match · stripe_ch', 'resolved', 'ok'],
                ['#4825', 'Onboarding · user_4412', 'resolved', 'ok'],
              ].map(([id, t, s, c], i) => (
                <div className="trow" key={i}>
                  <span className="av">{['SC','LE','QA','BR','OB'][i]}</span>
                  <span><span className="mono" style={{ color: 'var(--ink-3)', marginRight: 8 }}>{id}</span>{t}</span>
                  <span className={c === 'warn' ? 'stt warn' : 'stt'}>{s}</span>
                  <span className="mono" style={{ color: 'var(--ink-3)', fontSize: 11 }}>{(2 + i * 0.4).toFixed(1)}s</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ===================== PRICING ===================== */
function Pricing() {
  return (
    <section id="pricing">
      <div className="wrap">
        <Reveal className="sec-head center">
          <span className="eyebrow" style={{ justifyContent: 'center' }}>Pricing</span>
          <h2>Start free. Scale when you ship.</h2>
          <p className="lede" style={{ marginLeft: 'auto', marginRight: 'auto' }}>
            Usage-based pricing with predictable caps. Pay for outcomes — not seats.
          </p>
        </Reveal>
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
            <a href="#" className="btn btn-ghost btn-block">Get started</a>
          </div>
          <div className="plan featured">
            <span className="ribbon">Most popular</span>
            <div>
              <div className="plan-name">Team</div>
              <p className="plan-desc">For growing ops & engineering teams.</p>
            </div>
            <div className="plan-price">$49<small>/seat / mo</small></div>
            <ul className="plan-feat-list">
              <li>Unlimited agents</li>
              <li>50k tasks / month included</li>
              <li>Observability + replay</li>
              <li>Bring your own model</li>
              <li>SSO + audit log</li>
              <li>Email & Slack support</li>
            </ul>
            <a href="#" className="btn btn-accent btn-block">Start 14-day trial</a>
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
            <a href="#" className="btn btn-ghost btn-block">Talk to sales</a>
          </div>
        </Stagger>
      </div>
    </section>
  );
}

/* ===================== FAQ ===================== */
const FAQS = [
  {
    q: 'How is Helix different from building this in-house?',
    a: 'Helix gives you the runtime, observability, and integrations out of the box — so your team focuses on the playbook, not the plumbing. Most customers ship their first workflow in under a day.',
  },
  {
    q: 'Which models can I use?',
    a: 'Helix is model-agnostic. Route each step to the best model for the job — GPT, Claude, Gemini, Llama, or a model you’ve fine-tuned. Bring your own keys or use ours.',
  },
  {
    q: 'How do you handle safety and PII?',
    a: 'Policies and PII redaction are scoped per workflow. Every action is logged, reversible, and gated by approvers you choose. SOC 2 Type II audited.',
  },
  {
    q: 'Can we deploy in our own cloud?',
    a: 'Yes. Enterprise customers can deploy Helix into their own VPC on AWS, GCP, or Azure with no data leaving the perimeter.',
  },
  {
    q: 'What does pricing actually look like?',
    a: 'A flat seat fee covers the platform, plus a tiny per-task rate for runtime. Most teams land under $0.05 per resolved task with volume discounts kicking in fast.',
  },
  {
    q: 'Is there a free trial?',
    a: '14 days, no credit card. Bring a workflow and we’ll help you ship it in the first hour.',
  },
];

function FAQ({ data, title, sideTitle }) {
  const [open, setOpen] = useState2(0);
  const faqs = data || FAQS;
  return (
    <section id="faq">
      <div className="wrap faq-wrap">
        <div className="faq-side">
          <span className="eyebrow">FAQ</span>
          <h2 style={{ marginTop: 14 }}>{title || 'Questions, answered.'}</h2>
          <p style={{ marginTop: 16, color: 'var(--ink-3)', fontSize: 15 }}>
            {sideTitle || 'Need more detail? Talk to a real engineer in our shared Slack.'}
          </p>
          <a href="#" className="btn btn-ghost" style={{ marginTop: 22 }}>Open Slack →</a>
        </div>
        <div className="faq-list">
          {faqs.map((f, i) => (
            <div key={i} className={"faq-row " + (open === i ? 'open' : '')}>
              <button className="faq-q" onClick={() => setOpen(open === i ? -1 : i)}>
                <span>{f.q}</span>
                <span className="plus">+</span>
              </button>
              <div className="faq-a">
                <div className="faq-a-inner">{f.a}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ===================== CTA + FOOTER ===================== */
function CTA() {
  return (
    <section>
      <div className="wrap">
        <Reveal className="cta-banner" as="div">
          <span className="eyebrow" style={{ color: 'color-mix(in srgb, var(--bg) 60%, transparent)', justifyContent: 'center' }}>Get started</span>
          <h2 style={{ marginTop: 14 }}>Ship your first agent<br />before lunch.</h2>
          <p>Spin up Helix, connect your stack, and put your first workflow in production — all in under an hour.</p>
          <div className="hero-ctas">
            <a href="#" className="btn btn-accent">Start free <span className="arrow">→</span></a>
            <a href="#" className="btn btn-ghost">Book a demo</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-col">
            <a href="index.html" className="brand" style={{ marginBottom: 16 }}>
              <span className="brand-mark"></span>
              <span>Helix</span>
            </a>
            <p style={{ fontSize: 14, color: 'var(--ink-3)', maxWidth: 32 + 'ch' }}>
              The AI operations platform for modern teams. Built in San Francisco & Lisbon.
            </p>
          </div>
          <div className="foot-col">
            <h4>Product</h4>
            <ul>
              <li><a href="index.html#features">Platform</a></li>
              <li><a href="index.html#stories">Workflows</a></li>
              <li><a href="pages/pricing.html">Pricing</a></li>
              <li><a href="#">Integrations</a></li>
              <li><a href="#">Changelog</a></li>
            </ul>
          </div>
          <div className="foot-col">
            <h4>Company</h4>
            <ul>
              <li><a href="pages/about.html">About</a></li>
              <li><a href="pages/customers.html">Customers</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Press</a></li>
              <li><a href="pages/contact.html">Contact</a></li>
            </ul>
          </div>
          <div className="foot-col">
            <h4>Resources</h4>
            <ul>
              <li><a href="#">Docs</a></li>
              <li><a href="#">Cookbook</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Security</a></li>
              <li><a href="#">Trust center</a></li>
            </ul>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© 2026 Helix Labs, Inc.</span>
          <span className="mono">helix.run · v2.0.4</span>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, { Stories, Pricing, FAQ, CTA, Footer });
