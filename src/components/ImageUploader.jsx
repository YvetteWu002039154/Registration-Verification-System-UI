import React, { useState } from 'react'

export default function ImageUploader({ onUpload }) {
  const [file, setFile] = useState(null)
  const [hostedUrl, setHostedUrl] = useState(null)
  const [status, setStatus] = useState('')

  const handleFileChange = async (uploadedFile) => {
    if (!uploadedFile) {
      setStatus('Select a file first')
      return
    }

  setFile(uploadedFile)
  setStatus('Uploading to server...')

    try {
      const fd = new FormData()
      fd.append('file', uploadedFile)
      // local upload server
      const res = await fetch('http://localhost:3000/api/upload', {
        method: 'POST',
        body: fd
      })
      if (!res.ok) throw new Error('Upload failed')
      const data = await res.json()
      const urlFromServer = data?.url
  setHostedUrl(urlFromServer)
  setStatus('Uploaded')
  if (onUpload) onUpload(urlFromServer)
    } catch (err) {
      console.error(err)
      setStatus('Upload failed')
    }
  }

  const handleRemove = () => {
    setFile(null)
    setHostedUrl(null)
    setStatus('')
    if (onUpload) onUpload(null)
  }

  return (
    <div style={{ border: '1px solid #ddd', padding: 16, borderRadius: 8 }}>
      <div>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => handleFileChange(e.target.files[0])}
        />
      </div>
     
      <div style={{ marginTop: 12 }}>
        {hostedUrl && (
          <div>
            <img src={hostedUrl} alt="hosted" style={{ maxWidth: 240, display: 'block' }} />
          </div>
        )}
      </div>
    </div>
  )
}