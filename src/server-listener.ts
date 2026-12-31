import { readFileSync } from 'node:fs';
import { type RequestListener, type Server, createServer as createHttpServer } from 'node:http';
import { createServer as createHttpsServer } from 'node:https';

/**
 * Speaks HTTPS when SSL_CERT and SSL_KEY name a certificate and its key. Without them it is HTTP, for a server behind
 * something that ends HTTPS, as in SAP Commerce Cloud.
 */
export function createListener(app: RequestListener, env: NodeJS.ProcessEnv = process.env): { server: Server; protocol: 'http' | 'https' } {
  const cert = env['SSL_CERT'];
  const key = env['SSL_KEY'];
  if (!cert && !key) {
    return { server: createHttpServer(app), protocol: 'http' };
  }
  if (!cert || !key) {
    // Falling back to HTTP would hide the mistake.
    throw new Error('Set both SSL_CERT and SSL_KEY, or none of them.');
  }
  return { server: createHttpsServer({ cert: readFileSync(cert), key: readFileSync(key) }, app), protocol: 'https' };
}
