import { createRoot } from 'react-dom/client';
import '@fontsource-variable/inter';
import '@fontsource-variable/fraunces';
import App from './App.jsx';
import './styles/base.css';
import './styles/layout.css';
import './styles/composants.css';
import './styles/signature.css';

createRoot(document.getElementById('root')).render(<App />);
