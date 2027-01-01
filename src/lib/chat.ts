// Le chat en direct de la Communauté. Les publications gardent ce qui doit se retrouver ; le chat porte la conversation
// du moment. Mêmes règles que les commentaires : membres avec un accès, prénom obligatoire, aucun lien d'un membre.
// Aucune adresse e-mail ne part vers le navigateur.
import 'server-only';
import { q, one } from './db';
import type { Utilisateur } from './auth';
import { estAdmin } from './config';
import { niveauxDe } from './points';

export interface MessageChat {
  id: string; auteur: string; nom: string | null; photo: string | null; formateur: boolean; niveau: number;
  corps: string; quand: string; effacable: boolean;
  /** Le message auquel celui-ci répond ; corps nul s'il a été supprimé. */
  reponse: { id: string; nom: string | null; corps: string | null } | null;
  reactions: { emoji: string; n: number; moi: boolean }[];
}
export interface EtatDuChat { version: string; messages: MessageChat[]; reste: boolean }

export const PAGE_CHAT = 100;
const MAX_CHAT = 1000;

// Change dès qu'un message est écrit, supprimé, ou reçoit un emoji : un écran à jour ne reçoit rien de plus.
export async function versionChat(): Promise<string> {
  const r = await one<{ v: string }>(
    `select (select count(*) from chat_messages)::text || '.' || coalesce(extract(epoch from (select max(maj_at) from chat_messages))::text, '0') as v`);
  return r?.v ?? '0.0';
}

export async function lireChat(u: Utilisateur, n = PAGE_CHAT): Promise<EtatDuChat> {
  const limite = Math.min(MAX_CHAT, Math.max(1, Math.floor(n) || PAGE_CHAT));
  // La version se lit avant les messages : un message arrivé entre les deux sera relu, jamais oublié.
  const version = await versionChat();
  const lignes = await q<{ id: string; user_id: string; corps: string; created_at: Date; name: string | null; email: string; photo_maj: Date | null;
    reponse_a: string | null; cite_nom: string | null; cite_corps: string | null }>(
    `select m.id, m.user_id, m.corps, m.created_at, u.name, u.email, u.photo_maj,
            m.reponse_a, cu.name as cite_nom, left(c.corps, 200) as cite_corps
     from chat_messages m join users u on u.id = m.user_id
     left join chat_messages c on c.id = m.reponse_a and c.deleted_at is null
     left join users cu on cu.id = c.user_id
     where m.deleted_at is null
     order by m.created_at desc, m.id desc limit ${limite + 1}`);
  const vus = lignes.slice(0, limite).reverse();
  const poses = await q<{ message_id: string; emoji: string; n: number; moi: boolean }>(
    `select message_id, emoji, count(*)::int as n, bool_or(user_id = $2) as moi from chat_reactions
     where message_id = any($1::uuid[]) group by message_id, emoji order by min(created_at), emoji`, [vus.map((m) => m.id), u.id]);
  const niveaux = await niveauxDe(vus.map((m) => m.user_id));
  const parMessage = new Map<string, MessageChat['reactions']>();
  for (const r of poses) parMessage.set(r.message_id, [...(parMessage.get(r.message_id) ?? []), { emoji: r.emoji, n: Number(r.n), moi: r.moi }]);
  return {
    version, reste: lignes.length > limite && limite < MAX_CHAT,
    messages: vus.map((m) => ({
      id: m.id, auteur: m.user_id, nom: m.name, photo: m.photo_maj ? new Date(m.photo_maj).toISOString() : null, formateur: estAdmin(m.email), niveau: niveaux.get(m.user_id) ?? 1,
      corps: m.corps, quand: new Date(m.created_at).toISOString(), effacable: u.admin || m.user_id === u.id,
      reponse: m.reponse_a ? { id: m.reponse_a, nom: m.cite_nom, corps: m.cite_corps } : null,
      reactions: parMessage.get(m.id) ?? [],
    })),
  };
}

// Les messages des autres, arrivés depuis sa dernière lecture (ou depuis son inscription).
export async function nonLusChat(u: Utilisateur): Promise<number> {
  const r = await one<{ n: number }>(
    `select count(*)::int as n from chat_messages m join users moi on moi.id = $1
     where m.deleted_at is null and m.user_id <> $1 and m.created_at > coalesce(moi.chat_lu_at, moi.created_at)`, [u.id]);
  return Number(r?.n ?? 0);
}

// N'écrit que s'il y a du nouveau depuis la dernière lecture.
export async function marquerChatLu(userId: string): Promise<void> {
  await q(`update users set chat_lu_at = now() where id = $1
           and (chat_lu_at is null or chat_lu_at <= (select max(created_at) from chat_messages))`, [userId]);
}
