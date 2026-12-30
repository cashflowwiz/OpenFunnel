// La page où une application envoie le membre pour demander l'accès aux cours : quel compte, quoi, où part la réponse, à
// quelles conditions, oui ou non. Une condition qui change ici se date dans REGLES_VERSION (src/lib/connecteur.ts).
import { notFound } from 'next/navigation';
import { exigerUtilisateur } from '@/lib/auth';
import { APPS, branchements, CONNEXIONS_MAX, etatConnecteur, lireDemande } from '@/lib/connecteur';
import { siteUrl } from '@/lib/config';
import { marque } from '@/lib/marque';
import BoutonEnvoi from '@/components/BoutonEnvoi';
import Logo from '@/components/Logo';
import Pied from '@/components/Pied';
import { autoriser, refuser } from './actions';

export const metadata = { title: 'Allow an app', referrer: 'strict-origin' };

const CHAMPS = ['client_id', 'redirect_uri', 'response_type', 'code_challenge', 'code_challenge_method', 'state', 'resource'];

export default async function Brancher({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const d = lireDemande(sp);
  if (!d) notFound();
  const champs = CHAMPS.filter((k) => typeof sp[k] === 'string').map((k) => [k, sp[k] as string]);
  const u = await exigerUtilisateur(`/brancher?${new URLSearchParams(champs)}`);
  const [{ etat }, m] = await Promise.all([etatConnecteur(u), marque()]);
  const app = APPS[d.app], retour = new URL(d.redirect_uri);
  const ou = retour.protocol === 'https:' ? retour.hostname : retour.protocol === 'http:' ? 'an app on this computer' : `the ${app} app on this computer`;
  const plein = etat === 'ouvert' && (await branchements(u.id)).length >= CONNEXIONS_MAX;
  const caches = champs.map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />);
  const support = m.emailSupport ? <a className="lien" href={`mailto:${m.emailSupport}`}>{m.emailSupport}</a> : null;
  return (
    <>
    <main className="connexion">
      <div className="carte boite">
        <Logo />
        {etat === 'ouvert' ? (
          <>
            <h1>{app} wants to read your courses</h1>
            <p className="muted">With the account <b>{u.email}</b>.</p>
            <ul className="accord">
              <li>It reads the courses open to your account, as long as you have access.</li>
              <li>Nothing else: not your profile, your payments or your messages.</li>
              <li>For you only: the courses are not to be copied or resold.</li>
              <li>Access goes to {ou}. Only allow it if you just asked for it.</li>
              {plein ? <li>You already have {CONNEXIONS_MAX} connected apps: the one you use least will be disconnected.</li> : null}
            </ul>
            <form action={autoriser}>{caches}<BoutonEnvoi className="btn primaire lg plein" enCours="Connecting…">Allow</BoutonEnvoi></form>
            <form action={refuser} style={{ marginTop: 8 }}>{caches}<BoutonEnvoi className="btn discret lg plein">Cancel</BoutonEnvoi></form>
          </>
        ) : (
          <>
            <h1>{etat === 'sans-acces' ? 'No open course' : etat === 'suspendu' ? 'Access suspended' : 'Turned off'}</h1>
            <p className="muted" style={{ marginBottom: 22 }}>
              {etat === 'sans-acces' ? <><b>{u.email}</b> has no open course. If you paid with another address, log in with that one.</>
                : etat === 'suspendu' ? <>Your access to the MCP is suspended.{support ? <> Write to {support} to talk about it.</> : null}</>
                  : <>The MCP is turned off for now.</>}
            </p>
            {etat === 'sans-acces' ? <a className="btn primaire lg plein" href={siteUrl()}>See the courses</a> : null}
            <form action={refuser} style={{ marginTop: 8 }}>{caches}<BoutonEnvoi className="btn discret lg plein">Cancel</BoutonEnvoi></form>
          </>
        )}
      </div>
    </main>
    <Pied />
    </>
  );
}
