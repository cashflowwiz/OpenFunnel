'use client';
// Le chat en direct de la Communauté. L'écran redemande les messages toutes les 3 secondes quand on se parle, plus
// rarement quand c'est calme, et plus du tout quand l'onglet du navigateur est caché.
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useActionState, useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type KeyboardEvent, type MouseEvent, type PointerEvent, type TouchEvent } from 'react';
import type { EtatDuChat, MessageChat } from '@/lib/chat';
import { ecrireChat, reagirChat, supprimerChat, type EtatChat } from '@/app/(membre)/communaute/chat-actions';
import Avatar from './Avatar';
import BoutonEnvoi from './BoutonEnvoi';
import Confirmer from './Confirmer';
import TexteLiens from './TexteLiens';
import { garderSaisie } from './garderSaisie';
import { Croix, Epingle } from './icones';
import MenuMessage from './MenuMessage';

const PAGE = 100;
const SUITE_MS = 5 * 60e3;
const rien = () => () => {};
// Le champ grandit avec son texte, jusqu'à la hauteur maximale que lui donne la feuille de style.
const ajuster = (t: HTMLTextAreaElement) => { t.style.height = 'auto'; t.style.height = `${t.scrollHeight + t.offsetHeight - t.clientHeight}px`; };
const useLayout = typeof window === 'undefined' ? useEffect : useLayoutEffect;

const jourDe = (d: string | Date, tz: string) => new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(d));
const heureDe = (d: string, tz: string) => new Intl.DateTimeFormat('en-US', { timeZone: tz, hour: 'numeric', minute: '2-digit' }).format(new Date(d));
function nomDuJour(d: string, tz: string): string {
  const j = jourDe(d, tz);
  if (j === jourDe(new Date(), tz)) return 'Today';
  if (j === jourDe(new Date(Date.now() - 86400e3), tz)) return 'Yesterday';
  return new Intl.DateTimeFormat('en-US', { timeZone: tz, weekday: 'long', day: 'numeric', month: 'long' }).format(new Date(d));
}

