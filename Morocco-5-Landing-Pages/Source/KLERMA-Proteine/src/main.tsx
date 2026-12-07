document.documentElement.dataset.marketTheme = 'protein';
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
import './ux-fixes.css';
import './checkout.css';
import './campaign.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

