import { useEffect, useMemo, useRef, useState } from 'react';
import { ARTICLE, DEMO_UNITS, EMAIL, LAYERS, LEGAL, LINKEDIN, NAV, PATH, STACK } from './data.js';

const reduceMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- hooks ---------- */

function useReveal() {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    if (!('IntersectionObserver' in window) || reduceMotion()) { setShown(true); return; }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setShown(true); io.disconnect(); }
    }, { rootMargin: '0px 0px -6% 0px' });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return [ref, shown];
}

function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const [ref, shown] = useReveal();
  return <Tag ref={ref} className={`reveal ${shown ? 'in' : ''} ${className}`} {...rest}>{children}</Tag>;
}

function useActiveSection(ids) {
  const [active, setActive] = useState(null);
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: '-40% 0px -55% 0px' });
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [ids]);
  return active;
}

function useScrollProgress() {
  const ref = useRef(null);
  useEffect(() => {
    const on = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (ref.current) ref.current.style.transform = `scaleX(${h > 0 ? Math.min(1, window.scrollY / h) : 0})`;
    };
    window.addEventListener('scroll', on, { passive: true });
    on();
    return () => window.removeEventListener('scroll', on);
  }, []);
  return ref;
}

/* ---------- small pieces ---------- */

const Logo = () => (
  <svg viewBox="0 0 64 64" aria-hidden="true">
    <defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#1f6fff" /><stop offset="1" stopColor="#62b6ff" /></linearGradient></defs>
    <rect width="64" height="64" rx="16" fill="url(#lg)" />
    <path fill="#fff" d="M12 12h13v13H12zM25 25h14v14H25zM39 12h13v13H39zM12 39h13v13H12zM39 39h13v13H39z" />
  </svg>
);

const Arrow = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
);

function Header() {
  const ids = useMemo(() => NAV.map((n) => n.id), []);
  const active = useActiveSection(ids);
  const bar = useScrollProgress();
  return (
    <>
      <div className="progress" ref={bar} aria-hidden="true" />
      <header className="site">
        <div className="bar glass">
          <a className="brand" href="#top" aria-label="Anil Kumar Kochera, back to top">
            <Logo />
            <span><b>Anil Kumar Kochera</b><small>Principal AI &amp; ML Engineer</small></span>
          </a>
          <nav aria-label="Sections">
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`} className={active === n.id ? 'on' : ''}>{n.label}</a>
            ))}
          </nav>
          <span className="status"><i className="dot" />Kansas City</span>
          <a className="cta" href="#contact">Get in touch</a>
        </div>
      </header>
    </>
  );
}

/* ---------- hero console: smooth chart + demo feed ---------- */

function smoothPath(points) {
  if (points.length < 2) return '';
  let d = `M ${points[0][0]} ${points[0][1]}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] || points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] || p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C ${c1[0].toFixed(1)} ${c1[1].toFixed(1)}, ${c2[0].toFixed(1)} ${c2[1].toFixed(1)}, ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
}

const W = 320, H = 96, N = 22;
const nextValue = (v) => Math.max(0.18, Math.min(0.86, v + (Math.random() - 0.46) * 0.16));
const makeUnit = (i) => {
  const [label, base] = DEMO_UNITS[i % DEMO_UNITS.length];
  return {
    id: `${i}-${Math.random().toString(36).slice(2, 7)}`,
    label,
    price: Math.round((base * (0.97 + Math.random() * 0.06)) / 10) * 10,
    days: 9 + Math.floor(Math.random() * 30),
  };
};