export default function Chat({ initial, epinglee, peutEcrire }: { initial: EtatDuChat; epinglee: { id: string; titre: string; corps: string } | null; peutEcrire: boolean }) {
  const router = useRouter();
  const [chat, setChat] = useState(initial);
  const [nouveaux, setNouveaux] = useState(false);
  // L'heure de l'appareil ; UTC le temps que la page soit prête.
  const tz = useSyncExternalStore(rien, () => Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC', () => 'UTC');

  // Le premier message sous les yeux et sa hauteur à l'écran : quand on lit plus haut, il ne bouge pas.
  const liste = useRef<HTMLDivElement>(null);
  const repere = useRef<{ id: string; haut: number } | null>(null);
  const reperer = () => {
    const l = liste.current;
    if (!l || l.scrollTop > -40) return null;
    const bord = l.getBoundingClientRect().top;
    for (const e of l.querySelectorAll<HTMLElement>('[data-message]')) {
      const r = e.getBoundingClientRect();
      if (r.bottom > bord) return { id: e.dataset.message!, haut: r.top };
    }
    return null;
  };

  const version = useRef(initial.version);
  const taille = useRef(PAGE);
  const change = useRef(0);
  const tour = useRef(0);
  const relire = useCallback(async (): Promise<void> => {
    const n = ++tour.current;
    const r = await fetch(`/api/chat?n=${taille.current}&v=${encodeURIComponent(version.current)}`, { cache: 'no-store' });
    if (r.status === 401 || r.status === 403) { router.refresh(); return; }
    if (r.status !== 200) return;
    const recu = await r.json() as EtatDuChat;
    if (n !== tour.current) return; // une lecture plus récente est partie entre-temps
    repere.current = reperer();
    version.current = recu.version;
    change.current = Date.now();
    setChat(recu);
  }, [router]);

  useEffect(() => {
    change.current = Date.now();
    let minuterie: ReturnType<typeof setTimeout> | undefined;
    let vivant = true;
    const boucle = async () => {
      clearTimeout(minuterie);
      if (!vivant || document.hidden) return;
      await relire().catch(() => {}); // réseau coupé : on réessaie au tour suivant
      clearTimeout(minuterie);
      const calme = Date.now() - change.current;
      if (vivant && !document.hidden) minuterie = setTimeout(boucle, calme < 2 * 60e3 ? 3000 : calme < 10 * 60e3 ? 6000 : 15000);
    };
    const retour = () => { change.current = Date.now(); void boucle(); };
    document.addEventListener('visibilitychange', retour);
    void boucle();
    return () => { vivant = false; clearTimeout(minuterie); document.removeEventListener('visibilitychange', retour); };
  }, [relire]);

  // La liste est ancrée en bas (column-reverse) : 0 est le dernier message, remonter donne un nombre négatif.
  const cadre = useRef(0);
  const dernier = useRef(initial.messages.at(-1)?.id);
  const versLeBas = () => { if (liste.current) liste.current.scrollTop = 0; setNouveaux(false); };
  useLayout(() => {
    const l = liste.current;
    if (!l) return;
    const id = chat.messages.at(-1)?.id;
    const r = repere.current;
    repere.current = null;
    const e = r && l.querySelector<HTMLElement>(`[data-message="${r.id}"]`);
    if (e) l.scrollTop += e.getBoundingClientRect().top - r.haut; // un message ou un emoji arrivé dessous ne déplace pas la lecture
    if (id !== dernier.current && l.scrollTop < -40) setNouveaux(true);
    dernier.current = id;
    cadre.current = l.clientHeight;
  }, [chat]);
  // Le bouton « New messages » prend sa place sous la liste : la lecture ne bouge pas non plus.
  useLayout(() => {
    const l = liste.current;
    if (l && nouveaux && l.scrollTop < -40) l.scrollTop -= cadre.current - l.clientHeight;
  }, [nouveaux]);

  const champ = useRef<HTMLTextAreaElement>(null);
  const envoye = useRef('');
  const [reponse, setReponse] = useState<MessageChat | null>(null);
  const cibleEnvoyee = useRef('');
  const [etat, agir] = useActionState(async (avant: EtatChat, f: FormData): Promise<EtatChat> => {
    envoye.current = String(f.get('corps') ?? '');
    cibleEnvoyee.current = String(f.get('reponse_a') ?? '');
    try { return await ecrireChat(avant, f); } catch { return { erreur: 'Message not sent. Check your connection and try again.', n: avant.n }; }
  }, {} as EtatChat);
  useEffect(() => {
    if (!etat.n) return;
    const c = champ.current;
    if (c) {
      // Ce qui a été tapé pendant l'envoi reste.
      c.value = c.value.startsWith(envoye.current) ? c.value.slice(envoye.current.length).trimStart() : c.value;
      ajuster(c);
      c.focus();
    }
    setReponse((r) => (r?.id === cibleEnvoyee.current ? null : r));
    versLeBas();
    void relire().catch(() => {});
  }, [etat.n, relire]);

  // Entrée envoie, Maj + Entrée va à la ligne. Sur un écran tactile, Entrée va à la ligne et le bouton envoie.
  const touche = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Escape' && reponse) { setReponse(null); return; }
    if (e.key !== 'Enter' || e.shiftKey || e.nativeEvent.isComposing || matchMedia('(pointer: coarse)').matches) return;
    e.preventDefault();
    if (e.currentTarget.value.trim()) e.currentTarget.form?.requestSubmit(e.currentTarget.form.querySelector<HTMLButtonElement>('button[type="submit"]:not(:disabled)') ?? undefined);
  };
  const effacer = async (f: FormData) => { await supprimerChat(f); await relire().catch(() => {}); };
  const plusAncien = () => { taille.current += PAGE; version.current = ''; void relire().catch(() => {}); };

  // Clic droit, pression longue ou Entrée sur un message : le menu s'ouvre à cet endroit.
  const [menu, setMenu] = useState<{ m: MessageChat; x: number; y: number } | null>(null);
  const appui = useRef<{ minuterie: ReturnType<typeof setTimeout>; x: number; y: number } | null>(null);
  const long = useRef(false);
  const choisi = useRef(false); // un texte était déjà sélectionné ici : sur Mac, le clic droit sélectionne lui-même le mot
  const ouvrir = (m: MessageChat, x: number, y: number) => { getSelection()?.removeAllRanges(); setMenu({ m, x, y }); };
  const lacher = () => { if (appui.current) clearTimeout(appui.current.minuterie); appui.current = null; };
  useEffect(() => lacher, []);
  const gestes = (m: MessageChat) => (!peutEcrire ? {} : {
    tabIndex: 0,
    role: 'group',
    'aria-label': `Message from ${m.nom || 'Member'}. Press Enter to reply or react.`,
    onContextMenu: (e: MouseEvent<HTMLElement>) => {
      // Sur un lien ou un texte sélectionné, à la souris, le menu du navigateur garde sa place.
      if (!appui.current && !long.current && (choisi.current || (e.target as Element).closest('a'))) return;
      e.preventDefault();
      lacher();
      if (long.current) return; // la pression longue l'a déjà ouvert
      const r = e.currentTarget.getBoundingClientRect();
      if (e.clientX || e.clientY) ouvrir(m, e.clientX, e.clientY); else ouvrir(m, r.left, r.bottom);
    },
    onKeyDown: (e: KeyboardEvent<HTMLElement>) => {
      if (e.key !== 'Enter' || e.target !== e.currentTarget) return;
      e.preventDefault();
      const r = e.currentTarget.getBoundingClientRect();
      ouvrir(m, r.left, r.bottom);
    },
    onPointerDown: (e: PointerEvent<HTMLElement>) => {
      lacher();
      long.current = false;
      const s = getSelection();
      choisi.current = e.pointerType === 'mouse' && Boolean(s?.toString()) && s!.containsNode(e.currentTarget, true);
      if (e.pointerType === 'mouse' || !e.isPrimary) return;
      const { clientX: x, clientY: y } = e;
      appui.current = { x, y, minuterie: setTimeout(() => { long.current = true; appui.current = null; ouvrir(m, x, y); }, 450) };
    },
    onPointerMove: (e: PointerEvent<HTMLElement>) => { const a = appui.current; if (a && Math.hypot(e.clientX - a.x, e.clientY - a.y) > 10) lacher(); },
    onPointerUp: lacher,
    onPointerCancel: lacher,
    // Le doigt qui se lève après une pression longue ne clique sur rien.
    onTouchEnd: (e: TouchEvent<HTMLElement>) => { if (long.current && e.cancelable) e.preventDefault(); },
  });
  const reagir = async (m: MessageChat, emoji: string) => { await reagirChat(m.id, emoji).catch(() => {}); await relire().catch(() => {}); };
  const repondre = (m: MessageChat) => { setReponse(m); champ.current?.focus(); };
  // Un clic sur le message cité y mène, même s'il faut d'abord charger les messages plus anciens.
  const allerA = async (id: string) => {
    const trouver = () => liste.current?.querySelector<HTMLElement>(`[data-message="${id}"]`);
    if (!trouver() && chat.reste) {
      taille.current = 1000; version.current = '';
      await relire().catch(() => {});
      await new Promise((ok) => setTimeout(ok, 50));
    }
    const e = trouver();
    if (!e) return;
    e.scrollIntoView({ block: 'center' });
    e.classList.remove('vise'); void e.offsetWidth; e.classList.add('vise');
  };

  const suite = (m: MessageChat, avant?: MessageChat) => Boolean(avant && avant.auteur === m.auteur && jourDe(avant.quand, tz) === jourDe(m.quand, tz)
    && new Date(m.quand).getTime() - new Date(avant.quand).getTime() < SUITE_MS);

  return (
    <section className="carte chat" aria-label="Chat">
      {epinglee ? (
        <Link href={`/communaute/${epinglee.id}`} className="chat-epingle">
          <Epingle size={16} />
          <span><b>{epinglee.titre}</b>{epinglee.corps ? <span className="small faint">{epinglee.corps}</span> : null}</span>
        </Link>
      ) : null}
      <div className="chat-liste" ref={liste} tabIndex={0} role="log" onScroll={(e) => { if (e.currentTarget.scrollTop > -40) setNouveaux(false); }}>
        <div className="chat-fil">
          {chat.reste ? <button type="button" className="btn discret sm chat-ancien" onClick={plusAncien}>Older messages</button> : null}
          {chat.messages.length === 0 ? <div className="vide"><b>No messages yet</b>Be the first to write one.</div> : null}
          {chat.messages.map((m, i) => {
            const avant = chat.messages[i - 1];
            const colle = suite(m, avant);
            return (
              <div key={m.id} data-message={m.id}>
                {!avant || jourDe(avant.quand, tz) !== jourDe(m.quand, tz) ? <p className="chat-jour small faint">{nomDuJour(m.quand, tz)}</p> : null}
                <div className={`com${colle ? ' colle' : ''}`}>
                  {colle ? <span /> : <Link href={`/membres/${m.auteur}`}><Avatar id={m.auteur} name={m.nom} email="" photo_maj={m.photo} admin={m.formateur} niveau={m.niveau} petit /></Link>}
                  <div>
                    {colle ? null : (
                      <div className="com-tete">
                        <Link href={`/membres/${m.auteur}`}><b>{m.nom || 'Member'}</b></Link>
                        {m.formateur ? <span className="small faint">Creator</span> : null}
                        <span className="small faint">· {heureDe(m.quand, tz)}</span>
                      </div>
                    )}
                    <div className="chat-ligne">
                      <div className="com-bulle" {...gestes(m)}>
                        {m.reponse ? (
                          m.reponse.corps === null ? <span className="chat-cite"><span>Message deleted</span></span> : (
                            <button type="button" className="chat-cite" onClick={() => void allerA(m.reponse!.id)}><b>{m.reponse.nom || 'Member'}</b><span>{m.reponse.corps}</span></button>
                          )
                        ) : null}
                        <p>{m.formateur ? <TexteLiens texte={m.corps} /> : m.corps}</p>
                      </div>
                      {m.effacable ? <Confirmer action={effacer} champs={{ cible: m.id }} classe="post-lien-texte" question="Delete this message?" /> : null}
                    </div>
                    {m.reactions.length ? (
                      <div className="chat-reactions">
                        {m.reactions.map((r) => (
                          <button key={r.emoji} type="button" aria-pressed={r.moi} aria-label={`${r.emoji} ${r.n}`} disabled={!peutEcrire} onClick={() => void reagir(m, r.emoji)}><span>{r.emoji}</span>{r.n}</button>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {nouveaux ? <button type="button" className="btn sm chat-nouveaux" onClick={versLeBas}>New messages</button> : null}
      {peutEcrire ? (
        <form action={agir} onSubmit={garderSaisie(agir)} className="chat-ecrire">
          {reponse ? (
            <div className="chat-reponse">
              <div className="chat-cite"><b>Replying to {reponse.nom || 'Member'}</b><span>{reponse.corps}</span></div>
              <button type="button" className="btn discret sm" aria-label="Stop replying to this message" onClick={() => setReponse(null)}><Croix size={16} /></button>
              <input type="hidden" name="reponse_a" value={reponse.id} />
            </div>
          ) : null}
          <label className="sr" htmlFor="chat-corps">Your message</label>
          <textarea id="chat-corps" ref={champ} name="corps" className="textarea" placeholder="Your message" maxLength={1000} required rows={1} onInput={(e) => ajuster(e.currentTarget)} onKeyDown={touche} />
          <BoutonEnvoi className="btn primaire" enCours="Sending…">Send</BoutonEnvoi>
          {etat.erreur ? <span className="small" role="alert">{etat.erreur}</span> : null}
        </form>
      ) : (
        <p className="small chat-ecrire"><span><Link className="lien" href="/compte">Add your first name to your profile</Link> to write.</span></p>
      )}
      {menu ? <MenuMessage key={menu.m.id} x={menu.x} y={menu.y} mien={menu.m.reactions.find((r) => r.moi)?.emoji} fermer={() => setMenu(null)}
        reagir={(emoji) => void reagir(menu.m, emoji)} repondre={() => repondre(menu.m)} /> : null}
    </section>
  );
}
