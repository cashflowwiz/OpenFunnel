'use server';
import { notFound, redirect } from 'next/navigation';
import { exigerUtilisateur } from '@/lib/auth';
import { creerCode, etatConnecteur, lireDemande, racine, type Demande } from '@/lib/connecteur';
import { q } from '@/lib/db';
import { limiter } from '@/lib/securite';

function retourner(d: Demande, reponse: Record<string, string>): never {
  const retour = new URL(d.redirect_uri);
  for (const [k, v] of Object.entries(reponse)) retour.searchParams.set(k, v);
  if (d.state) retour.searchParams.set('state', d.state);
  retour.searchParams.set('iss', racine());
  redirect(retour.toString());
}

// Le oui du membre connecté : l'application reçoit un code, valable cinq minutes et une seule fois.
export async function autoriser(f: FormData): Promise<void> {
  const u = await exigerUtilisateur();
  const d = lireDemande(Object.fromEntries(f));
  if (!d) notFound();
  if ((await etatConnecteur(u)).etat !== 'ouvert' || !(await limiter(`mcp-brancher:${u.id}`, 20, 3600))) retourner(d, { error: 'access_denied' });
  const code = await creerCode(u.id, d);
  await q(`insert into audit_log (actor_id, action, target) values ($1, 'mcp.connecter', $2)`, [u.id, d.app]);
  retourner(d, { code });
}

// Le non : l'application l'apprend, au lieu d'attendre.
export async function refuser(f: FormData): Promise<void> {
  const d = lireDemande(Object.fromEntries(f));
  if (!d) notFound();
  retourner(d, { error: 'access_denied' });
}
