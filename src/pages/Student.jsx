import { useEffect, useMemo, useRef, useState } from 'react'
// NOTE: Fixed import path for socket, assuming socket.js is in src directory
// FIX: Corrected the import path for socket. socket.js should be imported from '../socket' if it's in src directory.
import { socket } from '../socket.js'

function getTabId() {
  if (!localStorage.getItem('poll_tab_id')) {
    localStorage.setItem('poll_tab_id', `${Date.now()}_${Math.random().toString(36).slice(2)}`)
  }
  return localStorage.getItem('poll_tab_id')
}

export default function Student() {
  const [name, setName] = useState(localStorage.getItem('poll_name') || '')
  const [joined, setJoined] = useState(!!localStorage.getItem('poll_joined'))
  const [state, setState] = useState(null)
  const [selected, setSelected] = useState(null)
  const [submitted, setSubmitted] = useState(false)
  const [now, setNow] = useState(Date.now())
  const timerIntervalRef = useRef(null)

  useEffect(() => {
    const tabId = getTabId()
    // Unique per tab: we still rely on socket id for server uniqueness
    if (joined && name) {
      socket.emit('student:join', name + ' #' + tabId.slice(-4))
    }
  }, [joined])

  useEffect(() => {
    const onState = (s) => setState(s)
    socket.on('poll:state', onState)
    return () => { socket.off('poll:state', onState) }
  }, [])

  useEffect(() => {
    if (state?.currentQuestion) {
      setSubmitted(false)
      if (!timerIntervalRef.current) {
        timerIntervalRef.current = setInterval(() => setNow(Date.now()), 250)
      }
    } else {
      clearInterval(timerIntervalRef.current)
      timerIntervalRef.current = null
    }
  }, [state?.currentQuestion?.id])

  const secondsLeft = useMemo(() => {
    if (!state?.currentQuestion) return 0
    const end = state.currentQuestion.startedAtMs + state.currentQuestion.timeLimitSec * 1000
    return Math.max(0, Math.ceil((end - now) / 1000))
  }, [state?.currentQuestion, now])

  function handleJoin(e) {
    e.preventDefault()
    const n = name.trim()
    if (!n) return
    localStorage.setItem('poll_name', n)
    localStorage.setItem('poll_joined', '1')
    setJoined(true)
    socket.emit('student:join', n)
  }

  function submit() {
    if (selected == null) return
    socket.emit('student:answer', selected)
    setSubmitted(true)
  }

  if (!joined) {
    return (
      <form onSubmit={handleJoin} style={{ display: 'grid', gap: 12, maxWidth: 480, margin: '24px auto', background: '#111827', padding: 16, borderRadius: 8, border: '1px solid #1F2937' }}>
        <h2 style={{ margin: 0 }}>Enter your name</h2>
        <input value={name} onChange={e => setName(e.target.value)} placeholder="Your name" style={{ width: '100%', padding: 10, borderRadius: 6, border: '1px solid #334155', background: '#0B1220', color: 'white' }} />
        <button type="submit" style={{ padding: '10px 14px', borderRadius: 8, background: '#10B981', color: '#011627', border: 'none' }}>Join</button>
      </form>
    )
  }

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      {!state?.currentQuestion ? (
        <section style={{ background: '#111827', padding: 16, borderRadius: 8, border: '1px solid #1F2937' }}>
          <div>No question yet. Please wait for your teacher.</div>
          {state?.history?.length > 0 && (
            <div style={{ marginTop: 12, color: '#94A3B8' }}>Previous polls available when asked.</div>
          )}
        </section>
      ) : submitted ? (
        <section style={{ background: '#111827', padding: 16, borderRadius: 8, border: '1px solid #1F2937' }}>
          <h2 style={{ marginTop: 0 }}>Thanks! Live Results</h2>
          <div style={{ color: '#94A3B8', marginBottom: 8 }}>Time left: {secondsLeft}s</div>
          <div style={{ display: 'grid', gap: 8 }}>
            {state.currentQuestion.options.map((opt, idx) => {
              const total = state.results?.totalVotes || 0
              const count = state.results?.totals?.[idx] || 0
              const pct = total ? Math.round((count / total) * 100) : 0
              return (
                <div key={idx} style={{ background: '#0B1220', border: '1px solid #334155', borderRadius: 6, padding: 8 }}>
                  <div style={{ marginBottom: 4 }}>{opt}</div>
                  <div style={{ background: '#111827', height: 8, borderRadius: 4, overflow: 'hidden' }}>
                    <div style={{ width: pct + '%', height: '100%', background: '#22D3EE' }} />
                  </div>
                  <div style={{ fontSize: 12, marginTop: 4 }}>{count} votes ({pct}%)</div>
                </div>
              )
            })}
          </div>
          <div style={{ color: '#94A3B8', fontSize: 12, marginTop: 8 }}>Total votes: {state.results?.totalVotes || 0}</div>
        </section>
      ) : (
        <section style={{ background: '#111827', padding: 16, borderRadius: 8, border: '1px solid #1F2937' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <h2 style={{ marginTop: 0 }}>{state.currentQuestion.text}</h2>
            <div style={{ color: '#94A3B8' }}>Time left: {secondsLeft}s</div>
          </div>
          <div style={{ display: 'grid', gap: 8 }}>
            {state.currentQuestion.options.map((opt, idx) => (
              <label key={idx} style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#0B1220', borderRadius: 6, border: '1px solid #334155', padding: 10 }}>
                <input type="radio" name="answer" checked={selected === idx} onChange={() => setSelected(idx)} />
                <div>{opt}</div>
              </label>
            ))}
          </div>
          <button disabled={selected == null} onClick={submit} style={{ marginTop: 12, padding: '10px 14px', borderRadius: 8, background: selected == null ? '#1F2937' : '#22D3EE', color: 'white', border: 'none' }}>Submit</button>
        </section>
      )}
    </div>
  )
}


