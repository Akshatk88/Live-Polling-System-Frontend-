import { useEffect, useState } from 'react'
import { socket } from '../socket.js'

export default function History() {
  const [state, setState] = useState(null)
  useEffect(() => {
    const onState = (s) => setState(s)
    socket.on('poll:state', onState)
    socket.emit('teacher:join')
    return () => { socket.off('poll:state', onState) }
  }, [])

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <h2 style={{ marginTop: 0 }}>Past Polls</h2>
      {!state?.history?.length && <div style={{ color: '#94A3B8' }}>No history yet.</div>}
      <div style={{ display: 'grid', gap: 8 }}>
        {state?.history?.map(h => (
          <div key={h.id} style={{ background: '#111827', border: '1px solid #334155', borderRadius: 10, padding: 12 }}>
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
    </div>
  )
}


