import { test } from 'bun:test';
import assert from 'node:assert/strict';
import data from '../src/data/pokedb.json' with { type: 'json' };
import pipeline from '../src/data/model-pipeline.json' with { type: 'json' };

test('151 especies completas y en orden', () => {
  assert.equal(data.pokemon.length, 151);
  data.pokemon.forEach((p: {id:number;name:string;types:string[];description:string;zoneName:string;stats:unknown[];moves:unknown[];pos:number[]}, i: number) => {
    assert.equal(p.id, i + 1);
    assert.ok(p.name && p.types.length && p.description && p.zoneName);
    assert.equal(p.stats.length, 6);
    assert.ok(p.moves.length >= 1);
    assert.ok(p.pos[0] >= 0 && p.pos[0] <= 2560 && p.pos[1] >= 0 && p.pos[1] <= 1707);
  });
});
test('registro de modelos pipeline-20 para las 151', () => {
  assert.equal(Object.keys(pipeline).length, 151);
});
test('evoluciones coherentes', () => {
  for (const p of data.pokemon) assert.ok(p.evolution.includes(p.id));
});
