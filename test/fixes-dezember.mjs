/* Rückmeldungen vom 4. Dezember: Figuren ohne Altern, Nachlesen nach Umbenennen. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { baueSandkasten, mikrotasksLeeren } from './sandkasten.mjs';

async function frisch() { const k = baueSandkasten(); await k.ladeAlles(); await mikrotasksLeeren(); return k; }
function figur(k, id, name, felder, mehr) {
  const d = { id, typ: 'albumfigur', angelegt: 1, geaendert: 1, name, felder: felder || {}, eigene: [], zettel: [], farbe: '', ...(mehr || {}) };
  k.D.docs.set(id, d);
  return d;
}

test('Eine Figur, die nicht altert, wird nicht an ihrem Geburtsdatum gemessen', async () => {
  const k = await frisch();
  const felder = { geboren: '1990-04-12', alter: '23' };
  assert.ok(k.albumWidersprueche(figur(k, 'a', 'A', felder)).some((x) => x.includes('23')), 'ohne Schalter wird gemahnt');
  assert.equal(k.albumWidersprueche(figur(k, 'b', 'B', felder, { altertNicht: true })).length, 0, 'mit Schalter nicht');
  assert.equal(k.albumAlterText({ felder, altertNicht: true }), '', 'und es wird nichts ausgerechnet');
  assert.ok(k.albumAlterText({ felder }, '2026-12-04'), 'sonst schon');
});

test('Der Schalter überlebt das Säubern und das Abschreiben', async () => {
  const k = await frisch();
  assert.equal(k.saubereAlbumFigur({ name: 'X', felder: {}, altertNicht: true }).altertNicht, true);
  assert.equal(k.saubereAlbumFigur({ name: 'X', felder: {} }).altertNicht, undefined);
  assert.equal(k.albumAbschrift({ id: 'q', name: 'X', felder: {}, altertNicht: true }).altertNicht, true);
});

test('Wer ein Kapitel oder ein Heft umbenennt, bekommt eine neue Kenntnis-Signatur', async () => {
  const k = await frisch();
  const docs = new Map();
  docs.set('h1', { id: 'h1', typ: 'heft', titel: 'Perfektion' });
  docs.set('s1', { id: 's1', typ: 'seite', parent: 'h1', titel: 'Eins', text: 'Val ging nach Hause und schwieg lange.', angelegt: 1, geaendert: 2 });
  const vorher = k.kenntnisSignatur(docs);
  docs.get('s1').titel = 'Zwei';
  const szene = k.kenntnisSignatur(docs);
  assert.notEqual(vorher, szene, 'Überschrift der Seite');
  docs.get('h1').titel = 'Perfektion II';
  assert.notEqual(szene, k.kenntnisSignatur(docs), 'Titel des Hefts');
});

test('Nachlesen bemerkt neue oder umbenannte Überschriften', async () => {
  const k = await frisch();
  const alt = { wann: 1, woerter: 100, texte: 1, werke: [{ name: 'W', woerter: 100 }], figuren: [], orte: [], begriffe: [], kapitel: ['W › Eins'] };
  const neu = { wann: 2, woerter: 100, texte: 1, werke: [{ name: 'W', woerter: 100 }], figuren: [], orte: [], begriffe: [], kapitel: ['W › Zwei'] };
  const v = k.lesungVergleich(alt, neu);
  assert.deepEqual(JSON.parse(JSON.stringify(v.neueKapitel)), ['W › Zwei']);
  assert.deepEqual(JSON.parse(JSON.stringify(v.weggefalleneKapitel)), ['W › Eins']);
  assert.equal(v.etwasNeu, true, 'auch ohne ein einziges neues Wort');
  const alt0 = { ...alt }; delete alt0.kapitel;
  assert.equal(k.lesungVergleich(alt0, neu).etwasNeu, false, 'ein älterer Stand ohne Überschriften vergleicht nichts');
});
