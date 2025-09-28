import { useEffect, useMemo, useRef, useState } from 'react'
// NOTE: Fixed import path for socket, assuming socket.js is in src directory
// FIX: Corrected the import path for socket. socket.js should be imported from '../socket' if it's in src directory.
import { socket } from '../socket.js'

export default function Teacher() {
  const [text, setText] = useState('')
  const [options, setOptions] = useState(['', ''])
  const [timeLimit, setTimeLimit] = useState(60)
  const [state, setState] = useState(null)
  const [error, setError] = useState('')
  const timerIntervalRef = useRef(null)
  const [now, setNow] = useState(Date.now())

  useEffect(() => {
    socket.emit('teacher:join')
    const onState = (s) => setState(s)
    const onErr = (msg) => setError(msg)
    socket.on('poll:state', onState)
    socket.on('error:message', onErr)
    return () => {
      socket.off('poll:state', onState)
      socket.off('error:message', onErr)
    }
  }, [])

  useEffect(() => {
    if (state?.currentQuestion) {
      if (!timerIntervalRef.current) {
        timerIntervalRef.current = setInterval(() => setNow(Date.now()), 250)
      }
    } else {
      clearInterval(timerIntervalRef.current)
      timerIntervalRef.current = null
    }
  }, [state?.currentQuestion])

  const secondsLeft = useMemo(() => {
    if (!state?.currentQuestion) return 0
    const end = state.currentQuestion.startedAtMs + state.currentQuestion.timeLimitSec * 1000
    return Math.max(0, Math.ceil((end - now) / 1000))
  }, [state?.currentQuestion, now])

  const canAsk = !state?.currentQuestion && (state?.studentCount ?? 0) > 0

  function askQuestion() {
    setError('')
    const cleanOptions = options.map(o => o.trim()).filter(Boolean)
    socket.emit('teacher:ask', { text: text.trim(), options: cleanOptions, timeLimitSec: Number(timeLimit) || 60 })
  }

  function endQuestion() {
    socket.emit('teacher:end')
  }

  function resetAll() {
    socket.emit('teacher:reset')
  }

  function updateOption(i, value) {
    const next = options.slice()
    next[i] = value
    setOptions(next)
  }

  function addOption() {
    setOptions(prev => [...prev, ''])
  }

  function removeOption(i) {
    if (options.length <= 2) return
    setOptions(prev => prev.filter((_, idx) => idx !== i))
  }

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <section style={{ background: '#111827', padding: 16, borderRadius: 8, border: '1px solid #1F2937' }}>
        <h2 style={{ margin: '0 0 8px 0' }}>Create Question</h2>
        <div style={{ display: 'grid', gap: 8 }}>
          <label>
            <div>Question</div>
            <input value={text} onChange={e => setText(e.target.value)} placeholder="Type your question" style={{ width: '100%', padding: 10, borderRadius: 6, border: '1px solid #334155', background: '#0B1220', color: 'white' }} />
          </label>
          <div>
            <div style={{ marginBottom: 6 }}>Options</div>
            <div style={{ display: 'grid', gap: 6 }}>
              {options.map((opt, i) => (
                <div key={i} style={{ display: 'flex', gap: 8 }}>
                  <input value={opt} onChange={e => updateOption(i, e.target.value)} placeholder={`Option ${i+1}`} style={{ flex: 1, padding: 10, borderRadius: 6, border: '1px solid #334155', background: '#0B1220', color: 'white' }} />
                  <button onClick={() => removeOption(i)} style={{ padding: '8px 10px', borderRadius: 6, background: '#1F2937', color: 'white', border: '1px solid #374151' }}>Remove</button>
                </div>
              ))}
              <button onClick={addOption} style={{ padding: '8px 10px', borderRadius: 6, background: '#0EA5E9', color: '#011627', border: 'none', width: 'fit-content' }}>Add Option</button>
            </div>
          </div>
          <label>
            <div>Time Limit (seconds)</div>
            <input type="number" min={5} max={300} value={timeLimit} onChange={e => setTimeLimit(e.target.value)} style={{ width: '100%', padding: 10, borderRadius: 6, border: '1px solid #334155', background: '#0B1220', color: 'white' }} />
          </label>
          <div style={{ display: 'flex', gap: 8 }}>
            <button disabled={!canAsk} onClick={askQuestion} style={{ padding: '10px 14px', borderRadius: 8, background: canAsk ? '#10B981' : '#1F2937', color: 'white', border: 'none' }}>Ask Question</button>
            {state?.currentQuestion && (
              <button onClick={endQuestion} style={{ padding: '10px 14px', borderRadius: 8, background: '#EF4444', color: 'white', border: 'none' }}>End Now</button>
            )}
            <button onClick={resetAll} style={{ padding: '10px 14px', borderRadius: 8, background: '#334155', color: 'white', border: 'none' }}>Reset</button>
          </div>
          {error && <div style={{ color: '#FCA5A5' }}>{error}</div>}
        </div>
      </section>

      <section style={{ background: '#111827', padding: 16, borderRadius: 8, border: '1px solid #1F2937' }}>
        <h2 style={{ margin: '0 0 8px 0' }}>Live</h2>
        {!state?.currentQuestion ? (
          <div>No active question. Students joined: {state?.studentCount ?? 0}</div>
        ) : (
          <div style={{ display: 'grid', gap: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
              <div style={{ fontWeight: 600 }}>{state.currentQuestion.text}</div>
              <div>Time left: {secondsLeft}s</div>
            </div>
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
            <div style={{ color: '#94A3B8', fontSize: 12 }}>Total votes: {state.results?.totalVotes || 0}</div>
          </div>
        )}
      </section>

      {state?.history?.length > 0 && (
        <section style={{ background: '#111827', padding: 16, borderRadius: 8, border: '1px solid #1F2937' }}>
          <h2 style={{ margin: '0 0 8px 0' }}>History</h2>
          <div style={{ display: 'grid', gap: 8 }}>
            {state.history.map((h) => (
              <div key={h.id} style={{ border: '1px solid #334155', borderRadius: 8, padding: 12 }}>
                <div style={{ fontWeight: 600, marginBottom: 6 }}>{h.text}</div>
                <div style={{ display: 'grid', gap: 6 }}>
                  {h.options.map((o, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <div>{o}</div>
                      <div>{h.results?.[i] || 0}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}