function Console() {
  const [series, setSeries] = useState(() => {
    const out = [0.42];
    for (let i = 1; i < N; i++) out.push(nextValue(out[i - 1]));
    return out;
  });
  const counter = useRef(3);
  const [rows, setRows] = useState(() => [makeUnit(2), makeUnit(1), makeUnit(0)]);

  useEffect(() => {
    if (reduceMotion()) return;
    const t = setInterval(() => {
      if (document.hidden) return;
      setSeries((s) => [...s.slice(1), nextValue(s[s.length - 1])]);
      setRows((r) => [makeUnit(counter.current++), ...r].slice(0, 3));
    }, 1900);
    return () => clearInterval(t);
  }, []);

  const pts = series.map((v, i) => [(i / (N - 1)) * W, H - 8 - v * (H - 20)]);
  const line = smoothPath(pts);
  const area = `${line} L ${W} ${H} L 0 ${H} Z`;
  const last = pts[pts.length - 1];

  return (
    <div className="console glass" role="img" aria-label="Demonstration panel with invented data: a smooth price trend chart and three example pricing predictions.">
      <div className="c-head">
        <span className="c-title">Pricing model</span>
        <span className="c-demo"><i className="dot" />Demo · invented data</span>
      </div>
      <svg className="chart" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1f6fff" stopOpacity=".32" />
            <stop offset="1" stopColor="#1f6fff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="stroke" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#7cc4ff" />
            <stop offset="1" stopColor="#1f6fff" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((g) => <line key={g} x1="0" x2={W} y1={H * g} y2={H * g} className="gridline" />)}
        <path d={area} fill="url(#area)" />
        <path d={line} fill="none" stroke="url(#stroke)" strokeWidth="2.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        <circle cx={last[0] - 3} cy={last[1]} r="4" className="tip" />
      </svg>
      <ul className="feed" aria-hidden="true">
        {rows.map((r) => (
          <li key={r.id}>
            <span className="v">{r.label}</span>
            <span className="p">${r.price.toLocaleString('en-US')}</span>
            <span className="d">{r.days} days</span>
          </li>
        ))}
      </ul>
      <p className="c-note">Illustration only. Not real vehicles, prices or company data.</p>
    </div>
  );
}

function Hero() {
  return (
    <div className="hero" id="top">
      <div className="wrap">
        <div>
          <p className="eyebrow glass"><i className="dot" />Principal AI &amp; ML Engineer · VINCUE</p>
          <h1>Production ML for automotive <em>pricing</em> and <em>inventory</em>.</h1>
          <p className="lead">I lead how every model at VINCUE is designed, trained, deployed and watched. Thousands of dealerships across North America price and stock their lots on what we ship.</p>
          <div className="actions">
            <a className="btn primary" href={`mailto:${EMAIL}`}>Email me <Arrow /></a>
            <a className="btn glass" href={LINKEDIN} rel="me noopener">LinkedIn</a>
            <a className="btn glass" href="#system">See the system</a>
          </div>
        </div>
        <div className="stage">
          <div className="portrait glass">
            <img src={`${import.meta.env.BASE_URL}anil.webp`} alt="Portrait of Anil Kumar Kochera" width="786" height="740" />
          </div>
          <Console />
        </div>
      </div>
    </div>
  );
}

/* ---------- sections ---------- */

function Results() {
  return (
    <section className="results" aria-label="Results">
      <div className="wrap">
        <Reveal className="glass claim-card">
          <p className="claim">I lead <strong>every production model</strong> at VINCUE, on <strong>one platform across three clouds</strong>. The pricing models cover about <strong>$200M</strong> of dealer inventory, scaling to <strong>$500M</strong>, and are built to <strong>double turn</strong> on the vehicles that tie up a dealer’s capital.</p>
          <p className="claim-note">Approximate figures and my own description of my role. Not official company statements.</p>
        </Reveal>
      </div>
    </section>
  );
}

