import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { aniimo } from '../data/content/aniimo.js';
import { rosterExpansion } from '../data/content/roster-expansion.js';
import { resolveRoute, fullSitemapRoutes, prerenderRoutes, isCuratedSearchAniimo } from '../src/lib/routes.js';
import { contentModifiedForRoute as modified } from '../data/content/page-revisions.js';
import { collectionEntries } from '../data/content/collection-guides.js';
const evidence = name => JSON.parse(readFileSync(new URL(`../research/roster35-2026-11-30/${name}.json`, import.meta.url)));
const get = id => aniimo.find(x => x.id === id);
const section = (text, start, end) => text.split(start)[1]?.split(end)[0].trim();

test('35 additions cover every observed official name without merging regional IDs or legacy names', () => {
  const index = JSON.parse(readFileSync(new URL('../research/roster35-2026-11-30/index.json', import.meta.url)));
  const names = new Set(index.entries.map(x => x.text.split('\n').at(-1)));
  assert.equal(names.size,120);
  assert.equal(Object.keys(rosterExpansion).length,35);
  assert.equal(aniimo.length,125);
  assert.equal(aniimo.filter(x=>x.review.matched).length,120);
  assert.deepEqual(new Set(aniimo.filter(x=>x.review.matched).map(x=>x.name)),names);
  assert.equal(new Set(aniimo.map(x=>x.id)).size,125);
  for (const id of Object.keys(rosterExpansion)) {
    const item=get(id), page=evidence(id);
    assert.equal(item.source,page.url);
    assert.equal(item.name,page.name);
    assert.deepEqual([...item.elements,item.role],section(page.combat,item.name+'\n','Overview').split('\n'));
    assert.equal(item.description,section(page.combat,'Overview\n','Attributes：').replaceAll('\n',' '));
    assert.deepEqual(item.habitats,page.combat.includes('Habitats\n')?section(page.combat,'Habitats\n','Home Abilities').split('\n'):[]);
    assert.deepEqual(item.forms,[...new Set(page.forms.map(x=>x.name.replace(' Form','')))]);
    assert.ok(item.innateSkills.some(([name])=>['ATK','Attack'].includes(name)),id);
    assert.equal(item.review.checked,'2026-11-30');
    assert.equal(modified(resolveRoute(`/aniimo/${id}/`)),id === 'scrubbit' ? '2026-12-04' : ['irisalis','sparkelf','nimbi'].includes(id) ? '2026-12-03' : '2026-11-30');
    assert.ok(prerenderRoutes().includes(`/aniimo/${id}/`));
    assert.equal(fullSitemapRoutes().includes(`/aniimo/${id}/`), isCuratedSearchAniimo(item));
    assert.equal(resolveRoute(`/aniimo/${id}/`).detail.id,id);
    assert.ok(readFileSync('public/_redirects','utf8').includes(`/pt-br/aniimo/${id}/ /aniimo/${id}/ 301`));
    for (const [label,value] of Object.entries(item.attributes)) {
      if(label==='Total') assert.ok(page.combat.includes(`Attributes：${value}\n`));
      else assert.ok(page.combat.includes(`${label}：\n${value}\n`));
    }
    for (const [tab,field] of [['combat','skills'],['innate','innateSkills']]) {
      const raw=section(page[tab],'Innate Skills\n','Resonance Training');
      assert.equal(item[field].length,(raw.match(/Element:/g)||[]).length);
      for(const [name, text] of item[field]) {
        const block=('\n'+raw).split('\n'+name+'\n')[1];
        assert.ok(block,`${id}: ${name}`);
        const desc=block.split('\nElement:')[0].replaceAll('\n',' ').replaceAll('25%%','25%');
        assert.ok(text.endsWith(desc),`${id}: ${name} description lost`);
        const type=section(block,'Type:\n','Cost:');
        const cost=section(block,'Cost:\n','Power:');
        const power=block.split('Power:\n')[1].split('\n')[0];
        assert.ok(text.startsWith(`${type} · Cost ${cost} · Power ${power}. `));
      }
    }
  }
  for(const [newId,oldId] of [['nimbi','bolty'],['turbo','blazen'],['dreaple','fentuft'],['hexxin','hummin'],['squarrel','glynsera']]) assert.notEqual(get(newId).source,get(oldId).source);
});

test('new Light collection and Prismana scope retain source boundaries and skill conditions', () => {
  assert.deepEqual(collectionEntries(aniimo,'element','light').map(x=>x.id),['helion','lunara']);
  assert.ok(fullSitemapRoutes().includes('/elements/light/'));
  assert.equal(get('irisalis').sourceForm,'Prismana');
  assert.deepEqual(get('irisalis').forms,['Prismana']);
  assert.match(get('irisalis').source,/prismana-form/);
  assert.deepEqual(get('irisalis').habitats,[]);
  assert.match(get('nimbi').skills.find(([n])=>n==='Cloud Shield')[1],/Shrouded in Mist.*18%.*30s/);
  assert.match(get('sparkelf').skills.find(([n])=>n==='Treat Feed')[1],/below 50%\/25%.*12%\/16%/);
  assert.match(get('pouchwisp').innateSkills.find(([n])=>n==='Golden Patronage')[1],/3.2 Energy.*every second/);
  assert.match(get('jeglid').sourceCaveat,/names Jeburst/);
  for(const id of ['helion','lunara']) assert.match(get(id).sourceCaveat,/not verification of a permanent evolution/);
});
