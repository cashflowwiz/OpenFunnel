// L'inscription automatique d'une application (RFC 7591). Rien n'est gardé : l'application est reconnue à ses adresses de
// retour (src/lib/connecteur.ts) ; une adresse inconnue est refusée.
import { NextResponse } from 'next/server';
import { APPS, corpsLimite, estRelais, lireMcpOuvert, reconnaitre } from '@/lib/connecteur';

export async function POST(req: Request) {
  if (!(await lireMcpOuvert())) return new NextResponse(null, { status: 404 });
  let b: { redirect_uris?: unknown; client_name?: unknown } | null = null;
  try { b = JSON.parse((await corpsLimite(req, 20_000)) || 'null'); } catch { /* illisible : refusé plus bas */ }
  const app = reconnaitre(b?.redirect_uris, b?.client_name);
  if (!app) return NextResponse.json({ error: 'invalid_redirect_uri', error_description: 'This app can\'t connect here.' }, { status: 400 });
  return NextResponse.json({
    client_id: app, client_name: APPS[app], redirect_uris: (b!.redirect_uris as string[]).filter((r) => !estRelais(r)), token_endpoint_auth_method: 'none',
    grant_types: ['authorization_code', 'refresh_token'], response_types: ['code'], scope: 'courses',
  }, { status: 201, headers: { 'Cache-Control': 'no-store' } });
}
