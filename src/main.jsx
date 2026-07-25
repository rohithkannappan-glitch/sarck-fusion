import React from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'

// HashRouter is used deliberately: GitHub Pages serves static files with
// no server-side rewrites, so a normal BrowserRouter would 404 on refresh
// of any route other than "/". HashRouter (/#/about) works everywhere
// with zero server config.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </React.StrictMode>,
)
