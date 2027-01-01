// Ce que l'onglet Chat demande toutes les quelques secondes tant qu'il est à l'écran : rien (204) si rien n'a changé,
// sinon les derniers messages. Le lire, c'est aussi les marquer comme lus.
import { utilisateurCourant } from '@/lib/auth';
import { accesCommunaute } from '@/lib/communaute';
import { lireChat, marquerChatLu, versionChat, PAGE_CHAT } from '@/lib/chat';

export const dynamic = 'force-dynamic';
const SANS_CACHE = { 'Cache-Control': 'private, no-store' };

export async function GET(req: Request) {
  const u = await utilisateurCourant();
  if (!u) return new Response(null, { status: 401, headers: SANS_CACHE });
  if (!(await accesCommunaute(u))) return new Response(null, { status: 403, headers: SANS_CACHE });
  const p = new URL(req.url).searchParams;
  await marquerChatLu(u.id);
  if (p.get('v') && p.get('v') === await versionChat()) return new Response(null, { status: 204, headers: SANS_CACHE });
  return Response.json(await lireChat(u, Number(p.get('n')) || PAGE_CHAT), { headers: SANS_CACHE });
}
