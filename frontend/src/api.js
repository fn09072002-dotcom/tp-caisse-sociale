const BASE = 'http://localhost:3001/api';

export async function appelApi(chemin, utilisateur, corps) {
  let res;
  try {
    res = await fetch(BASE + chemin, {
      method: corps ? 'POST' : 'GET',
      headers: { 'X-Utilisateur': utilisateur, 'Content-Type': 'application/json' },
      body: corps && JSON.stringify(corps),
    });
  } catch {
    throw new Error('Serveur injoignable : le backend est-il démarré ?');
  }
  const data = await res.json();
  if (!res.ok) throw new Error(`${res.status} — ${data.erreur}`);
  return data;
}

export const fcfa = (n) => `${n.toLocaleString('fr-FR')} FCFA`;
export const dateHeure = (iso) => new Date(iso).toLocaleString('fr-FR');
