import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import App from './App.jsx';

const root = document.getElementById('root');
const path = window.location.pathname.replace(/\/+$/, '') || '/';

if (import.meta.env.DEV && path === '/dev') {
  // Local content editor. It is not part of the published site.
  const { default: Editor } = await import('./dev/Editor.jsx');
  createRoot(root).render(<Editor />);
} else {
  const app = (
    <StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </StrictMode>
  );
  if (root.dataset.path === path) hydrateRoot(root, app);
  else createRoot(root).render(app);
}
