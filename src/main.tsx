import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';
import { dismissLoaderWhenReady } from './pageLoader';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root mount element #root is missing from index.html');
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>
);

void dismissLoaderWhenReady(rootElement);
