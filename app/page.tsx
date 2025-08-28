import GodzillaMap from './components/GodzillaMapFixed';

export default function Home() {
  return (
    <main style={{ minHeight: '100vh', width: '100vw', position: 'relative', background: 'linear-gradient(45deg, #0a0a0a, #001122)' }}>
      <div
        style={{
          position: 'absolute',
          zIndex: 2,
          width: '100%',
          textAlign: 'center',
          background: 'linear-gradient(180deg, rgba(0,0,0,0.9) 0%, rgba(0,20,40,0.8) 100%)',
          color: '#00ffff',
          padding: '1rem',
          top: 0,
          left: 0,
          boxShadow: '0 0 20px rgba(0,255,255,0.3), 0 4px 8px rgba(0,0,0,0.5)',
          borderBottom: '2px solid #00ffff',
        }}
      >
        <h1
          style={{
            fontSize: 'clamp(1.5rem, 5vw, 2.5rem)',
            fontWeight: 900,
            letterSpacing: '0.1em',
            margin: 0,
            textShadow: '0 0 15px #00ffff, 0 0 25px #00ffff',
            lineHeight: 1.1,
            fontFamily: 'monospace',
            textTransform: 'uppercase',
          }}
        >
          G.E.A.R.T. PROTOCOL ACTIVE
        </h1>
        <p style={{ 
          fontSize: 'clamp(0.8rem, 2vw, 1rem)', 
          margin: '0.5rem 0 0 0',
          color: '#ff0080',
          fontFamily: 'monospace',
          letterSpacing: '0.05em'
        }}>
          KAIJU THREAT DETECTED • EVACUATION SYSTEM ONLINE
        </p>
      </div>
      <GodzillaMap />
    </main>
  );
}
