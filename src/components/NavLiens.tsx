'use client';
// Une rangée de liens : la barre du haut, ou les pastilles de la Communauté. Sur téléphone ils débordent : celui de la page ouverte est ramené à l'écran.
import { useEffect, useRef, type ReactNode } from 'react';
import { montrerActif } from './montrer-actif';

export default function NavLiens({ actif, classe = 'nav-liens', label, children }: { actif?: string; classe?: string; label?: string; children: ReactNode }) {
  const barre = useRef<HTMLElement>(null);
  useEffect(() => montrerActif(barre.current, '[aria-current="page"]'), [actif]);
  return <nav ref={barre} className={classe} aria-label={label}>{children}</nav>;
}
