import { StrictMode, useState, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { initProgress } from './utils/progressStore'

function Root() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    initProgress().finally(() => setReady(true))
  }, [])

  if (!ready) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-purple-50">
        <div className="text-6xl animate-bounce">🐰</div>
      </div>
    )
  }

  return <App />
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Root />
  </StrictMode>,
)
