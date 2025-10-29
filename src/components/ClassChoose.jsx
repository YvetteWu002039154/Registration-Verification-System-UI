import React from 'react'

const COURSES = [
  { id: 'yoga', name: 'Yoga', pr_amount: 150, normal_amount: 200 },
  { id: 'english', name: 'English Professional Speaking', pr_amount: 100, normal_amount: 130 },
  { id: 'tennis', name: 'Tennis', pr_amount: 123.5, normal_amount: 134.6 },
]

export default function ClassChoose({ selectedCourseId, onSelect }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <h3 style={{ margin: '6px 0' }}>Choose a course</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {COURSES.map((c) => {
          const selected = c.id === selectedCourseId
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => onSelect && onSelect(c)}
              aria-pressed={selected}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '10px 12px',
                borderRadius: 8,
                border: selected ? '2px solid #7c3aed' : '1px solid #22313a',
                background: selected ? 'linear-gradient(90deg,#eff6ff,#ede9fe)' : '#071222',
                color: selected ? '#071322' : '#e6eef8',
                cursor: 'pointer',
                textAlign: 'left'
              }}
            >
              <div>
                <div style={{ fontWeight: 600 }}>{c.name}</div>
                <div style={{ fontSize: 12, color: selected ? '#244' : '#9fb0c8' }}>
                  PR: {c.pr_amount} • Non-PR: {c.normal_amount}
                </div>
              </div>

              <div style={{ fontSize: 13, color: selected ? '#244' : '#9fb0c8' }}>
                {selected ? 'Selected' : 'Select'}
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
