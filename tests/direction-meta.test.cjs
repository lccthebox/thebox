const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

test('오시는 길 페이지에 검색 설명글과 홈페이지 대표 주소가 하나씩 있다', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'direction', 'index.html'), 'utf8');
  assert.equal((html.match(/<meta name="description" content="[^"]{40,160}"\/>/g) || []).length, 1);
  assert.deepEqual([...html.matchAll(/<link rel="canonical" href="([^"]+)"/g)].map((m) => m[1]), ['https://theboxis.com/thebox/direction/']);
});
