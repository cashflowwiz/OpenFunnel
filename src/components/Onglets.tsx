'use client';
// Des onglets en liens : chaque onglet a sa propre adresse, le contenu d'un seul s'affiche.
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { montrerActif } from './montrer-actif';

export default function Onglets({ base, actif, onglets, param = 'onglet', extra }: { base: string; actif: string; onglets: { id: string; label: string; compte?: number }[]; param?: string; extra?: string }) {
  const barre = useRef<HTMLElement>(null);
  useEffect(() => montrerActif(barre.current, '[aria-selected="true"]'), [actif]);
  return (
    <nav ref={barre} className="onglets" role="tablist">
      {onglets.map((o) => (
        <Link key={o.id} href={`${base}?${extra ? `${extra}&` : ''}${param}=${o.id}`} role="tab" aria-selected={o.id === actif} scroll={false}>
          {o.label}{typeof o.compte === 'number' && o.compte > 0 ? <span className="compte">{o.compte}</span> : null}
        </Link>
      ))}
    </nav>
  );
}
