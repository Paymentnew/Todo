import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';

const ink = '#20231d';
const muted = '#77786f';
const olive = '#555b43';
const cream = '#f3f0e9';
const serif = 'Georgia, "Times New Roman", serif';

function App() {
  const [width, setWidth] = useState(window.innerWidth);
  const [menuOpen, setMenuOpen] = useState(false);
  const [added, setAdded] = useState(false);
  const mobile = width < 760;

  useEffect(() => {
    const resize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);

  const page = {
    minHeight: '100vh', background: cream, color: ink,
    fontFamily: 'Arial, Helvetica, sans-serif', overflow: 'hidden',
  };
  const navLink = { color: ink, textDecoration: 'none', fontSize: 10, letterSpacing: '1.5px', textTransform: 'uppercase' };
  const button = { background: ink, color: '#f7f4ed', border: 0, padding: '17px 24px', fontSize: 10, letterSpacing: '1.5px', textTransform: 'uppercase', cursor: 'pointer' };

  return <main style={page}>
    <div style={{ padding: mobile ? '0 20px' : '0 6.1%' }}>
      <header style={{ height: 90, display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #d9d6ce', position: 'relative', zIndex: 2 }}>
        <button aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)} style={{ ...navLink, background: 'none', border: 0, cursor: 'pointer', padding: 8, display: 'flex', gap: 9, alignItems: 'center' }}>
          <span style={{ fontSize: 18 }}>{menuOpen ? '×' : '☰'}</span>{!mobile && <span>Menu</span>}
        </button>
        <a href="#top" style={{ ...navLink, position: 'absolute', left: '50%', transform: 'translateX(-50%)', textAlign: 'center', lineHeight: 1.45 }}>
          <span style={{ fontFamily: serif, fontSize: mobile ? 16 : 20, letterSpacing: mobile ? '2px' : '3px' }}>ATELIER</span><br />
          <span style={{ fontSize: 8, letterSpacing: '3px' }}>HORLOGER</span>
        </a>
        <a href="#collection" style={{ ...navLink, fontSize: 9, padding: '12px 0', borderBottom: `1px solid ${ink}` }}>Explore collection <span style={{ marginLeft: 9 }}>↗</span></a>
      </header>

      {menuOpen && <nav aria-label="Main navigation" style={{ position: 'absolute', top: 78, left: mobile ? 20 : '6.1%', background: cream, border: '1px solid #d9d6ce', padding: 22, display: 'grid', gap: 18, zIndex: 4 }}>
        {[['Our story', '#story'], ['The collection', '#collection'], ['Craftsmanship', '#craft']].map(([name, href]) => <a key={name} href={href} onClick={() => setMenuOpen(false)} style={navLink}>{name} ↗</a>)}
      </nav>}

      <section id="top" style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : '0.86fr 1.14fr', minHeight: mobile ? 'auto' : 670, padding: mobile ? '50px 0 36px' : '69px 0 62px', alignItems: 'center', gap: mobile ? 34 : '4%' }}>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ color: olive, fontSize: 9, letterSpacing: '2px', textTransform: 'uppercase', marginBottom: 26 }}>Independent watchmaking · Est. 1984</div>
          <h1 style={{ font: `normal ${mobile ? 52 : 'clamp(58px, 6vw, 86px)'}/${mobile ? 0.99 : 0.97} ${serif}`, letterSpacing: '-3px', maxWidth: 500, margin: '0 0 25px' }}>Time,<br /><i style={{ color: olive }}>considered.</i></h1>
          <p style={{ color: muted, font: `normal ${mobile ? 15 : 16}px/1.8 ${serif}`, maxWidth: 350, margin: '0 0 32px' }}>A quieter kind of precision. Thoughtfully made timepieces for the moments that matter.</p>
          <a href="#collection" style={{ ...button, display: 'inline-block', textDecoration: 'none' }}>Discover the collection <span style={{ marginLeft: 22 }}>↗</span></a>
          <div style={{ marginTop: 57, display: 'flex', alignItems: 'center', gap: 14, color: muted, fontSize: 9, letterSpacing: '1.2px', textTransform: 'uppercase' }}><span style={{ width: 33, height: 1, background: '#aaa99f' }} /> Crafted for the long view</div>
        </div>
        <div style={{ position: 'relative', height: mobile ? 420 : 550, background: '#d9d5c9', overflow: 'hidden' }}>
          <img src="https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=1200&q=85" alt="A refined wristwatch with a dark leather strap" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 48%', display: 'block' }} />
          <div style={{ position: 'absolute', bottom: 20, left: 20, color: 'white', fontSize: 8, letterSpacing: '1.5px', textTransform: 'uppercase', textShadow: '0 1px 8px #333' }}>No. 04 · The Meridian</div>
          <div style={{ position: 'absolute', top: 20, right: 20, width: 54, height: 54, border: '1px solid #ffffffaa', borderRadius: '50%', display: 'grid', placeItems: 'center', color: 'white', font: `italic 12px ${serif}` }}>AH</div>
        </div>
      </section>

      <section id="collection" style={{ borderTop: '1px solid #d9d6ce', padding: mobile ? '34px 0 52px' : '36px 0 69px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', marginBottom: 25 }}>
          <div><div style={{ color: olive, fontSize: 9, letterSpacing: '1.8px', textTransform: 'uppercase', marginBottom: 10 }}>The collection</div><h2 style={{ font: `normal ${mobile ? 30 : 38}px ${serif}`, margin: 0 }}>Made to mark a moment.</h2></div>
          {!mobile && <a href="#craft" style={{ ...navLink, borderBottom: '1px solid #999', paddingBottom: 8 }}>View all timepieces ↗</a>}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : 'repeat(3, 1fr)', gap: mobile ? 15 : 20 }}>
          {[
            { name: 'The Meridian', type: 'Automatic · 38 mm', price: '$2,450', image: 'photo-1524805444758-089113d48a6d' },
            { name: 'The Nocturne', type: 'Hand-wound · 36 mm', price: '$2,850', image: 'photo-1524592094714-0f0654e20314' },
            { name: 'The Fieldwork', type: 'Automatic · 40 mm', price: '$2,250', image: 'photo-1508685096489-7aacd43bd3b1' },
          ].map((watch, index) => <article key={watch.name} style={{ background: '#e8e5dd' }}>
            <div style={{ height: mobile ? 280 : 275, overflow: 'hidden' }}><img src={`https://images.unsplash.com/${watch.image}?auto=format&fit=crop&w=850&q=80`} alt={`${watch.name} wristwatch`} style={{ height: '100%', width: '100%', objectFit: 'cover', display: 'block' }} /></div>
            <div style={{ padding: '19px 20px 21px', display: 'flex', justifyContent: 'space-between', alignItems: 'end' }}>
              <div><div style={{ color: muted, fontSize: 8, letterSpacing: '1.3px', textTransform: 'uppercase', marginBottom: 8 }}>{watch.type}</div><h3 style={{ margin: 0, font: `normal 21px ${serif}` }}>{watch.name}</h3></div>
              <div style={{ textAlign: 'right' }}><div style={{ fontSize: 11, marginBottom: 9 }}>{watch.price}</div><button onClick={() => setAdded(index)} style={{ background: 'transparent', border: 0, borderBottom: '1px solid #85857b', padding: '0 0 4px', fontSize: 8, letterSpacing: '1px', textTransform: 'uppercase', cursor: 'pointer' }}>{added === index ? 'Added ✓' : 'Discover ↗'}</button></div>
            </div>
          </article>)}
        </div>
      </section>

      <section id="story" style={{ background: olive, color: '#f4f1e9', margin: mobile ? '0 -20px' : '0 -6.55%', padding: mobile ? '48px 24px' : '72px 12%', display: 'grid', gridTemplateColumns: mobile ? '1fr' : '1fr 1fr', gap: 35, alignItems: 'center' }}>
        <div id="craft"><div style={{ color: '#d2d0c1', fontSize: 9, letterSpacing: '2px', textTransform: 'uppercase', marginBottom: 18 }}>The art of enough</div><h2 style={{ font: `normal ${mobile ? 37 : 48}px/1.1 ${serif}`, margin: '0 0 18px', maxWidth: 420 }}>Built slowly.<br /><i>Worn forever.</i></h2></div>
        <div><p style={{ color: '#deddd3', font: `normal 15px/1.85 ${serif}`, margin: '0 0 23px' }}>We believe the best things take their time. Every Atelier timepiece is assembled by hand, regulated in five positions, and made to be passed on.</p><a href="#collection" style={{ ...navLink, color: '#f4f1e9', borderBottom: '1px solid #aaa997', paddingBottom: 8 }}>A little about us ↗</a></div>
      </section>

      <footer style={{ padding: '27px 0', display: 'flex', justifyContent: 'space-between', color: muted, fontSize: 8, letterSpacing: '1px', textTransform: 'uppercase' }}><span>© 2025 Atelier Horloger</span><span>Made with intention in Le Locle, Switzerland</span></footer>
    </div>
  </main>;
}

createRoot(document.getElementById('root')).render(<App />);
