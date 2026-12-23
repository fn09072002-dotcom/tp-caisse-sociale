import { creerApp } from './app.js';

try {
  process.loadEnvFile(new URL('../.env', import.meta.url));
} catch {
  // Pas de fichier .env : les variables d'environnement du système sont utilisées.
}

const PORT = process.env.PORT || 3001;
const app = await creerApp();
app.listen(PORT, () => console.log(`API Caisse Sociale : http://localhost:${PORT}`));
