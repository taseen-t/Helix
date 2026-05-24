/* global React, ReactDOM, Nav, Footer, Reveal, useButtonRipple, useTweaks, TweaksPanel, TweakSection, TweakColor, TweakToggle, TweakRadio */

const { useState: useContactS } = React;

function ContactHero() {
  return (
    <section className="hero page-hero">
      <div className="hero-orb"></div>
      <div className="hero-orb b"></div>
      <div className="wrap">
        <Reveal as="div" style={{ maxWidth: 760 }}>
          <span className="eyebrow">Talk to us</span>
          <h1>Book a 30-minute<br /><span className="accent">walkthrough.</span></h1>
          <p className="lede">
            A real engineer (not a sales bot) will show you Helix running your kind of workflow.
            If it doesn&rsquo;t fit, we&rsquo;ll say so.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function ContactBody() {
  const [submitted, setSubmitted] = useContactS(false);
  const [form, setForm] = useContactS({
    name: '', email: '', company: '', role: '', size: '', use: '', message: '', consent: false,
  });
  const set = (k, v) => setForm(prev => ({ ...prev, [k]: v }));

  return (
    <section>
      <div className="wrap">
        <Reveal className="contact-grid" as="div">
          <aside className="contact-side">
            <span className="eyebrow">What to expect</span>
            <h2 style={{ fontSize: 'clamp(24px, 2.6vw, 32px)', marginTop: 14, letterSpacing: '-0.02em', lineHeight: 1.2 }}>
              No slides. Just your workflow, running.
            </h2>
            <ul>
              <li>
                <span className="num">1</span>
                <span><b>15-min intake.</b> We learn what you're trying to ship and where it's blocked.</span>
              </li>
              <li>
                <span className="num">2</span>
                <span><b>30-min build.</b> A solutions engineer wires up your first workflow live, on your data (or a sample).</span>
              </li>
              <li>
                <span className="num">3</span>
                <span><b>Decision.</b> You leave with a working agent and a clear answer on fit. No follow-up sequence.</span>
              </li>
            </ul>

            <div style={{ marginTop: 36, padding: 20, borderRadius: 14, background: 'var(--surface)', border: '1px solid var(--line)' }}>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--ink-3)', letterSpacing: '.06em', textTransform: 'uppercase' }}>Other ways to reach us</div>
              <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 10, fontSize: 14 }}>
                <div><span style={{ color: 'var(--ink-3)' }}>Sales</span> · <a href="mailto:sales@helix.run" style={{ color: 'var(--ink)' }}>sales@helix.run</a></div>
                <div><span style={{ color: 'var(--ink-3)' }}>Support</span> · <a href="mailto:support@helix.run" style={{ color: 'var(--ink)' }}>support@helix.run</a></div>
                <div><span style={{ color: 'var(--ink-3)' }}>Press</span> · <a href="mailto:press@helix.run" style={{ color: 'var(--ink)' }}>press@helix.run</a></div>
                <div><span style={{ color: 'var(--ink-3)' }}>Security</span> · <a href="mailto:security@helix.run" style={{ color: 'var(--ink)' }}>security@helix.run</a></div>
              </div>
            </div>
          </aside>

          <div className="contact-card">
            {submitted ? (
              <div style={{ minHeight: 460, display: 'grid', placeItems: 'center', textAlign: 'center' }}>
                <div>
                  <div style={{
                    width: 64, height: 64, borderRadius: 99, margin: '0 auto 20px',
                    background: 'color-mix(in srgb, var(--accent) 18%, transparent)',
                    color: 'var(--accent)', display: 'grid', placeItems: 'center', fontSize: 28,
                  }}>✓</div>
                  <h3 style={{ fontFamily: 'var(--display)', fontSize: 26, fontWeight: 500, letterSpacing: '-0.02em' }}>You're booked.</h3>
                  <p style={{ marginTop: 12, color: 'var(--ink-2)', maxWidth: 380 }}>
                    We'll be in touch within one business day to confirm a time. Watch your inbox for a calendar invite.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="form-grid">
                <div className="field">
                  <label>Name</label>
                  <input required type="text" placeholder="Maya Chen" value={form.name} onChange={(e) => set('name', e.target.value)} />
                </div>
                <div className="field">
                  <label>Work email</label>
                  <input required type="email" placeholder="you@company.com" value={form.email} onChange={(e) => set('email', e.target.value)} />
                </div>
                <div className="field">
                  <label>Company</label>
                  <input required type="text" placeholder="Acme Inc." value={form.company} onChange={(e) => set('company', e.target.value)} />
                </div>
                <div className="field">
                  <label>Role</label>
                  <select value={form.role} onChange={(e) => set('role', e.target.value)}>
                    <option value="">Select…</option>
                    <option>Founder / Exec</option>
                    <option>Engineering</option>
                    <option>Operations</option>
                    <option>Product</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="field">
                  <label>Team size</label>
                  <select value={form.size} onChange={(e) => set('size', e.target.value)}>
                    <option value="">Select…</option>
                    <option>Just me</option>
                    <option>2–10</option>
                    <option>11–50</option>
                    <option>51–200</option>
                    <option>201–1000</option>
                    <option>1000+</option>
                  </select>
                </div>
                <div className="field">
                  <label>Primary use case</label>
                  <select value={form.use} onChange={(e) => set('use', e.target.value)}>
                    <option value="">Select…</option>
                    <option>Support automation</option>
                    <option>Sales / lead enrichment</option>
                    <option>Finance ops</option>
                    <option>Onboarding</option>
                    <option>Internal tooling</option>
                    <option>Exploring</option>
                  </select>
                </div>
                <div className="field full">
                  <label>What are you trying to ship?</label>
                  <textarea placeholder="Tell us about the workflow you'd like to put on autopilot…" value={form.message} onChange={(e) => set('message', e.target.value)} />
                </div>
                <label className="consent full">
                  <input type="checkbox" checked={form.consent} onChange={(e) => set('consent', e.target.checked)} />
                  <span>I agree to Helix using the info I provide to contact me about this request. We never share your data — see our privacy policy.</span>
                </label>
                <div className="full" style={{ display: 'flex', gap: 12, alignItems: 'center', marginTop: 4 }}>
                  <button type="submit" className="btn btn-primary" style={{ flex: '0 0 auto' }}>
                    Book my walkthrough <span className="arrow">→</span>
                  </button>
                  <span style={{ fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--ink-3)' }}>Typical reply: under 4 hours</span>
                </div>
              </form>
            )}
          </div>
        </Reveal>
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
      <Nav dark={t.dark} onToggleDark={() => setTweak('dark', !t.dark)} />
      <main>
        <ContactHero />
        <ContactBody />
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
