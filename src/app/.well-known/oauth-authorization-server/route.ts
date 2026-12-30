// Ce qu'une application lit pour savoir où demander l'autorisation (RFC 8414). N'existe pas tant que le MCP est fermé.
import { NextResponse } from 'next/server';
import { lireMcpOuvert, racine } from '@/lib/connecteur';

export const dynamic = 'force-dynamic';

export async function GET() {
  if (!(await lireMcpOuvert())) return new NextResponse(null, { status: 404 });
  const s = racine();
  return NextResponse.json({
    issuer: s,
    authorization_endpoint: `${s}/brancher`,
    token_endpoint: `${s}/api/mcp/jeton`,
    registration_endpoint: `${s}/api/mcp/client`,
    response_types_supported: ['code'],
    grant_types_supported: ['authorization_code', 'refresh_token'],
    code_challenge_methods_supported: ['S256'],
    token_endpoint_auth_methods_supported: ['none'],
    scopes_supported: ['courses', 'offline_access'],
    authorization_response_iss_parameter_supported: true,
  });
}
