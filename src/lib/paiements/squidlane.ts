// La signature des événements de SquidLane : HMAC-SHA256 du corps, en hexadécimal, dans X-Signature-256. Ils ne servent
// qu'aux ventes du studio (../studio/ventes/webhook.ts) : l'espace membre n'ouvre pas de formation depuis SquidLane.
import 'server-only';
import { createHmac, timingSafeEqual } from 'node:crypto';

export const EVENEMENTS_SQUIDLANE = ['order.updated', 'order.paid'];

export const signerSquidlane = (corps: string, secret: string): string => createHmac('sha256', secret).update(corps, 'utf8').digest('hex');

export function signatureSquidlane(corps: string, signature: string | null, secret: string): boolean {
  if (!signature || !/^[a-f0-9]{64}$/.test(signature)) return false;
  return timingSafeEqual(Buffer.from(signature, 'hex'), Buffer.from(signerSquidlane(corps, secret), 'hex'));
}

/** Ce que les ventes du studio n'ont pas pris : une signature non valable, ou une commande passée ailleurs. */
export async function recevoirSquidlane(): Promise<{ statut: number; corps: Record<string, unknown> }> {
  return { statut: 401, corps: { erreur: 'invalid signature' } };
}