function SystemExplorer() {
  const [sel, setSel] = useState('models');
  const x = LAYERS.find((l) => l.key === sel);
  const refs = useRef([]);
  const onKey = (e, i) => {
    const n = e.key === 'ArrowDown' ? i + 1 : e.key === 'ArrowUp' ? i - 1 : -1;
    if (n >= 0 && n < LAYERS.length) { e.preventDefault(); refs.current[n].focus(); setSel(LAYERS[n].key); }
  };
  return (
    <section id="system" aria-labelledby="system-h">
      <div className="wrap">
        <Reveal className="sec-head">
          <p className="kicker">The system</p>
          <h2 id="system-h">One system, led from raw data to the dealer's screen.</h2>
          <p>Most ML work stops at the model. Mine runs through every layer. Pick one.</p>
        </Reveal>
        <Reveal className="explorer">
          <div className="layers" role="tablist" aria-label="System layers" aria-orientation="vertical">
            {LAYERS.map((l, i) => (
              <button
                key={l.key} role="tab" type="button"
                ref={(el) => { refs.current[i] = el; }}
                className={`layer glass ${l.edge ? 'edge' : ''}`}
                aria-selected={sel === l.key} tabIndex={sel === l.key ? 0 : -1}
                onClick={() => setSel(l.key)} onKeyDown={(e) => onKey(e, i)}
              >
                <span className="name">{l.name}</span>
                <span className="sum">{l.sum}</span>
                <span className="arrow"><Arrow /></span>
              </button>
            ))}
          </div>
          <div className="detail glass" role="tabpanel" aria-live="polite">
            <div key={x.key} className="swap">
              <div className="tag"><span>{x.tag}</span><span className="pill">{x.badge}</span></div>
              <h3>{x.title}</h3>
              <p>{x.body}</p>
              <ul className="chips">{x.tools.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
            <div className="call">
              <span>{x.callLabel}</span>
              <q key={x.key} className="swap">{x.call}</q>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Count({ to }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!('IntersectionObserver' in window) || reduceMotion()) { setN(to); return; }
    let raf;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (now) => {
        const p = Math.min(1, (now - t0) / 900);
        setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    io.observe(ref.current);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to]);
  return <span ref={ref}>{n}</span>;
}

function Stack() {
  const total = STACK.reduce((a, s) => a + s.items.length, 0);
  return (
    <section id="stack" aria-labelledby="stack-h">
      <div className="wrap">
        <Reveal className="stack-top">
          <div className="sec-head">
            <p className="kicker">The stack</p>
            <h2 id="stack-h">Model to screen, and everything between.</h2>
            <p>Ten years across software engineering, analytics and data science. I build the whole thing, and I still write the code.</p>
          </div>
          <div className="count" aria-hidden="true"><Count to={total} /><small>tools and methods<br />across {STACK.length} layers</small></div>
        </Reveal>
        <Reveal className="matrix">
          {STACK.map((s) => (
            <div key={s.name} className={`m-card glass ${s.hot ? 'hot' : ''}`}>
              <h3>{s.name}{s.hot && <i>Now</i>}<span>{s.items.length}</span></h3>
              <ul>{s.items.map((it) => <li key={it}>{it}</li>)}</ul>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function Path() {
  return (
    <section id="path" aria-labelledby="path-h">
      <div className="wrap">
        <Reveal className="sec-head">
          <p className="kicker">The path</p>
          <h2 id="path-h">Developer, then analyst, then the person who leads the models.</h2>
        </Reveal>
        <Reveal className="timeline glass">
          {PATH.map((p) => (
            <div key={p.yrs} className={`stop ${p.now ? 'now' : ''}`}>
              <div className="yrs">{p.yrs}</div>
              <div className="who">{p.who}<span>{p.role}</span></div>
              <p>{p.text}</p>
            </div>
          ))}
        </Reveal>
        <p className="more">Full detail on <a href={LINKEDIN} rel="noopener">LinkedIn</a></p>
      </div>
    </section>
  );
}

function Also() {
  return (
    <section id="also" aria-label="Writing and hackathons">
      <div className="wrap">
        <Reveal className="also">
          <a className="panel glass article" href={ARTICLE} rel="noopener">
            <p className="label">Writing</p>
            <b>AI, Expertise, and the Guilt of Progress</b>
            <span className="s">Why reaching for AI on simple work feels like cheating, and what expertise is worth once you do it anyway.</span>
            <span className="go">Read the article <Arrow /></span>
          </a>
          <div className="panel glass">
            <p className="label">Hackathons</p>
            <ul className="wins">
              <li><span className="place">1<sup>st</sup></span><div><b>Hack-A-Roo, Fall 2022</b><span className="d">Team Synopsis · Computer Science and IT track</span></div></li>
              <li><span className="place">1<sup>st</sup></span><div><b>Hack-A-Roo, Spring 2022</b><span className="d">Team Eye-Conic Surveillance · real-time computer vision</span></div></li>
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    if (!navigator.clipboard) return;
    navigator.clipboard.writeText(EMAIL).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    }, () => {});
  };
  return (
    <section id="contact" className="contact" aria-labelledby="contact-h">
      <div className="wrap">
        <Reveal className="box glass">
          <p className="kicker">Contact</p>
          <p className="big" id="contact-h">If your ML has to earn its keep in production, let's talk.</p>
          <div className="actions">
            <a className="btn primary" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <button className="btn glass" type="button" onClick={copy}>{copied ? 'Copied' : 'Copy email'}</button>
            <a className="btn glass" href={LINKEDIN} rel="me noopener">LinkedIn</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="end">
      <div className="wrap">
        <div className="legal glass" id="legal">
          <p className="label">Legal</p>
          {LEGAL.map((t) => <p key={t}>{t}</p>)}
        </div>
        <div className="foot-row"><span>© {new Date().getFullYear()} Anil Kumar Kochera. All rights reserved.</span><span>Kansas City, Missouri</span></div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <div className="backdrop" aria-hidden="true"><i /><i /><i /><i /></div>
      <Header />
      <main>
        <Hero />
        <Results />
        <SystemExplorer />
        <Stack />
        <Path />
        <Also />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
