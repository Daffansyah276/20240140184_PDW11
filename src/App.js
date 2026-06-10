import React from 'react';
import { tokoInfo, listSparepart } from './data';
import SparepartCard from './SparepartCard';

/* ─── Google Fonts (Rajdhani) ───────────────────────────────────────── */
const fontLink = document.createElement('link');
fontLink.rel = 'stylesheet';
fontLink.href =
  'https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;500;600;700&display=swap';
document.head.appendChild(fontLink);

/* ─── Speed-lines SVG (dekoratif di hero) ───────────────────────────── */
function SpeedLines() {
  return (
    <svg
      style={styles.speedlines}
      viewBox="0 0 800 200"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <line x1="0" y1="80"  x2="900" y2="60"  stroke="white" strokeWidth="1"   />
      <line x1="0" y1="100" x2="900" y2="75"  stroke="white" strokeWidth="0.5" />
      <line x1="0" y1="120" x2="900" y2="95"  stroke="white" strokeWidth="1.5" />
      <line x1="0" y1="60"  x2="900" y2="130" stroke="white" strokeWidth="0.5" />
      <line x1="0" y1="140" x2="900" y2="110" stroke="white" strokeWidth="0.8" />
      <line x1="100" y1="0" x2="900" y2="200" stroke="white" strokeWidth="0.5" />
      <line x1="200" y1="0" x2="900" y2="150" stroke="white" strokeWidth="0.3" />
      <line x1="0" y1="150" x2="700" y2="20"  stroke="white" strokeWidth="0.4" />
    </svg>
  );
}

/* ─── App ────────────────────────────────────────────────────────────── */
function App() {
  return (
    <div style={styles.root}>

      {/* ── HERO ── */}
      <header style={styles.hero}>
        <div style={styles.redBar} />
        <SpeedLines />

        <h1 style={styles.brand}>
          ARYA{' '}
          <span style={styles.brandAccent}>MOTORSPORT</span>{' '}
          PARTS
        </h1>
        <p style={styles.slogan}>{tokoInfo.slogan}</p>

        <div style={styles.statsRow}>
          {tokoInfo.stats.map((s, i) => (
            <React.Fragment key={s.label}>
              {i > 0 && <div style={styles.statDivider} />}
              <div style={styles.stat}>
                <div style={styles.statNum}>{s.num}</div>
                <div style={styles.statLabel}>{s.label}</div>
              </div>
            </React.Fragment>
          ))}
        </div>
      </header>

      {/* ── MAIN ── */}
      <main style={styles.main}>
        <div style={styles.sectionHeader}>
          <div style={styles.sectionLine} />
          <span style={styles.sectionTitle}>Katalog Sparepart &amp; Aksesoris</span>
          <div style={styles.sectionLine} />
        </div>

        <div style={styles.grid}>
          {listSparepart.map((item) => (
            <SparepartCard key={item.id} produk={item} />
          ))}
        </div>
      </main>

      {/* ── FOOTER ── */}
      <footer style={styles.footer}>
        <div style={styles.footerLogo}>
          ARYA <span style={styles.footerAccent}>MOTORSPORT</span> PARTS
        </div>
        <p style={styles.footerSub}>
          &copy; 2026 &mdash; Tugas Praktikum Pemrograman Web UMY
        </p>
      </footer>

    </div>
  );
}

/* ─── Styles ─────────────────────────────────────────────────────────── */
const styles = {
  root: {
    fontFamily: "'Rajdhani', 'Segoe UI', Roboto, sans-serif",
    backgroundColor: '#0a0a0a',
    minHeight: '100vh',
    color: '#e8e8e8',
    display: 'flex',
    flexDirection: 'column',
  },

  /* Hero */
  hero: {
    position: 'relative',
    backgroundColor: '#0d0d0d',
    borderBottom: '1px solid #1e1e1e',
    overflow: 'hidden',
    padding: '52px 32px 44px',
    textAlign: 'center',
  },
  redBar: {
    position: 'absolute',
    top: 0, left: 0, right: 0,
    height: '3px',
    backgroundColor: '#dc2626',
  },
  speedlines: {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    opacity: 0.06,
    pointerEvents: 'none',
  },
  brand: {
    fontFamily: "'Rajdhani', sans-serif",
    fontSize: 'clamp(24px, 5vw, 38px)',
    fontWeight: '700',
    letterSpacing: '3px',
    textTransform: 'uppercase',
    color: '#ffffff',
    margin: '0 0 4px',
    lineHeight: 1.1,
    position: 'relative',
  },
  brandAccent: {
    color: '#dc2626',
  },
  slogan: {
    fontSize: '13px',
    color: '#666',
    letterSpacing: '2px',
    textTransform: 'uppercase',
    fontFamily: "'Rajdhani', sans-serif",
    fontWeight: '500',
    margin: '0 0 28px',
    position: 'relative',
  },
  statsRow: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'stretch',
    gap: '32px',
    position: 'relative',
  },
  stat: {
    textAlign: 'center',
  },
  statNum: {
    fontFamily: "'Rajdhani', sans-serif",
    fontSize: '24px',
    fontWeight: '700',
    color: '#dc2626',
    lineHeight: 1,
  },
  statLabel: {
    fontSize: '11px',
    color: '#555',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    marginTop: '2px',
  },
  statDivider: {
    width: '1px',
    backgroundColor: '#2a2a2a',
    alignSelf: 'stretch',
  },

  /* Main */
  main: {
    padding: '40px 24px',
    maxWidth: '1100px',
    margin: '0 auto',
    flexGrow: 1,
    width: '100%',
    boxSizing: 'border-box',
  },
  sectionHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    marginBottom: '32px',
  },
  sectionLine: {
    flex: 1,
    height: '1px',
    backgroundColor: '#1e1e1e',
  },
  sectionTitle: {
    fontFamily: "'Rajdhani', sans-serif",
    fontSize: '13px',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '3px',
    color: '#555',
    whiteSpace: 'nowrap',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '20px',
  },

  /* Footer */
  footer: {
    backgroundColor: '#080808',
    borderTop: '1px solid #1a1a1a',
    padding: '28px 24px',
    textAlign: 'center',
  },
  footerLogo: {
    fontFamily: "'Rajdhani', sans-serif",
    fontSize: '15px',
    fontWeight: '700',
    letterSpacing: '3px',
    color: '#2e2e2e',
    textTransform: 'uppercase',
    marginBottom: '6px',
  },
  footerAccent: {
    color: '#dc2626',
  },
  footerSub: {
    fontSize: '12px',
    color: '#2a2a2a',
    margin: 0,
    letterSpacing: '0.5px',
  },
};

export default App;