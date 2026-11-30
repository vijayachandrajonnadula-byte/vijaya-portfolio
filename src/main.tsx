import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/tokens.css';
import './styles/global.css';
import './styles/modern.css';
import './styles/site.css';
import './styles/case.css';
import App from './App';
import './styles/ux.css';
import './styles/colour.css'; // last: overrides the colour tokens above

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
