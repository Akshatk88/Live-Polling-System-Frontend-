import { Outlet, Link, useLocation } from 'react-router-dom'

export default function App() {
  const { pathname } = useLocation()
  return (
    <div style={{ fontFamily: 'Inter, system-ui, Arial', minHeight: '100vh', background: '#0F172A', color: 'white' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 24px', borderBottom: '1px solid #1F2937' }}>
        <h1 style={{ margin: 0, fontSize: 18 }}>Live Polling System</h1>
         <nav style={{ display: 'flex', gap: 12 }}>
          <Link to="/" style={{ color: pathname === '/' ? '#fff' : '#94A3B8' }}>Home</Link>
          <Link to="/get-started" style={{ color: pathname.startsWith('/get-started') ? '#fff' : '#94A3B8' }}>Get Started</Link>
          <Link to="/student" style={{ color: pathname.startsWith('/student') ? '#fff' : '#94A3B8' }}>Student</Link>
          <Link to="/teacher" style={{ color: pathname.startsWith('/teacher') ? '#fff' : '#94A3B8' }}>Teacher</Link>
          <Link to="/history" style={{ color: pathname.startsWith('/history') ? '#fff' : '#94A3B8' }}>History</Link>
        </nav>
      </header>
      <main style={{ padding: 24, maxWidth: 960, margin: '0 auto' }}>
        <Outlet />
      </main>
    </div>
  )
}


