import { test, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { creerApp } from '../src/app.js';

let serveur, base;

beforeEach(async () => {
  serveur = creerApp().listen(0);
  await new Promise((ok) => serveur.once('listening', ok));
  base = `http://localhost:${serveur.address().port}/api`;
});
afterEach(() => serveur.close());

const appel = async (chemin, utilisatrice, corps) => {
  const res = await fetch(base + chemin, {
    method: corps ? 'POST' : 'GET',
    headers: { 'X-Utilisateur': utilisatrice, 'Content-Type': 'application/json' },
    body: corps && JSON.stringify(corps),
  });
  return { statut: res.status, data: await res.json() };
};
const cotisation = { membre: 'Awa Diallo', montant: 5000, referenceRecu: 'REC-2026-100' };

test('RM-01 : montants et champs invalides → 400', async () => {
  for (const montant of [0, -1, 1.5, 5_000_001, '5000', undefined]) {
    const r = await appel('/cotisations', 'mariama', { ...cotisation, montant });
    assert.equal(r.statut, 400, `montant ${montant}`);
  }
  assert.equal((await appel('/cotisations', 'mariama', { ...cotisation, membre: '' })).statut, 400);
  assert.equal((await appel('/cotisations', 'mariama', { ...cotisation, referenceRecu: '  ' })).statut, 400);
});

test('RM-01 : 5 000 000 est accepté', async () => {
  const r = await appel('/cotisations', 'mariama', { ...cotisation, montant: 5_000_000 });
  assert.equal(r.statut, 201);
});

test('RM-02 : seule la trésorière saisit', async () => {
  for (const u of ['aminata', 'awa', 'inconnue']) {
    assert.equal((await appel('/cotisations', u, cotisation)).statut, 403);
  }
});

test('RM-03 : un doublon → 409 sans double crédit', async () => {
  assert.equal((await appel('/cotisations', 'mariama', cotisation)).statut, 201);
  const avant = (await appel('/resume', 'mariama')).data.soldeGlobal;
  const doublon = { ...cotisation, referenceRecu: ' rec-2026-100 ' };
  assert.equal((await appel('/cotisations', 'mariama', doublon)).statut, 409);
  assert.equal((await appel('/resume', 'mariama')).data.soldeGlobal, avant);
});

test('RM-04 : une membre est isolée', async () => {
  const liste = await appel('/cotisations', 'awa');
  assert.ok(liste.data.length > 0);
  assert.ok(liste.data.every((c) => c.membre === 'Awa Diallo'));
  assert.equal((await appel('/audit', 'awa')).statut, 403);
  assert.equal((await appel('/membres', 'awa')).statut, 403);
});

test('RM-05 : chaque opération validée est tracée, les rejets non', async () => {
  const avant = (await appel('/audit', 'aminata')).data.length;
  await appel('/cotisations', 'mariama', cotisation);
  await appel('/cotisations', 'mariama', cotisation); // rejet 409
  const journal = (await appel('/audit', 'aminata')).data;
  assert.equal(journal.length, avant + 1);
  assert.equal(journal.at(-1).auteur, 'Mariama Sow');
  assert.equal(journal.at(-1).referenceRecu, 'REC-2026-100');
});

test('RM-04 : les soldes individuels sont réservés à la trésorière et à la présidente', async () => {
  for (const u of ['mariama', 'aminata']) {
    const r = await appel('/membres', u);
    assert.equal(r.statut, 200);
    assert.equal(r.data.find((m) => m.nom === 'Awa Diallo').solde, 15000);
  }
  assert.equal((await appel('/membres', 'awa')).statut, 403);
});

test('RM-05 : la date ne peut pas être imposée par le client', async () => {
  const r = await appel('/cotisations', 'mariama', { ...cotisation, date: '2000-01-01T00:00:00.000Z' });
  assert.ok(!r.data.date.startsWith('2000'));
});
