import { createRoot } from 'react-dom/client';
import { isSignInPopup } from './services/ai.js';
import { App } from './ui/App.jsx';
import './style.css';

if (!isSignInPopup) createRoot(document.getElementById('root')).render(<App />);
