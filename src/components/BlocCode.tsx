'use client';
// Une adresse, une commande ou une configuration à copier : seule dans son bloc, en chasse fixe, avec son bouton.
import { useState } from 'react';

export default function BlocCode({ valeur }: { valeur: string }) {
  const [fait, setFait] = useState(false);
  return (
    <div className="bloc-code">
      <pre><code>{valeur}</code></pre>
      <button type="button" className="btn sm" onClick={async () => { await navigator.clipboard.writeText(valeur); setFait(true); setTimeout(() => setFait(false), 2000); }}>{fait ? 'Copied' : 'Copy'}</button>
    </div>
  );
}
