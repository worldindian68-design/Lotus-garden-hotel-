import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Detect Google Maps quota / auth failures early so the app can display a non-blocking banner.
declare global {
  interface Window {
    gm_authFailure?: () => void;
  }
}

const dispatchQuotaExceeded = () => {
  window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
};

window.gm_authFailure = () => {
  dispatchQuotaExceeded();
};

const originalConsoleError = console.error.bind(console);
console.error = (...args: unknown[]) => {
  const combined = args
    .map((arg) => {
      if (arg instanceof Error) return arg.message;
      if (typeof arg === 'string') return arg;
      return '';
    })
    .join(' ');
  if (
    combined.includes('OverQuotaMapError') ||
    combined.includes('QuotaExceededError') ||
    combined.includes('RESOURCE_EXHAUSTED')
  ) {
    dispatchQuotaExceeded();
  }
  originalConsoleError(...args);
};

createRoot(document.getElementById('root')!).render(<App />);
