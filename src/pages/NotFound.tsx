import { Link } from 'react-router'

export default function NotFound() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#06152D', flexDirection: 'column', gap: '24px', padding: '40px', textAlign: 'center' }}>
      <p style={{ fontSize: 'clamp(80px, 15vw, 160px)', fontWeight: 700, color: 'rgba(255,255,255,0.08)', lineHeight: 1, letterSpacing: '-0.04em' }}>404</p>
      <h1 style={{ fontSize: 'clamp(24px, 3vw, 36px)', fontWeight: 400, color: '#ffffff', letterSpacing: '-0.02em' }}>
        Page Not Found
      </h1>
      <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.6)', maxWidth: '400px', lineHeight: 1.6 }}>
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link
        to="/"
        style={{
          fontSize: '13px', fontWeight: 500, letterSpacing: '0.14em',
          color: '#06152D', backgroundColor: '#e67e22',
          padding: '16px 36px', textTransform: 'uppercase', textDecoration: 'none',
          marginTop: '16px', display: 'inline-block',
        }}
      >
        Back to Home
      </Link>
    </div>
  )
}
