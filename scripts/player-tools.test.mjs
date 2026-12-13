import test from 'node:test';
import assert from 'node:assert/strict';
import { aniimo } from '../data/content.js';
import { matchesAniimoSearch, databaseFiltersFromSearch } from '../src/lib/database-search.js';
import { cleanCollectionState, collectionBreakdown, collectionProgress, parseCollectionBackup, updateCollectionState } from '../src/lib/collection-state.js';
const ids = aniimo.map(item => item.id);

test('advertised search finds local numbers, roles, forms, skills and combined words', () => {
  const somniwing = aniimo.find(item => item.id === 'somniwing');
  for (const query of ['030', 'REGEN', '  Somniwing   Prismana ', 'Hypnotic Spores', 'Wind REGEN']) assert.ok(matchesAniimoSearch(somniwing, query), query);
  assert.equal(matchesAniimoSearch(somniwing, 'Somniwing Fire'), false);
  assert.ok(aniimo.every(item => matchesAniimoSearch(item, '  ')));
});

test('database URL state restores all filters and defaults independently', () => {
  assert.deepEqual(databaseFiltersFromSearch('?q=Wind+REGEN&element=Grass&region=Blitzwood&role=REGEN&stage=Unverified&status=Confirmed&sort=Name'), {
    q:'Wind REGEN', element:'Grass', region:'Blitzwood', role:'REGEN', stage:'Unverified', status:'Confirmed', sort:'Name'
  });
  assert.deepEqual(databaseFiltersFromSearch(''), {q:'',element:'All',region:'All',role:'All',stage:'All',status:'All',sort:'Number'});
});

test('legacy untracked values and unknown entries do not inflate collection totals', () => {
  const state = cleanCollectionState({somniwing:'wanted', infergon:'none', ghost:'captured', eko:{bad:true}}, ids);
  assert.deepEqual(state, {somniwing:'wanted'});
  assert.deepEqual(updateCollectionState(state, 'somniwing', 'none'), {});
  for (const input of [null, [], 'text', 17]) assert.deepEqual(cleanCollectionState(input, ids), {});
});

test('backups reject malformed or unrelated data while accepting legacy none values', () => {
  assert.deepEqual(parseCollectionBackup('{"somniwing":"captured","eko":"none"}', ids), {somniwing:'captured'});
  for (const text of ['null', '[]', '{', '{"ghost":"wanted"}', '{"somniwing":"invalid"}', ' '.repeat(131073)]) assert.throws(() => parseCollectionBackup(text, ids));
});

test('collection completion uses only source-matched identities and captured status', () => {
  const items = [{id:'reviewed', review:{matched:true}}, {id:'legacy', review:{matched:false}}, {id:'unreviewed'}];
  assert.deepEqual(collectionProgress({reviewed:'captured', legacy:'captured', unreviewed:'wanted'}, items), {
    reviewed:1, completed:1, wanted:1, unresolvedTracked:2, percent:100,
  });
  assert.deepEqual(collectionProgress({}, []), {reviewed:0, completed:0, wanted:0, unresolvedTracked:0, percent:0});
});

test('collection breakdown groups source-matched entries only and tracks completion', () => {
  const items = [
    {id:'a', review:{matched:true}, elements:['Fire'], region:'Blitzwood'},
    {id:'b', review:{matched:true}, elements:['Fire'], region:'Nimbus Fields'},
    {id:'c', review:{matched:true}, elements:['Water'], region:'Blitzwood'},
    {id:'legacy', review:{matched:false}, elements:['Fire'], region:'Blitzwood'},
    {id:'unreviewed', elements:['Fire'], region:'Blitzwood'},
  ];
  const state = {a:'captured', b:'wanted', c:'verified', legacy:'captured'};
  assert.deepEqual(collectionBreakdown(state, items, 'element'), [
    {key:'Fire', total:2, completed:1, wanted:1, percent:50},
    {key:'Water', total:1, completed:1, wanted:0, percent:100},
  ]);
  assert.deepEqual(collectionBreakdown(state, items, 'region'), [
    {key:'Blitzwood', total:2, completed:2, wanted:0, percent:100},
    {key:'Nimbus Fields', total:1, completed:0, wanted:1, percent:0},
  ]);
  assert.deepEqual(collectionBreakdown({}, [], 'element'), []);
});
