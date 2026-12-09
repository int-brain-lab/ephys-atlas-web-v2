import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';

function router() {
  const context = vm.createContext({});
  vm.runInContext(readFileSync(new URL('../../../tools/deployment/site-router.js', import.meta.url), 'utf8'), context);
  return context.handler;
}

test('CloudFront landing and viewer routes preserve queries and never rewrite missing data to HTML', () => {
  const handler = router();
  for (const uri of ['/', '/app', '/app/', '/catalog.json', '/datasets/d/releases/r/absent.bin', '/atlas/projections/p/manifest.json', '/site/builds/b/assets/main.js']) {
    const request = {uri, querystring: {dataset: {value: 'd'}}, method: 'GET', headers: {host: {value: 'electra.iblcore.org'}}};
    assert.equal(handler({request}), request);
    assert.equal(request.uri, ['/', '/app', '/app/'].includes(uri) ? '/site/index.html' : uri);
    assert.equal(request.querystring.dataset.value, 'd');
  }
});

test('the former host redirects permanently to the primary host with path and query', () => {
  const handler = router();
  const cases = [
    ['/', {}, 'https://electra.iblcore.org/'],
    ['/app/', {v: {value: '4'}, cursor: {value: '-5399%2C4000%2C-668'}}, 'https://electra.iblcore.org/app/?v=4&cursor=-5399%2C4000%2C-668'],
    ['/app', {r: {value: 'a', multiValue: [{value: 'a'}, {value: 'b'}]}, flag: {value: ''}}, 'https://electra.iblcore.org/app?r=a&r=b&flag'],
  ];
  for (const [uri, querystring, location] of cases) {
    const response = handler({request: {uri, querystring, method: 'GET', headers: {host: {value: 'EPHYS-ATLAS.iblcore.org'}}}});
    assert.equal(response.statusCode, 301);
    assert.equal(response.headers.location.value, location);
  }
});
