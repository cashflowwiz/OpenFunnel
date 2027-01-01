'use server';
// Écrire dans le chat, y répondre, y poser un emoji, ou y supprimer un message. Chaque action revérifie la session,
// l'accès et le prénom, comme les commentaires de la Communauté.
import { one, q } from '@/lib/db';
import { exigerUtilisateur } from '@/lib/auth';
import { accesCommunaute } from '@/lib/communaute';
import { contientLien, limiter } from '@/lib/securite';
import { EMOJIS } from '@/lib/emojis';

export interface EtatChat { erreur?: string; n?: number }
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function ecrireChat(etat: EtatChat, f: FormData): Promise<EtatChat> {
  const u = await exigerUtilisateur('/communaute?onglet=chat');
  const refus = (erreur: string): EtatChat => ({ erreur, n: etat.n });
  const corps = String(f.get('corps') ?? '').replace(/\r\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
  if (!corps) return refus('Your message is empty.');
  if (corps.length > 1000) return refus('Your message is over 1,000 characters.');
  if (!(await accesCommunaute(u))) return refus('The chat is for members only.');
  if (!u.prenom) return refus('Add your first name in My account > Profile to write in the chat.');
  if (!u.vraiAdmin && contientLien(corps)) return refus('Links are not allowed in the chat.');
  if (!u.vraiAdmin && !(await limiter(`chat:${u.id}`, 15, 60))) return refus('You’re writing a lot in a short time. Try again in a minute.');
  const cible = String(f.get('reponse_a') ?? '');
  const reponse = UUID.test(cible) ? await one<{ id: string }>(`select id from chat_messages where id = $1 and deleted_at is null`, [cible]) : null;
  if (cible && !reponse) return refus('The message you’re replying to no longer exists.');
  await q(`insert into chat_messages (user_id, corps, reponse_a) values ($1, $2, $3)`, [u.id, corps, reponse?.id ?? null]);
  return { n: (etat.n ?? 0) + 1 };
}

// Un emoji par membre et par message : un autre le remplace, le même le retire.
export async function reagirChat(cible: string, emoji: string): Promise<void> {
  const u = await exigerUtilisateur('/communaute?onglet=chat');
  if (!UUID.test(String(cible)) || !EMOJIS.includes(emoji)) return;
  if (!(await accesCommunaute(u)) || !u.prenom) return;
  if (!u.vraiAdmin && !(await limiter(`chat-emoji:${u.id}`, 60, 60))) return;
  if (!(await one(`select 1 from chat_messages where id = $1 and deleted_at is null`, [cible]))) return;
  const retire = await q(`delete from chat_reactions where message_id = $1 and user_id = $2 and emoji = $3 returning emoji`, [cible, u.id, emoji]);
  if (!retire.length) {
    await q(`insert into chat_reactions (message_id, user_id, emoji) values ($1, $2, $3)
             on conflict (message_id, user_id) do update set emoji = excluded.emoji, created_at = now()`, [cible, u.id, emoji]);
  }
  await q(`update chat_messages set maj_at = now() where id = $1`, [cible]);
}

// Le formateur supprime tout ; un membre, et le formateur en vue client, seulement ce qui est à lui.
export async function supprimerChat(f: FormData): Promise<void> {
  const u = await exigerUtilisateur('/communaute?onglet=chat');
  const cible = String(f.get('cible') ?? '');
  if (!UUID.test(cible)) return;
  await q(`update chat_messages set deleted_at = now(), maj_at = now() where id = $1 and deleted_at is null and ($2::boolean or user_id = $3)`, [cible, u.admin, u.id]);
}
