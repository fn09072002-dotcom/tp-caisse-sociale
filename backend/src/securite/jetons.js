import { randomUUID } from 'node:crypto';
import jwt from 'jsonwebtoken';

export function creerJetons(secret) {
  if (!secret || secret.length < 32) {
    throw new Error('JWT_SECRET manquant ou trop court (32 caractères minimum). Lancez : npm run init-env');
  }
  const revoques = new Set(); // jetons déconnectés (en mémoire, comme le reste du store)

  return {
    signer: (id) => jwt.sign({}, secret, { algorithm: 'HS256', expiresIn: '2h', subject: id, jwtid: randomUUID() }),
    lire(jeton) {
      const charge = jwt.verify(jeton, secret, { algorithms: ['HS256'] });
      if (revoques.has(charge.jti)) throw new Error('Jeton révoqué');
      return charge;
    },
    revoquer: (jti) => revoques.add(jti),
  };
}
