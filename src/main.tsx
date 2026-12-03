import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/lora/vietnamese-700.css';
import '@fontsource/lora/latin-700.css';
import '@fontsource/crimson-pro/vietnamese-400-italic.css';
import '@fontsource/crimson-pro/latin-400-italic.css';
import '@fontsource/luxurious-script/vietnamese-400.css';
import '@fontsource/luxurious-script/latin-400.css';
import './styles.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
