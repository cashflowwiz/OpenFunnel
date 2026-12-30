// Ce qu'une application lit pour savoir qui garde l'entrée des cours (RFC 9728). N'existe pas tant que le MCP est fermé.
import { NextResponse } from 'next/server';
import { lireMcpOuvert, racine, ressource } from '@/lib/connecteur';
import { marque } from '@/lib/marque';

export const dynamic = 'force-dynamic';

export async function GET() {
  if (!(await lireMcpOuvert())) return new NextResponse(null, { status: 404 });
  return NextResponse.json({ resource: ressource(), authorization_servers: [racine()], scopes_supported: ['courses'], bearer_methods_supported: ['header'], resource_name: (await marque()).nom });
}
