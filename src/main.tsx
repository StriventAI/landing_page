import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'

// Prevent browser from restoring scroll position on refresh
if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual';
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
