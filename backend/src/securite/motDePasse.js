import { randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';

const deriver = promisify(scrypt);

export async function hacher(motDePasse) {
  const sel = randomBytes(16);
  const cle = await deriver(motDePasse, sel, 64);
  return `${sel.toString('hex')}:${cle.toString('hex')}`;
}

export async function verifier(motDePasse, empreinte) {
  const [sel, cle] = empreinte.split(':').map((h) => Buffer.from(h, 'hex'));
  return timingSafeEqual(await deriver(motDePasse, sel, cle.length), cle);
}
