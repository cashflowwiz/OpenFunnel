'use client';
// Le menu d'un message du chat : six emojis, tous les autres derrière « More emojis », et « Reply ».
// Il s'ouvre au point touché, sans jamais sortir de l'écran ; un clic à côté ou Échap le ferme.
import { useLayoutEffect, useRef, useState } from 'react';
import { EMOJIS, EMOJIS_RAPIDES } from '@/lib/emojis';
import { Plus } from './icones';

export default function MenuMessage({ x, y, mien, fermer, reagir, repondre }: {
  x: number; y: number; mien?: string; fermer: () => void; reagir: (emoji: string) => void; repondre: () => void;
}) {
  const boite = useRef<HTMLDialogElement>(null);
  const [tous, setTous] = useState(false);

  useLayoutEffect(() => {
    const d = boite.current!;
    if (!d.open) d.showModal();
    const poser = () => {
      const { width, height } = d.getBoundingClientRect();
      d.style.left = `${Math.max(8, Math.min(x, innerWidth - width - 8))}px`;
      d.style.top = `${Math.max(8, Math.min(y, innerHeight - height - 8))}px`;
    };
    poser();
    addEventListener('resize', poser);
    return () => removeEventListener('resize', poser);
  }, [x, y, tous]);

  // Fermer d'abord : le navigateur rend la main à la page, puis le geste choisi s'applique.
  const choisir = (geste: () => void) => { boite.current?.close(); geste(); };

  return (
    <dialog ref={boite} className="menu-message" aria-label="Reply or react" onClose={(e) => { if (!e.currentTarget.open) fermer(); }}
      onPointerDown={(e) => { if (e.target === e.currentTarget) { const r = e.currentTarget.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) e.currentTarget.close(); } }}
      onContextMenu={(e) => e.preventDefault()}>
      <div className={`emojis${tous ? ' tous' : ''}`}>
        {(tous ? EMOJIS : EMOJIS_RAPIDES).map((e) => <button key={e} type="button" aria-label={e} aria-pressed={e === mien} onClick={() => choisir(() => reagir(e))}>{e}</button>)}
        {tous ? null : <button type="button" aria-label="More emojis" onClick={() => setTous(true)}><Plus size={20} /></button>}
      </div>
      <button type="button" className="repondre" onClick={() => choisir(repondre)}>Reply</button>
    </dialog>
  );
}
