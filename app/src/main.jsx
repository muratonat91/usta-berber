import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(<App />);

// Cerezsiz ziyaret sayaci (fabrika paneli)
if (import.meta.env.VITE_PROJECT_CODE) {
  fetch('/api/analytics/hit', {
    method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ project_code: import.meta.env.VITE_PROJECT_CODE }),
  }).catch(() => {});
}
