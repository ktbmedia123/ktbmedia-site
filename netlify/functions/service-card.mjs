import {createHash} from 'node:crypto';
import {getStore} from '@netlify/blobs';
import {digest, size} from '../card-version.mjs';

const headers = {
  'Content-Type': 'text/html; charset=utf-8',
  'X-Robots-Tag': 'noindex, nofollow, noarchive, nosnippet, noimageindex',
  'Cache-Control': 'private, no-store',
  'Referrer-Policy': 'no-referrer',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
};
const respond = (status, body = null) => new Response(body, {status, headers});
const approved = data => data.byteLength === size && createHash('sha256').update(new Uint8Array(data)).digest('hex') === digest;

export default async function handle(request) {
  const store = getStore({name: 'service-cards', region: 'eu-central-1', consistency: 'strong'});
  // Only the exact document approved in Git can be provisioned. Writes are immutable.
  if (request.method === 'PUT') {
    if (Number(request.headers.get('content-length')) !== size) return respond(400);
    const data = await request.arrayBuffer();
    if (!approved(data)) return respond(400);
    const {modified} = await store.set(digest, data, {onlyIfNew: true});
    return respond(modified ? 201 : 204);
  }
  if (!['GET', 'HEAD'].includes(request.method)) return respond(405);
  const data = await store.get(digest, {type: 'arrayBuffer'});
  if (!data || !approved(data)) return respond(503, 'Karta chwilowo niedostępna.');
  return respond(200, request.method === 'GET' ? data : null);
}
