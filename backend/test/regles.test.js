import { test, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { creerApp } from '../src/app.js';

// Secrets générés à chaque exécution : rien en dur.
const secret = randomBytes(32).toString('hex');
const motDePasse = randomBytes(12).toString('hex');
let serveur, base, tres, pres, awa;

beforeEach(async () => {
  serveur = (await creerApp({ secret, motDePasseDemo: motDePasse })).listen(0);
  await new Promise((ok) => serveur.once('listening', ok));
  base = `http://localhost:${serveur.address().port}/api`;
  [tres, pres, awa] = await Promise.all(['mariama', 'aminata', 'awa'].map(async (n) => (await login(n)).data.token));
});
afterEach(() => serveur.close());

const appel = async (methode, chemin, jeton, corps) => {
  const res = await fetch(base + chemin, {
    method: methode,
    headers: { 'Content-Type': 'application/json', ...(jeton && { Authorization: `Bearer ${jeton}` }) },
    body: corps && JSON.stringify(corps),
  });
  const texte = await res.text();
  return { statut: res.status, data: texte ? JSON.parse(texte) : null };
};
const login = (nom, mdp = motDePasse) =>
  appel('POST', '/auth/login', null, { identifiant: `${nom}@femmes-espoir.sn`, motDePasse: mdp });
const cotiser = (plus = {}, jeton = tres) => appel('POST', '/cotisations', jeton, {
  membre: 'Awa Diallo', montant: 10000, referenceRecu: 'CT-001', statutPresence: 'PRESENT', ...plus,
});
const nouvelle = { nom: 'Khady Ba', identifiant: '77 123 45 67', role: 'MEMBRE', motDePasse: 'x'.repeat(10) };

test('RM-01 : montants et champs invalides → 400', async () => {
  for (const montant of [0, -1, 1.5, 5_000_001, '5000']) assert.equal((await cotiser({ montant })).statut, 400);
  assert.equal((await cotiser({ membre: '' })).statut, 400);
  assert.equal((await cotiser({ referenceRecu: ' ' })).statut, 400);
  assert.equal((await cotiser({ montant: 5_000_000 })).statut, 201);
});

test('RM-02 : seule la trésorière saisit', async () => {
  assert.equal((await cotiser({}, pres)).statut, 403);
  assert.equal((await cotiser({}, awa)).statut, 403);
});

test('RM-03 : doublon → 409 sans double crédit', async () => {
  await cotiser();
  const avant = (await appel('GET', '/resume', tres)).data;
  assert.equal((await cotiser({ referenceRecu: ' ct-001 ' })).statut, 409);
  assert.deepEqual((await appel('GET', '/resume', tres)).data, avant);
});

test('RM-04 : isolation d’une membre', async () => {
  const liste = (await appel('GET', '/epargnes', awa)).data;
  assert.ok(liste.length && liste.every((c) => c.membre === 'Awa Diallo'));
  assert.equal((await appel('GET', '/audit', awa)).statut, 403);
  assert.equal((await appel('GET', '/resume', awa)).data.cumulForfaits, undefined);
});

test('RM-05 : audit complet, les rejets ne sont pas tracés', async () => {
  const avant = (await appel('GET', '/audit', pres)).data.length;
  await cotiser({ statutPresence: 'ABSENT' });
  await cotiser();
  const journal = (await appel('GET', '/audit', pres)).data;
  assert.equal(journal.length, avant + 1);
  const { auteur, statutPresence, forfaitPresence, totalEncaisse } = journal.at(-1);
  assert.deepEqual({ auteur, statutPresence, forfaitPresence, totalEncaisse },
    { auteur: 'Mariama Sow', statutPresence: 'ABSENT', forfaitPresence: 300, totalEncaisse: 10300 });
});

test('RM-06 : forfait calculé par le serveur et comptabilisé à part', async () => {
  const avant = (await appel('GET', '/resume', tres)).data;
  const r = await cotiser({ statutPresence: 'ABSENT', forfaitPresence: 0, totalEncaisse: 1 });
  assert.equal(r.data.forfaitPresence, 300);
  assert.equal(r.data.totalEncaisse, 10300);
  const apres = (await appel('GET', '/resume', tres)).data;
  assert.equal(apres.soldeGlobal - avant.soldeGlobal, 10000);
  assert.equal(apres.cumulForfaits - avant.cumulForfaits, 300);
  assert.equal((await cotiser({ referenceRecu: 'CT-002' })).data.totalEncaisse, 10100);
  for (const statutPresence of [undefined, 'RETARD', 'toString']) {
    assert.equal((await cotiser({ referenceRecu: 'CT-003', statutPresence })).statut, 400);
  }
});

test('RM-07 : création, doublons et rôles', async () => {
  assert.equal((await appel('POST', '/membres', pres, nouvelle)).statut, 201);
  assert.equal((await appel('POST', '/membres', tres, { ...nouvelle, nom: ' KHADY  ba ', identifiant: 'k@x.sn' })).statut, 409);
  assert.equal((await appel('POST', '/membres', tres, { ...nouvelle, nom: 'Autre' })).statut, 409);
  assert.equal((await appel('POST', '/membres', tres, { ...nouvelle, nom: 'Autre', identifiant: 'abc' })).statut, 400);
  assert.equal((await appel('GET', '/membres', awa)).statut, 403);
  assert.equal((await appel('POST', '/membres', awa, nouvelle)).statut, 403);
});

test('RM-07 : deux créations simultanées ne donnent qu’une membre', async () => {
  const statuts = await Promise.all([1, 2].map(() => appel('POST', '/membres', tres, nouvelle)));
  assert.deepEqual(statuts.map((r) => r.statut).sort(), [201, 409]);
});

test('RM-07 : désactivation, pas de suppression', async () => {
  const id = (await appel('GET', '/membres', tres)).data.find((m) => m.nom === 'Awa Diallo').id;
  assert.equal((await appel('DELETE', `/membres/${id}`, pres)).statut, 405);
  assert.equal((await appel('DELETE', `/membres/${id}`, awa)).statut, 403);
  assert.equal((await appel('PATCH', `/membres/${id}/statut`, pres, { active: false })).statut, 200);
  assert.equal((await cotiser()).statut, 400);
  assert.equal((await appel('GET', '/epargnes', awa)).statut, 401); // jeton existant coupé
  assert.equal((await login('awa')).statut, 401);
  assert.equal((await appel('PATCH', '/membres/1/statut', tres, { active: false })).statut, 400);
});

test('RM-08 : 401, déconnexion et aucun hachage exposé', async () => {
  assert.equal((await appel('GET', '/epargnes')).statut, 401);
  assert.equal((await appel('GET', '/epargnes', `${tres}x`)).statut, 401);
  assert.equal((await login('awa', 'faux-mot-de-passe')).statut, 401);
  const reponses = [await login('awa'), await appel('GET', '/membres', tres), await appel('GET', '/auth/me', awa)];
  assert.doesNotMatch(JSON.stringify(reponses), /password|hash|motDePasse/i);
  assert.equal((await appel('POST', '/auth/logout', awa)).statut, 204);
  assert.equal((await appel('GET', '/auth/me', awa)).statut, 401);
});
