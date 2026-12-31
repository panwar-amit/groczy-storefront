// Serves the built storefront, rendered on the server, on https://localhost:4200. For your own computer only.
// The certificates are in the folder .certificates, which Git ignores.
import { execFileSync, spawn } from 'node:child_process';
import { chmodSync, existsSync, mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(import.meta.url), '../..');

/** Makes a certificate for localhost that signs itself, unless there is one. */
export function makeCertificate(folder) {
  const cert = join(folder, 'localhost.crt');
  const key = join(folder, 'localhost.key');
  if (!existsSync(cert) || !existsSync(key)) {
    mkdirSync(folder, { recursive: true });
    // Apple accepts at most 825 days. CA:FALSE: who steals the key cannot sign for other addresses.
    const names = 'subjectAltName=DNS:localhost,IP:127.0.0.1,IP:::1';
    const extensions = [names, 'basicConstraints=critical,CA:FALSE', 'extendedKeyUsage=serverAuth'].flatMap((it) => ['-addext', it]);
    const subject = ['-subj', '/CN=localhost', '-days', '825'];
    execFileSync('openssl', ['req', '-x509', '-newkey', 'rsa:2048', '-nodes', '-keyout', key, '-out', cert, ...subject, ...extensions], { stdio: 'pipe' });
    chmodSync(key, 0o600);
  }
  return { cert, key };
}

/** The settings of the server. What is set already stays. */
export function settings(folder, env) {
  const own = env.SSL_CERT || env.SSL_KEY ? {} : certificateSettings(folder);
  const shop = join(folder, 'shop-ca.crt');
  // Node trusts the shop because of this file. The check of certificates stays on.
  const trust = existsSync(shop) ? { NODE_EXTRA_CA_CERTS: shop } : {};
  return { PORT: '4200', ...own, ...trust, ...env };
}

function certificateSettings(folder) {
  const { cert, key } = makeCertificate(folder);
  return { SSL_CERT: cert, SSL_KEY: key };
}

function run() {
  const server = join(root, 'dist/groczy-storefront/server/server.mjs');
  if (!existsSync(server)) {
    console.error('Build the storefront first: npm run build:ssr');
    process.exit(1);
  }
  const env = settings(join(root, '.certificates'), process.env);
  if (!env.NODE_EXTRA_CA_CERTS) {
    console.warn('No .certificates/shop-ca.crt: pages stay empty if SAP Commerce has a certificate that Node does not know. See README.md.');
  }
  // Node reads NODE_EXTRA_CA_CERTS only when it starts, so the server needs a process of its own.
  const child = spawn(process.execPath, [server], { stdio: 'inherit', env });
  for (const signal of ['SIGINT', 'SIGTERM']) {
    process.on(signal, () => child.kill(signal));
  }
  child.on('exit', (code) => process.exit(code ?? 0));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  run();
}
