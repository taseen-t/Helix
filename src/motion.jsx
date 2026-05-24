/* global React */
// Motion utilities: scroll-reveal, animated counters, parallax, button ripple.
const { useEffect: useEffectM, useRef: useRefM, useState: useStateM } = React;

// Reveal: wraps children, adds .reveal class then .in when in viewport.
function Reveal({ children, delay = 0, className = '', as = 'div', ...rest }) {
  const ref = useRefM(null);
  useEffectM(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          el.classList.add('in');
          obs.unobserve(el);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  const Tag = as;
  const delayCls = delay ? ` d${delay}` : '';
  return (
    <Tag ref={ref} className={`reveal${delayCls} ${className}`} {...rest}>
      {children}
    </Tag>
  );
}

// Stagger: same but uses .stagger class so child elements stagger in
function Stagger({ children, className = '', as = 'div', ...rest }) {
  const ref = useRefM(null);
  useEffectM(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) { el.classList.add('in'); obs.unobserve(el); }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  const Tag = as;
  return (
    <Tag ref={ref} className={`stagger ${className}`} {...rest}>{children}</Tag>
  );
}

// Animated count-up (triggers on first viewport entry)
function Counter({ to, duration = 1400, prefix = '', suffix = '', decimals = 0 }) {
  const ref = useRefM(null);
  const [val, setVal] = useStateM(0);
  useEffectM(() => {
    const el = ref.current;
    if (!el) return;
    let started = false;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting && !started) {
          started = true;
          const start = performance.now();
          const tick = (now) => {
            const p = Math.min(1, (now - start) / duration);
            // easeOutCubic
            const e = 1 - Math.pow(1 - p, 3);
            setVal(to * e);
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          obs.unobserve(el);
        }
      });
    }, { threshold: 0.4 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [to, duration]);
  const formatted = decimals > 0
    ? val.toFixed(decimals)
    : Math.floor(val).toLocaleString();
  return <span ref={ref} className="count">{prefix}{formatted}{suffix}</span>;
}

// Subtle 3D parallax for the isometric stage on mouse move
function useStageParallax(ref) {
  useEffectM(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const baseX = 54, baseZ = -42;
    let tx = baseX, tz = baseZ, cx = baseX, cz = baseZ;
    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      tx = baseX + py * 8;
      tz = baseZ + px * 6;
    };
    const onLeave = () => { tx = baseX; tz = baseZ; };
    const loop = () => {
      cx += (tx - cx) * 0.08;
      cz += (tz - cz) * 0.08;
      el.style.transform = `rotateX(${cx}deg) rotateZ(${cz}deg)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const parent = el.parentElement;
    parent.addEventListener('mousemove', onMove);
    parent.addEventListener('mouseleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      parent.removeEventListener('mousemove', onMove);
      parent.removeEventListener('mouseleave', onLeave);
    };
  }, [ref]);
}

// Track mouse on buttons for ripple position
function useButtonRipple() {
  useEffectM(() => {
    const onMove = (e) => {
      const t = e.target.closest('.btn');
      if (!t) return;
      const r = t.getBoundingClientRect();
      t.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
      t.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%');
    };
    document.addEventListener('mousemove', onMove);
    return () => document.removeEventListener('mousemove', onMove);
  }, []);
}

Object.assign(window, { Reveal, Stagger, Counter, useStageParallax, useButtonRipple });

// ─── Cross-page persistence for tweak tokens ────────────────────────────
// Without this, navigating between index.html and pages/*.html resets the
// accent, dark mode, density, etc. back to their per-file EDITMODE defaults.
// We mirror the live values to localStorage and rehydrate on mount.
const __TOKEN_KEY = 'helix.tokens.v1';
function readPersistedTokens() {
  try {
    const s = localStorage.getItem(__TOKEN_KEY);
    return s ? JSON.parse(s) : {};
  } catch (e) { return {}; }
}
function usePersistTokens(t) {
  React.useEffect(() => {
    try { localStorage.setItem(__TOKEN_KEY, JSON.stringify(t)); } catch (e) {}
  });
}
Object.assign(window, { readPersistedTokens, usePersistTokens });
