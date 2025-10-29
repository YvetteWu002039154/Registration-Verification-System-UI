// Use relative /api paths so dev server can proxy to the backend and avoid CORS in the browser.
export async function checkIdentification(body) {
  const res = await fetch('/api/check-identification', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  })
  return res.json()
}

export async function submitRegistration(payload, query = { pr_amount: 150, normal_amount: 100 }) {
  const qs = new URLSearchParams(query).toString()
  const res = await fetch(`/api/jotform-webhook?${qs}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
  return res
}
