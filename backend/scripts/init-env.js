// Crée les fichiers .env (ignorés par Git) avec des valeurs aléatoires.
import { randomBytes } from 'node:crypto';
import { existsSync, writeFileSync } from 'node:fs';

const backend = new URL('../.env', import.meta.url);
const frontend = new URL('../../frontend/.env', import.meta.url);

if (existsSync(backend)) {
  console.log('backend/.env existe déjà : rien n’est modifié.');
} else {
  const motDePasse = `Demo-${randomBytes(6).toString('hex')}`;
  writeFileSync(backend, `JWT_SECRET=${randomBytes(32).toString('hex')}\nDEMO_PASSWORD=${motDePasse}\n`);
  writeFileSync(frontend, `VITE_DEMO_PASSWORD=${motDePasse}\n`);
  console.log(`Fichiers .env créés. Mot de passe des comptes de démo : ${motDePasse}`);
}
