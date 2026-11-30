import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import { App } from './app/App.tsx';
import { installCopyProtection } from './app/copyProtection.ts';
import { unlockAudioOnFirstGesture } from './services/sound/audioEngine.ts';
import './styles/global.css';

installCopyProtection();
unlockAudioOnFirstGesture();

// The service worker updates itself in the background. Progress lives in localStorage
// and is never touched by an update (see docs/ARCHITECTURE.md, "Speicherstand und Updates").
registerSW({ immediate: true });

const root = document.getElementById('root');
if (!root) {
  throw new Error('Root element #root not found.');
}

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
