import { Link } from 'react-router-dom'

export default function Landing() {
  return (
    <div style={{ display: 'grid', placeItems: 'center', minHeight: '70vh' }}>
      <div style={{ background: '#111827', padding: 24, borderRadius: 12, border: '1px solid #1F2937', maxWidth: 560, width: '100%' }}>
        <div style={{ display: 'grid', gap: 12, textAlign: 'center' }}>
          <h1 style={{ margin: 0 }}>Welcome to Live Polling System</h1>
          <p style={{ color: '#94A3B8', margin: 0 }}>Interact in real-time. Choose your role to continue.</p>
          <div style={{ height: 16 }} />
          <Link to="/get-started" style={{ display: 'inline-block', padding: '12px 16px', borderRadius: 10, background: '#6366F1', color: 'white', textDecoration: 'none', width: 220, justifySelf: 'center' }}>Let's Get Started</Link>
        </div>
      </div>
    </div>
  )
}


