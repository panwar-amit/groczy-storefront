// node --test tools/
import assert from 'node:assert/strict';
import { X509Certificate } from 'node:crypto';
import { mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { get } from 'node:https';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';
import { createListener } from '../src/server-listener.ts';
import { makeCertificate, settings } from './serve-ssr.mjs';

const folder = mkdtempSync(join(tmpdir(), 'groczy-'));
after(() => rmSync(folder, { recursive: true }));

test('makes a certificate for localhost once', () => {
  const { cert, key } = makeCertificate(folder);
  const first = readFileSync(cert, 'utf-8');
  assert.equal(new X509Certificate(first).checkHost('localhost'), 'localhost');
  assert.equal(new X509Certificate(first).ca, false);
  assert.equal(statSync(key).mode & 0o077, 0, 'only the owner may read the key');
  makeCertificate(folder);
  assert.equal(readFileSync(cert, 'utf-8'), first);
});

test('trusts the shop only with its certificate, and never switches the check off', () => {
  assert.equal(settings(folder, {}).NODE_EXTRA_CA_CERTS, undefined);
  writeFileSync(join(folder, 'shop-ca.crt'), '');
  assert.equal(settings(folder, {}).NODE_EXTRA_CA_CERTS, join(folder, 'shop-ca.crt'));
  assert.equal('NODE_TLS_REJECT_UNAUTHORIZED' in settings(folder, {}), false);
});

test('runs on port 4200, and keeps what is set', () => {
  assert.equal(settings(folder, {}).PORT, '4200');
  const own = settings(folder, { PORT: '4400', SSL_CERT: 'a', SSL_KEY: 'b', NODE_EXTRA_CA_CERTS: 'c' });
  assert.deepEqual(own, { PORT: '4400', SSL_CERT: 'a', SSL_KEY: 'b', NODE_EXTRA_CA_CERTS: 'c' });
});

test('speaks HTTPS with a certificate, HTTP without', async () => {
  assert.equal(createListener(() => {}, {}).protocol, 'http');
  const { cert, key } = makeCertificate(folder);
  const { server, protocol } = createListener((_, response) => response.end('hello'), { SSL_CERT: cert, SSL_KEY: key });
  assert.equal(protocol, 'https');
  await new Promise((done) => server.listen(0, '127.0.0.1', done));
  const status = await new Promise((done, fail) =>
    get({ host: '127.0.0.1', port: server.address().port, ca: readFileSync(cert) }, (response) => done(response.resume().statusCode)).on('error', fail),
  );
  server.close();
  assert.equal(status, 200);
});

test('refuses half a certificate', () => {
  assert.throws(() => createListener(() => {}, { SSL_CERT: 'a' }), /both/);
  assert.throws(() => createListener(() => {}, { SSL_KEY: 'a' }), /both/);
});
