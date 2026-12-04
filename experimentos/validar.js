const assert = require('node:assert/strict');
function coordenadaValida(lat, lon) {
  return Number.isFinite(lat) && Number.isFinite(lon) && Math.abs(lat) <= 90 && Math.abs(lon) <= 180 && !(lat === 0 && lon === 0);
}
assert.equal(coordenadaValida(-17.88, -51.71), true);
assert.equal(coordenadaValida(0, 0), false);
assert.equal(coordenadaValida(null, -51), false);
assert.equal(coordenadaValida(91, 0), false);
assert.equal(coordenadaValida(0, 181), false);
assert.equal(coordenadaValida('17', 51), false);
assert.equal(coordenadaValida(0, 30), true);
console.log('7 testes aprovados');
