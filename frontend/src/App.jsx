import React from 'react'
import axios from 'axios'
import './App.css'
import { QRCodeCanvas } from 'qrcode.react';
const App = () => {
  const [url, setUrl] = React.useState('')
  const [shortenedUrl, setShortenedUrl] = React.useState('')
  const handleShorten = async() => {
    // Logic to shorten the URL will go here
    try {
      const response = await axios.post('http://localhost:5000/shorten', { url })
      console.log(response.data)
      setShortenedUrl(response.data.shortenedUrl)
      setUrl('')
    } catch (error) {
      console.error('Error shortening URL:', error)
    }
  }
  return (
    <div className="container">
      <h1>URL Shortener</h1>
      <p>Welcome to the URL Shortener!</p>
      <input 
        type="text" 
        placeholder="Enter your URL here" 
        value={url} 
        onChange={(e) => setUrl(e.target.value)} 
      />
      <button onClick={handleShorten}>Convert URL</button>
      {shortenedUrl && (
        <div className="result">
          <p>Your shortened URL:</p>
          <a href={shortenedUrl} target="_blank" rel="noopener noreferrer">{shortenedUrl}</a>
          <h3>QR Code</h3>
          <QRCodeCanvas value={shortenedUrl} size={256} />
        </div>
      )}
    </div>
  )
}

export default App