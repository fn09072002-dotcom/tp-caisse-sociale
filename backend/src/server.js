import { creerApp } from './app.js';

const PORT = process.env.PORT || 3001;
creerApp().listen(PORT, () => console.log(`API Caisse Sociale : http://localhost:${PORT}`));
