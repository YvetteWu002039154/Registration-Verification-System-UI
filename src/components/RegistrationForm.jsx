import React, { useState } from 'react'
import { submitRegistration } from '../utils/api'

export default function RegistrationForm({
  clearFrontUrl,
  setFormSubmitted,
  selectedCourse,
  setLastPayload
}) {

  const [first, setFirst] = useState( '')
  const [last, setLast] = useState('')
  const [email, setEmail] = useState( '')
  const [phoneFull, setPhoneFull] = useState( '')
  const [payerFirst, setPayerFirst] = useState( '')
  const [payerLast, setPayerLast] = useState( '')
  const [statusType, setStatusType] = useState( '')
  const [prCardNumber, setPrCardNumber] = useState( '')
  const [formId, setFormId] = useState( () => `/${Date.now()}` )

  const [submitting, setSubmitting] = useState(false)
  const [message, setMessage] = useState(null)

  // modern inline styles (defined in component scope)
  const inputStyle = { width: '100%', padding: '10px 12px', borderRadius: 10, border: '1px solid #243447', background: '#071222', color: '#e6eef8' }
  const labelStyle = { display: 'block', marginBottom: 6, color: '#9fb0c8', fontSize: 13 }
  const fieldsetStyle = { marginBottom: 12, border: '1px solid #16232b', padding: 12, borderRadius: 10 }
  const halfInput = { ...inputStyle, width: '48%' }
  const buttonStyle = { background: 'linear-gradient(90deg,#2563eb,#7c3aed)', color: '#fff', padding: '10px 18px', borderRadius: 10, border: 'none', cursor: 'pointer' }
  const buttonDisabledStyle = { ...buttonStyle, opacity: 0.6, cursor: 'not-allowed' }


  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage(null)

    // final guard on submit - ensure required fields and verification passed
    const missing = []
  // treat an empty formId as missing as well
  if (!formId) missing.push('Form ID')
    if (!first || !last) missing.push('Legal name')
    if (!email) missing.push('Email')
    if (!phoneFull) missing.push('Phone')
    if (!payerFirst || !payerLast) missing.push("Payer's name")
    if (!statusType) missing.push('Status type')
    if (!prCardNumber) missing.push('PR card number')
    if (!clearFrontUrl) missing.push('PR card image')

    if (missing.length) {
      setMessage(`Please provide/complete: ${missing.join(', ')}`)
      return
    }

    // ensure payload.form_id is never null/undefined; if user cleared it, fall back to a timestamped id
    const safeFormId = (formId && String(formId).trim()) || `${Date.now()}`
    const payload = {
      slug: safeFormId,
      q6_legalName: { first: (first || "").trim(), last: (last || "").trim() },
      q8_email: (email || "").trim(),
      q9_phoneNumber: { full: (phoneFull || "").trim() },
      q26_payersName: { first: (payerFirst || "").trim(), last: (payerLast || "").trim() },
      q29_areYou: (statusType || "").trim(),
      q11_prCard: (prCardNumber || "").trim(),
      clearFront: [clearFrontUrl],
    }

    try {
      setSubmitting(true)
      setMessage('Submitting registration...')
      // use selected course prices for the webhook query if available
      const query = selectedCourse ? { pr_amount: selectedCourse.pr_amount, normal_amount: selectedCourse.normal_amount } : { pr_amount: 150, normal_amount: 100 }
      const res = await submitRegistration(payload, query)

      // try to read JSON, but fall back to text
      let data = null
      try {
        data = await res.clone().json()
      } catch (e) {
        try {
          data = await res.clone().text()
        } catch (e2) {
          data = null
        }
      }

      const success = (data && typeof data === 'object' && data.message === 'Processed successfully') || res.ok
      if (success) {
        setMessage('Registration submitted successfully.')
        // capture the raw payload sent so ImageVerify can use the exact submitted values
        const sid = data && data.submission_id ? data.submission_id : null
        const register_info = {
          Full_Name: `${(first || '').trim()} ${(last || '').trim()}`.trim(),
          PR_Card_Number: (prCardNumber || '').trim(),
          Phone_Number: (phoneFull || '').trim(),
          Email: (email || '').trim(),
          Form_ID: safeFormId,
          Submission_ID: sid || ''
        }
        if (typeof setLastPayload === 'function') setLastPayload({ ...payload, register_info, submission_id: sid })
        if (typeof setFormSubmitted === 'function') setFormSubmitted(true)
      } else {
        const text = data ? (typeof data === 'string' ? data : JSON.stringify(data)) : `HTTP ${res.status}`
        setMessage(`Submission failed: ${text}`)
      }
    } catch (err) {
      console.error('submitRegistration error', err)
      setMessage(`Submission error: ${err?.message || String(err)}`)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 720, margin: '0 auto', fontFamily: 'Inter, system-ui, -apple-system, Roboto, sans-serif', color: '#e6eef8' }}>
      <h3>Personal Information</h3>

  {/* modern styles applied via variables defined above */}

      <div style={{ marginBottom: 8 }}>
        <label style={labelStyle}>Form ID (auto-generated)</label>
        <input value={formId} readOnly style={{ ...inputStyle, opacity: 0.85, cursor: 'not-allowed' }} />
      </div>

      <fieldset style={fieldsetStyle}>
        <legend style={{ padding: '0 8px' }}>Legal Name</legend>
        <div style={{ display: 'flex', gap: 8 }}>
          <input placeholder="First" value={first} onChange={(e) => setFirst(e.target.value)} style={{ ...halfInput }} />
          <input placeholder="Last" value={last} onChange={(e) => setLast(e.target.value)} style={{ ...halfInput }} />
        </div>
      </fieldset>

      <div style={{ marginBottom: 8 }}>
        <label style={labelStyle}>Email</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} style={inputStyle} />
      </div>

      <div style={{ marginBottom: 8 }}>
        <label style={labelStyle}>Phone</label>
        <input placeholder="+1 XXX XXX XXXX" value={phoneFull} onChange={(e) => setPhoneFull(e.target.value)} style={inputStyle} />
      </div>

      <fieldset style={fieldsetStyle}>
        <legend style={{ padding: '0 8px' }}>Payer Name</legend>
        <div style={{ display: 'flex', gap: 8 }}>
          <input placeholder="Payer First" value={payerFirst} onChange={(e) => setPayerFirst(e.target.value)} style={{ ...halfInput }} />
          <input placeholder="Payer Last" value={payerLast} onChange={(e) => setPayerLast(e.target.value)} style={{ ...halfInput }} />
        </div>
      </fieldset>

      <div style={{ marginBottom: 8 }}>
        <label style={labelStyle}>Type of status</label>
        <select value={statusType} onChange={(e) => setStatusType(e.target.value)} style={inputStyle}>
          <option value="">-- Select --</option>
          <option value="Yes I am">Yes I am</option>
          <option value="No I am not">No I am not</option>
        </select>
      </div>

      <div style={{ marginBottom: 8 }}>
        <label style={labelStyle}>PR Card Number</label>
        <input placeholder="0000-0000" value={prCardNumber} onChange={(e) => setPrCardNumber(e.target.value)} style={inputStyle} />
      </div>

      {/* <div style={{ marginTop: 12 }}>
        <div>PR Card Image URL: {clearFrontUrl || "-"}</div>
      </div> */}

      <div style={{ marginTop: 12 }}>
        <button
          type="submit"
          disabled={submitting}
          style={{
            background: submitting ? '#999' : '#2563eb',
            color: '#fff',
            padding: '10px 16px',
            borderRadius: 6,
            border: 'none',
            cursor: submitting ? 'not-allowed' : 'pointer'
          }}
        >
          {submitting ? 'Submitting...' : 'Submit Registration'}
        </button>
      </div>

      {message && (
        <div style={{ marginTop: 12 }}>
          {/(successfully|Submitted)/i.test(message) ? (
            <div style={{ background: '#052e14', color: '#86efac', padding: 12, borderRadius: 6 }}>
              ✅ {message}
            </div>
          ) : (
            <div style={{ background: '#2a0b0b', color: '#fca5a5', padding: 12, borderRadius: 6 }}>
              ❌ {message}
            </div>
          )}
        </div>
      )}
    </form>
  )
}