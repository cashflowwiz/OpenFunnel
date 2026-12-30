// L'échange d'un code, ou d'un jeton de renouvellement, contre une paire de jetons (src/lib/connecteur.ts).
import { NextResponse } from 'next/server';
import { corpsLimite, echangerCode, estApp, renouveler, ressource } from '@/lib/connecteur';

const non = (error: string, status = 400) => NextResponse.json({ error }, { status, headers: { 'Cache-Control': 'no-store' } });

export async function POST(req: Request) {
  const corps = await corpsLimite(req, 10_000);
  if (corps === null) return non('invalid_request', 413);
  const f = new URLSearchParams(corps);
  const s = (k: string) => f.get(k) ?? '';
  if (s('client_id') && !estApp(s('client_id'))) return non('invalid_client', 401);
  if (s('resource') && s('resource').replace(/\/$/, '') !== ressource()) return non('invalid_target');
  const type = s('grant_type');
  if (type !== 'authorization_code' && type !== 'refresh_token') return non('unsupported_grant_type');
  const jetons = type === 'authorization_code'
    ? await echangerCode(s('code'), s('code_verifier'), s('redirect_uri'), s('client_id'))
    : await renouveler(s('refresh_token'), s('client_id'));
  // Trop de renouvellements : l'application réessaie plus tard, sans se déconnecter.
  if (jetons === 'trop') return non('temporarily_unavailable', 429);
  return jetons ? NextResponse.json(jetons, { headers: { 'Cache-Control': 'no-store' } }) : non('invalid_grant');
}
