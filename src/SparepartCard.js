import React, { useState } from 'react';

function SparepartCard({ produk }) {
  const [hovered, setHovered] = useState(false);
  const inStock = produk.stok > 0;

  return (
    <div
      style={{
        ...styles.card,
        borderColor: hovered ? '#dc2626' : '#1e1e1e',
        transform: hovered ? 'translateY(-3px)' : 'translateY(0)',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Gambar */}
      <div style={styles.imgWrap}>
        <img
          src={produk.gambar}
          alt={produk.nama}
          style={{
            ...styles.img,
            transform: hovered ? 'scale(1.05)' : 'scale(1)',
            filter: hovered
              ? 'grayscale(0%) contrast(1.1)'
              : 'grayscale(20%) contrast(1.05)',
          }}
        />
        <div style={styles.imgOverlay} />
        <div
          style={{
            ...styles.badge,
            backgroundColor: hovered ? '#dc2626' : 'rgba(10,10,10,0.85)',
            color: hovered ? '#fff' : '#888',
            borderColor: hovered ? '#dc2626' : '#2a2a2a',
          }}
        >
          {produk.kategori}
        </div>
      </div>

      {/* Body */}
      <div style={styles.body}>
        <div style={styles.nama}>{produk.nama}</div>
        <div style={styles.deskripsi}>{produk.deskripsi}</div>

        <div style={styles.footer}>
          <div style={styles.harga}>{produk.harga}</div>

          {inStock ? (
            <div style={styles.stokOk}>
              <span style={styles.dotGreen} />
              Stok Tersedia — {produk.stok} unit
            </div>
          ) : (
            <div style={styles.stokHabis}>
              <span style={styles.dotGray} />
              Stok Habis (Indent)
            </div>
          )}

          <button
            style={inStock ? styles.btnAktif : styles.btnMati}
            disabled={!inStock}
          >
            {inStock ? 'Beli Sekarang' : 'Hubungi Admin'}
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  card: {
    backgroundColor: '#111111',
    border: '1px solid #1e1e1e',
    borderRadius: '8px',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    transition: 'border-color 0.2s ease, transform 0.2s ease',
    cursor: 'default',
  },

  imgWrap: {
    position: 'relative',
    height: '200px',
    overflow: 'hidden',
    backgroundColor: '#0d0d0d',
  },
  img: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 0.4s ease, filter 0.4s ease',
    display: 'block',
  },
  imgOverlay: {
    position: 'absolute',
    inset: 0,
    background: 'linear-gradient(to top, #111111 0%, transparent 55%)',
    pointerEvents: 'none',
  },
  badge: {
    position: 'absolute',
    top: '12px',
    left: '12px',
    fontFamily: "'Rajdhani', sans-serif",
    fontSize: '10px',
    fontWeight: '700',
    letterSpacing: '1.5px',
    textTransform: 'uppercase',
    padding: '4px 10px',
    borderRadius: '3px',
    border: '1px solid',
    transition: 'background-color 0.2s, color 0.2s, border-color 0.2s',
  },

  body: {
    padding: '18px 20px 20px',
    display: 'flex',
    flexDirection: 'column',
    flexGrow: 1,
  },
  nama: {
    fontFamily: "'Rajdhani', sans-serif",
    fontSize: '17px',
    fontWeight: '700',
    color: '#f0f0f0',
    marginBottom: '6px',
    letterSpacing: '0.3px',
    lineHeight: '1.3',
  },
  deskripsi: {
    fontSize: '12.5px',
    color: '#666',
    lineHeight: '1.6',
    marginBottom: '16px',
    flexGrow: 1,
  },

  footer: {
    marginTop: 'auto',
  },
  harga: {
    fontFamily: "'Rajdhani', sans-serif",
    fontSize: '22px',
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: '10px',
    letterSpacing: '0.5px',
  },

  stokOk: {
    fontSize: '11.5px',
    color: '#3d9970',
    fontWeight: '600',
    letterSpacing: '0.5px',
    textTransform: 'uppercase',
    marginBottom: '12px',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  stokHabis: {
    fontSize: '11.5px',
    color: '#555',
    fontWeight: '600',
    letterSpacing: '0.5px',
    textTransform: 'uppercase',
    marginBottom: '12px',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  dotGreen: {
    display: 'inline-block',
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    backgroundColor: '#3d9970',
    flexShrink: 0,
  },
  dotGray: {
    display: 'inline-block',
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    backgroundColor: '#333',
    flexShrink: 0,
  },

  btnAktif: {
    display: 'block',
    width: '100%',
    padding: '11px',
    borderRadius: '4px',
    fontFamily: "'Rajdhani', sans-serif",
    fontSize: '13px',
    fontWeight: '700',
    letterSpacing: '2px',
    textTransform: 'uppercase',
    cursor: 'pointer',
    border: 'none',
    backgroundColor: '#dc2626',
    color: '#fff',
    transition: 'background-color 0.15s ease',
  },
  btnMati: {
    display: 'block',
    width: '100%',
    padding: '11px',
    borderRadius: '4px',
    fontFamily: "'Rajdhani', sans-serif",
    fontSize: '13px',
    fontWeight: '700',
    letterSpacing: '2px',
    textTransform: 'uppercase',
    cursor: 'not-allowed',
    border: '1px solid #2a2a2a',
    backgroundColor: 'transparent',
    color: '#444',
  },
};

export default SparepartCard;