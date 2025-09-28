export default function Waiting() {
  return (
    <div style={{ display: 'grid', placeItems: 'center', minHeight: '60vh' }}>
      <div style={{ background: '#111827', padding: 24, borderRadius: 12, border: '1px solid #1F2937', width: 420, textAlign: 'center' }}>
        <div style={{ fontSize: 18, fontWeight: 600 }}>Waiting for the next question...</div>
        <div style={{ color: '#94A3B8', marginTop: 8 }}>Stay tuned. The teacher will start a poll shortly.</div>
      </div>
    </div>
  )
}


