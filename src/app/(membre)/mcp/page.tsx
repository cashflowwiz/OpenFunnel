// La page MCP du membre : l'adresse du serveur toujours en vue, un onglet par application avec sa marche à suivre, et ce
// qui est connecté dans son onglet. Elle n'existe pas tant que le formateur n'a pas ouvert le MCP.
import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import Nav from '@/components/Nav';
import Pied from '@/components/Pied';
import Onglets from '@/components/Onglets';
import BlocCode from '@/components/BlocCode';
import Confirmer from '@/components/Confirmer';
import { Externe } from '@/components/icones';
import { exigerUtilisateur } from '@/lib/auth';
import { APPS, branchements, etatConnecteur, LECTURES_JOUR, mcpOuvert, RECHERCHES_JOUR, ressource, usageDuJour, type App } from '@/lib/connecteur';
import { siteUrl } from '@/lib/config';
import { dateCourte, ilYa, slugifier } from '@/lib/format';
import { marque } from '@/lib/marque';
import { deconnecter } from './actions';

export const metadata = { title: 'MCP' };

const EXEMPLE = <p>Then ask, for example: “What do my courses say about finding my first clients?”</p>;
const ONGLETS: { id: App; label: string }[] = [
  { id: 'claude', label: 'Claude' }, { id: 'chatgpt', label: 'ChatGPT' }, { id: 'claude-code', label: 'Claude Code' },
  { id: 'cursor', label: 'Cursor' }, { id: 'codex', label: 'Codex' }, { id: 'autre', label: 'Other' },
];
const ongletDe = (a: App): App => (ONGLETS.some((o) => o.id === a) ? a : 'autre');

const Sortie = ({ href, children }: { href: string; children: ReactNode }) => (
  <a className="btn sm primaire" href={href} {...(href.startsWith('https:') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{children}{href.startsWith('https:') ? <> <Externe size={14} /></> : null}</a>
);

// Un nom écrit sans lettres latines ne laisse rien : « courses ».
const nomCourt = (nom: string) => { const s = slugifier(nom).slice(0, 30).replace(/-+$/, ''); return s === 'untitled' ? 'courses' : s; };

// Les gestes de chaque application, tels que sa propre documentation les donne (lue le 30/12/2026). Le nom court ne porte que des
// lettres simples, des chiffres et des tirets : il entre dans une commande que le membre colle dans son terminal.
function etapes(app: App, url: string, nom: string, court: string): [string, ReactNode][] {
  const json = JSON.stringify({ mcpServers: { [court]: { url } } }, null, 2);
  switch (app) {
    case 'chatgpt': return [
      ['Open the plugins in ChatGPT', <><Sortie href="https://chatgpt.com/plugins">Open ChatGPT</Sortie><p>On a computer, with a Business, Enterprise or Edu plan.</p></>],
      ['Add the server', <p>Click “+”, then “Add custom MCP server”. Name it {nom}, paste the address, choose OAuth and confirm.</p>],
      ['Log in, then click “Allow”', EXEMPLE],
    ];
    case 'claude-code': return [
      ['Run this command', <BlocCode valeur={`claude mcp add --transport http ${court} --scope user ${url}`} />],
      ['Open Claude Code and log in', <><BlocCode valeur="/mcp" /><p>Choose “{court}”, log in, then click “Allow”.</p></>],
    ];
    case 'cursor': return [
      ['Install the server', <><Sortie href={`cursor://anysphere.cursor-deeplink/mcp/install?name=${court}&config=${encodeURIComponent(Buffer.from(JSON.stringify({ url })).toString('base64'))}`}>Add to Cursor</Sortie><p>Or add it yourself in <code>~/.cursor/mcp.json</code>:</p><BlocCode valeur={json} /></>],
      ['Log in, then click “Allow”', EXEMPLE],
    ];
    case 'codex': return [
      ['Run this command', <BlocCode valeur={`codex mcp add ${court} --url ${url}`} />],
      ['Log in', <><BlocCode valeur={`codex mcp login ${court}`} /><p>Click “Allow” on the page that opens.</p></>],
    ];
    case 'claude': return [
      ['Open the connectors in Claude', <Sortie href="https://claude.ai/customize/connectors">Open Claude</Sortie>],
      ['Add the server', <p>Click “Add custom connector”. Name it {nom}, paste the address and confirm.</p>],
      ['Click “Connect”, then “Allow”', EXEMPLE],
    ];
    default: return [
      ['Add the server to your app', <><p>Give it the address above, or this configuration:</p><BlocCode valeur={json} /></>],
      ['Log in, then click “Allow”', <p>The app has to accept remote MCP servers with an OAuth login.</p>],
    ];
  }
}

export default async function Mcp({ searchParams }: { searchParams: Promise<{ app?: string }> }) {
  const u = await exigerUtilisateur('/mcp');
  if (!(await mcpOuvert())) notFound();
  const [{ etat }, liste, jour, m] = await Promise.all([etatConnecteur(u), branchements(u.id), usageDuJour(u.id), marque()]);
  const demande = (await searchParams).app;
  const app = ONGLETS.find((o) => o.id === demande)?.id ?? (liste[0] ? ongletDe(liste[0].application) : 'claude');
  const connexions = (l: typeof liste) => l.map((b) => (
    <div key={b.id} className="carte admin-item">
      <div className="t">
        <b>{APPS[b.application] ?? APPS.autre}</b>
        <small>Connected on {dateCourte(b.created_at)} · {b.vu_le ? `last question ${ilYa(b.vu_le)}` : 'no question yet'}</small>
      </div>
      <Confirmer action={deconnecter} champs={{ branchement: b.id }} label="Disconnect" question="Disconnect this app?" enCours="Disconnecting…" classe="btn sm" />
    </div>
  ));
  return (
    <>
      <Nav u={u} actif="mcp" />
      <main className="page etroite">
        <div className="entete-page">
          <div>
            <h1 className="titre-page">MCP</h1>
            <p className="sous-titre">Your AI searches your courses and answers with the link of the lessons.</p>
          </div>
        </div>
        {etat !== 'ouvert' ? (
          <div className="admin-liste">
            {etat === 'suspendu'
              ? <div className="carte vide"><b>Your access to the MCP is suspended</b>{m.emailSupport ? <>Write to <a className="lien" href={`mailto:${m.emailSupport}`}>{m.emailSupport}</a> to talk about it. </> : null}Your courses are still open here.</div>
              : <div className="carte vide"><b>No open course</b>With an open course, your AI answers you with its lessons.<div style={{ marginTop: 18 }}><a className="btn primaire" href={siteUrl()}>See the courses</a></div></div>}
            {connexions(liste)}
          </div>
        ) : (
          <>
            <div className="mcp-adresse"><span>Server address</span><BlocCode valeur={ressource()} /></div>
            <Onglets base="/mcp" param="app" actif={app} onglets={ONGLETS.map((o) => ({ ...o, compte: liste.filter((b) => ongletDe(b.application) === o.id).length }))} />
            <div className="admin-liste">
              {connexions(liste.filter((b) => ongletDe(b.application) === app))}
              <div className="carte pad">
                <ol className="marche">{etapes(app, ressource(), m.nom, nomCourt(m.nom)).map(([titre, corps]) => <li key={titre}><b>{titre}</b>{corps}</li>)}</ol>
              </div>
              <p className="small muted" style={{ margin: '4px 2px 0' }}>Today: {jour.recherches} of {RECHERCHES_JOUR} searches, {jour.lectures} of {LECTURES_JOUR} lessons read in full.</p>
            </div>
          </>
        )}
      </main>
      <Pied />
    </>
  );
}
