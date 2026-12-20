import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';

if (typeof window !== 'undefined' && typeof console !== 'undefined') {
  console.log(
    '%c The Growth Lab %c Curious how this works? Source: github.com/Om-54 · 28 original MIT SVGs included in the Animation Pack.',
    'background:#173F35;color:#D7ED91;font-weight:700;padding:3px 8px;border-radius:4px 0 0 4px;font-family:monospace;',
    'background:#FAF8F2;color:#20231F;padding:3px 8px;border:1px solid #DAD4C4;border-radius:0 4px 4px 0;font-family:monospace;',
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
