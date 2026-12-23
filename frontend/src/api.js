const BASE = 'http://localhost:3001/api';
const CLE = 'caisse.jeton';

export const jeton = {
  lire: () => sessionStorage.getItem(CLE),
  garder: (valeur) => sessionStorage.setItem(CLE, valeur),
  oublier: () => sessionStorage.removeItem(CLE),
};

let surExpiration = () => {};
export const quandSessionExpire = (action) => { surExpiration = action; };

export async function appelApi(chemin, corps, methode = corps ? 'POST' : 'GET') {
  const courant = jeton.lire();
  let res;
  try {
    res = await fetch(BASE + chemin, {
      method: methode,
      headers: { 'Content-Type': 'application/json', ...(courant && { Authorization: `Bearer ${courant}` }) },
      body: corps && JSON.stringify(corps),
    });
  } catch {
    throw new Error('Serveur injoignable : le backend est-il démarré ?');
  }
  const data = res.status === 204 ? null : await res.json();
  if (!res.ok) {
    if (res.status === 401 && courant) surExpiration();
    throw new Error(`${res.status} — ${data.erreur}`);
  }
  return data;
}
