import React, { useState } from 'react'
import { checkIdentification } from '../utils/api'

export default function ImageVerify({ imageUrl, lastPayload, onVerified }) {
  const [status, setStatus] = useState('')
  const [verified, setVerified] = useState(null) // null = unknown
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)

  const handleVerify = async () => {
    if (!imageUrl) return
    setLoading(true)
    setStatus('Verifying...')
    try {
      const fullName = `${lastPayload?.q6_legalName?.first || ""} ${lastPayload?.q6_legalName?.last || ""}`.trim();
      const payload = {
        image_url: imageUrl,
        full_name: fullName,
        pr_card_number: lastPayload?.q11_prCard || '',
        phone_number: lastPayload?.q9_phoneNumber?.full || '',
        email: lastPayload?.q8_email || '',
        form_id: lastPayload?.slug || ''
      }
      console.log(payload)

      const res = await checkIdentification(payload)
      const r = res && res.result ? res.result : res
      setResult(r)
      const confidence = r?.confidence ?? 0
      const isupdated = r?.update_success === true
      console.log('Result:',  r)

      const ok = r?.is_valid === true
    
      setVerified(ok)
      setStatus(ok ? 'Verified' : 'Not valid')

      if (typeof onVerified === 'function') onVerified(!!ok, r)
    } catch (err) {
      console.error(err)
      setStatus('Verification failed')
      setVerified(false)
      setResult(null)
      if (typeof onVerified === 'function') onVerified(false, null)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ marginTop: 12 }}>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <button
          onClick={handleVerify}
          disabled={!imageUrl || loading}
          style={{
            background: loading ? '#94a3b8' : '#10b981',
            color: '#fff',
            padding: '8px 12px',
            borderRadius: 8,
            border: 'none',
            cursor: (!imageUrl || loading) ? 'not-allowed' : 'pointer'
          }}
        >
          {loading ? 'Verifying...' : 'Verify Image'}
        </button>

        </div>

        {/* Status row: placed below the button */}
        <div style={{ marginTop: 12, display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'flex-start' }}>

            {/* Right: stacked status & update messages */}
            <div style={{ minWidth: 220, display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-start' }}>
            {verified === true && (
                <div style={{ background: '#052e14', color: '#86efac', padding: 10, borderRadius: 8 }}>
                ✅ Verified • Confidence: {(result?.confidence ?? 0).toFixed(2)}
                </div>
            )}
            {verified === false && (
                <div style={{ background: '#2a0b0b', color: '#fca5a5', padding: 10, borderRadius: 8 }}>
                ❌ Not valid • Confidence: {(result?.confidence ?? 0).toFixed(2)}
                </div>
            )}
            {verified === null && (
                <div style={{ color: '#64748b', fontSize: 13 }}>Status: {status || 'Idle'}</div>
            )}

            {result?.update_success === true && (
                <div style={{ background: '#052e14', color: '#86efac', padding: 10, borderRadius: 8 }}>
                ✅ Updated To Database
                </div>
            )}
            {result?.update_success === false && (
                <div style={{ background: '#2a0b0b', color: '#fca5a5', padding: 10, borderRadius: 8 }}>
                ❌ Not Able To Update To Database
                </div>
            )}
        </div>
      </div>

      <div style={{ marginTop: 10 }}>
        <div style={{ fontSize: 13, color: '#eef2f9ff' }}>Detected doc types: <strong>{Array.isArray(result?.doc_type) ? result.doc_type.join(', ') : '-'}</strong></div>
      </div>
    </div>
  )
}
