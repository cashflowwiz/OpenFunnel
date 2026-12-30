'use server';
import { revalidatePath } from 'next/cache';
import { exigerUtilisateur } from '@/lib/auth';
import { debrancher } from '@/lib/connecteur';
import { q } from '@/lib/db';

// Le membre déconnecte une de ses applications : ses jetons disparaissent aussitôt.
export async function deconnecter(f: FormData): Promise<void> {
  const u = await exigerUtilisateur('/mcp');
  const id = String(f.get('branchement') ?? '');
  if (!/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(id)) return;
  if (await debrancher(u.id, id)) await q(`insert into audit_log (actor_id, action, target) values ($1, 'mcp.deconnecter', $2)`, [u.id, id]);
  revalidatePath('/mcp');
}
