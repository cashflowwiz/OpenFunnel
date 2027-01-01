// Les écrans du site public : le produit redessiné en HTML, à la place de captures. Chacun est écrit une seule fois, avec les
// composants communs à tous les designs (site/designs/) ; changer de design change la feuille de style, jamais ces lignes.
// Comme le logiciel, ils sont en anglais dans toutes les langues. Une classe nouvelle ici demande de réimporter les designs :
// l'import ne garde que les règles des classes qui servent.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ICI = dirname(fileURLToPath(import.meta.url));
export const DESIGNS = JSON.parse(readFileSync(join(ICI, 'designs', 'liste.json'), 'utf8'));
// Une feuille par design : la sienne, puis la disposition des écrans.
export const feuille = (id) => readFileSync(join(ICI, 'designs', `${id}.css`), 'utf8') + readFileSync(join(ICI, 'ecrans.css'), 'utf8');

const TRACES = {
  retour: '<path d="M15 6l-6 6 6 6"/>', bas: '<path d="M6 9l6 6 6-6"/>', plus: '<path d="M12 5v14M5 12h14"/>', fleche: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  eclair: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>', courrier: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>', horloge: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  partage: '<path d="M12 4v7M12 11l-6 8M12 11l6 8"/>', message: '<path d="M4 5h16v11H9l-5 4z"/>', pouce: '<path d="M7 11v9H4v-9zM7 11l4-7a2 2 0 0 1 3 2l-1 4h5a2 2 0 0 1 2 2.3l-1.2 6a2 2 0 0 1-2 1.7H7"/>',
  cloche: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>', menu: '<path d="M4 7h16M4 12h16M4 17h16"/>', lecture: '<path d="M7 4.5v15l12-7.5z"/>',
};
const ico = (n) => `<svg class="ico" viewBox="0 0 24 24">${TRACES[n]}</svg>`;
const bouton = (texte, genre = 'bouton--secondaire') => `<span class="bouton ${genre} taille-s">${texte}</span>`;
const etiquette = (texte) => `<span class="etiquette taille-s">${texte}</span>`;
const avatar = (x, taille = '') => `<span class="avatar ${taille}">${x}</span>`;
const initiales = (nom) => nom.split(' ').map((m) => m[0]).join('');
// L'onglet ouvert est le premier, ou celui qui porte une étoile.
const onglets = (...noms) => `<div class="onglets">${noms.map((n, i) => `<span class="onglet"${(noms.some((x) => x[0] === '*') ? n[0] === '*' : !i) ? ' aria-selected="true"' : ''}>${n.replace('*', '')}</span>`).join('')}</div>`;
const segment = (choisi, ...noms) => `<div class="segment">${noms.map((n) => `<button tabindex="-1" aria-pressed="${n === choisi}">${n}</button>`).join('')}</div>`;
const tuile = (nom, valeur, meta, teinte = '') => `<div class="tuile ${teinte}"><span class="tuile-libelle">${nom}</span><span class="tuile-valeur">${valeur}</span><span class="meta">${meta}</span></div>`;
const texte = (titre, meta) => `<span class="liste-texte"><span class="liste-titre">${titre}</span><span class="liste-meta">${meta}</span></span>`;
const carte = (corps, genre = '') => `<div class="carte ${genre}"><div class="carte-corps">${corps}</div></div>`;
const tete = (titre, droite = '', retour = '') => `<div class="haut"><div>${retour ? `<span class="retour">${ico('retour')}${retour}</span>` : ''}<div class="rang-x">${titre}</div></div><div class="rang-x">${droite}</div></div>`;
const h = (t) => `<span class="titre-l">${t}</span>`;

const barre = (noms, ici, droite) => `<div class="entete"><span class="marque"><span class="marque-signe">${ico('eclair')}</span>Demo</span><div class="nav">${noms.map((n) => `<span class="nav-lien"${n === ici ? ' aria-current="page"' : ''}>${n}</span>`).join('')}</div><div class="entete-actions">${droite}<span class="menu">${ico('menu')}</span></div></div>`;
const PARTIES = ['Dashboard', 'Contacts', 'Funnels', 'Sales', 'Emails'];
const studio = (ici, corps) => barre([...PARTIES, PARTIES.includes(ici) ? 'Automations' : ici], ici, bouton('Members area')) + `<div class="corps">${corps}</div>`;
const espace = (ici, corps) => barre(['Courses', 'Community', 'Leaderboard', 'Studio'], ici, `${ico('message')}${ico('cloche')}${avatar('AM', 'taille-s')}`) + `<div class="corps">${corps}</div>`;

const JOURS = [4, 23, 5, 3, 17, 6, 4, 9, 3, 12, 18, 100, 21, 8, 15, 5, 24, 7, 77, 11, 9, 14, 6, 12];
const etape = (nom, part, ...n) => `<tr><td><b>${nom}</b><div class="progression"><i style="width:${part}%"></i></div></td>${n.map((x) => `<td class="nombre">${x}</td>`).join('')}</tr>`;
const message = (n, titre, quand, ...chiffres) => `<li><span class="etape-num">${n}</span><span class="liste-texte"><span class="liste-titre">${titre}</span><span class="liste-meta">${quand}</span><span class="rang-x meta">${etiquette('On')}${chiffres.map((x) => `<span>${x}</span>`).join('')}</span></span>${bouton('Turn off')}</li>`;
const noeud = (i, titre, meta = '') => `<div class="carte noeud">${ico(i)}${meta ? texte(titre, meta) : `<span class="liste-titre">${titre}</span>`}</div>`;
const affilie = (nom, statut, ...n) => `<tr><td><div class="rang-x">${avatar(initiales(nom), 'taille-s')}<b>${nom}</b></div></td><td>${etiquette(statut)}</td>${n.map((x) => `<td class="nombre">${x}</td>`).join('')}</tr>`;
const lecon = (n, titre) => `<li class="lecon"><span class="lecon-etat">${n}</span><span class="liste-titre">${titre}</span></li>`;
const vote = (nom, part) => `<div class="vote"><i style="width:${part}%"></i><span>${nom}</span><span>${part}%</span></div>`;
const niveau = (n, part) => `<div class="niveau ${part ? '' : 'non'}"><span class="etape-num">${n}</span><span><b>Level ${n}</b><br>${part || '0%'} of members</span></div>`;
const podium = (titre, ...gens) => `<div class="pile"><span class="titre-xs">${titre}</span><ol class="classement">${gens.map(([nom, points], i) => `<li><span class="rang">${i + 1}</span>${avatar(initiales(nom), 'taille-s')}<span class="classement-nom">${nom}</span><span class="classement-valeur">${points}</span></li>`).join('')}</ol></div>`;
const champ = (nom, valeur, choix = true) => `<div class="champ"><span class="champ-libelle">${nom}</span><span class="saisie moyen faux-choix">${valeur}${choix ? ico('bas') : ''}</span></div>`;

export const ECRANS = {
  editeur: studio('Funnels', `${tete('<span class="titre-s">Sales page</span>', `${segment('Computer', 'Computer', 'Phone')}${bouton('View')}${bouton('Save', '')}`, 'Launch Workshop')}
<div class="editeur"><div class="toile"><div class="accroche"><div><span class="titre-xl">From an idea to your first sale in one weekend</span><span class="texte-m discret">The Launch Workshop walks you through the offer, the price and the page, in that order.</span><span class="bouton">Join the workshop</span><span class="meta">$97, or three payments of $37</span></div><div class="video"><span class="lire">${ico('lecture')}</span></div></div>
<div class="bande"><div class="trois">${[['1. The offer', 'One result, for one person, in a set time.'], ['2. The price', 'The number your customers already have in mind.'], ['3. The page', 'A page that says it clearly, online the same day.']].map(([t, x]) => `<div><span class="titre-xs">${t}</span><span class="meta">${x}</span></div>`).join('')}</div></div></div>
<div class="carte"><div class="carte-corps">${segment('Block', 'Add', 'Block', 'Style')}<span class="titre-s">Heading</span><div class="champ"><span class="champ-libelle">Text</span><textarea class="saisie" tabindex="-1">From an idea to your first sale in one weekend</textarea></div>${champ('Size', 'Large')}${champ('Alignment', 'Left')}${champ('Move to', 'Choose a place')}</div></div></div>`),

  tableau: studio('Dashboard', `${tete(h('Dashboard'), segment('30 days', '7 days', '30 days', '90 days'))}
<div class="quatre">${tuile('Revenue', '$1,655', '14 orders', 't2')}${tuile('Orders', '14', '3 of them today')}${tuile('New contacts', '22', 'Same as the 30 days before')}${tuile('Subscriptions', '$468', 'per month, 12 subscribers', 't3')}</div>
${carte(`<div class="haut"><span class="titre-s">Revenue by day</span><span class="meta">Best day: $542</span></div><div class="barres">${JOURS.map((x) => `<i style="height:${x}%"></i>`).join('')}</div><div class="axe-x meta"><span>Nov 18</span><span>Dec 3</span><span>Today</span></div>`, 'remplit')}`),

  tunnel: studio('Funnels', `${tete(h('Launch Workshop'), segment('30 days', '7 days', '30 days', '90 days') + bouton('View funnel'), 'Funnels')}
<div class="quatre">${tuile('Visitors', '202', 'on the sales page')}${tuile('Checkout', '44', '21.8% of visitors')}${tuile('Sales', '10', '5% of visitors', 't3')}${tuile('Revenue', '$1,499', '$149.90 per sale', 't2')}</div>
<div class="tableau-cadre"><table class="tableau"><thead><tr><th>Step</th><th class="nombre">Visitors</th><th class="nombre">Went further</th><th class="nombre">Sales</th><th class="nombre">Revenue</th></tr></thead><tbody>${etape('Sales page', 100, '202', '21.8%', '0', '–')}${etape('Checkout', 22, '44', '22.7%', '10', '$1,105')}${etape('Upsell', 6, '10', '100%', '2', '$394')}${etape('Downsell', 5, '8', '100%', '0', '–')}${etape('Thank you', 6, '10', '–', '0', '–')}</tbody></table></div>`),

  caisse: `<div class="corps"><div class="carte caisse"><div class="carte-corps"><span class="titre-s">Choose your plan</span>
<div class="choix-carte est-choisie"><input type="radio" class="radio-rond" tabindex="-1" checked><span class="choix-carte-texte"><b>Pay once</b></span><span class="choix-carte-prix">$97</span></div>
<div class="choix-carte"><input type="radio" class="radio-rond" tabindex="-1"><span class="choix-carte-texte"><b>Three payments</b><span class="meta">3 payments of $37, every month</span></span></div>
<div class="deux"><div class="champ"><span class="champ-libelle">First name</span><span class="saisie moyen faux-choix">Emma</span></div><div class="champ"><span class="champ-libelle">Email</span><span class="saisie moyen faux-choix">emma@example.com</span></div></div>
<div class="choix-carte est-choisie"><input type="checkbox" class="case-boite" tabindex="-1" checked><span class="choix-carte-texte"><b>Add the Page Templates Pack</b><span class="meta">Twelve ready-made pages to start from.</span></span><span class="choix-carte-prix">+$27</span></div>
<div class="recap"><div class="recap-ligne"><span>Launch Workshop</span><span class="chiffre">$97</span></div><div class="recap-ligne"><span>Page Templates Pack</span><span class="chiffre">$27</span></div><div class="recap-ligne recap-total"><span>Today</span><span class="chiffre">$124</span></div></div>
<span class="bouton bouton--large">Pay $124</span></div></div></div>`,

  vente: studio('Sales', `${tete(`${h('Order #17')}${etiquette('Paid')}`, '<span class="titre-l">$321</span>', 'Orders')}
<div class="haut"><div class="rang-x">${avatar('ER')}${texte('Emma Rossi', 'emma.rossi@example.com')}</div><div class="rang-x">${bouton('Refund')}${bouton('Send the receipt again')}</div></div>
${onglets('Items', 'Payments', 'Access')}
<ul class="liste">${[['Launch Workshop', 'Main offer', '$97'], ['Page Templates Pack', 'Order bump', '$27'], ['Offer Review Call', 'Upsell', '$197']].map(([a, b, c]) => `<li>${texte(a, b)}<span class="fort">${c}</span></li>`).join('')}</ul>
${carte(`<div class="recap"><div class="recap-ligne"><span>Paid with Stripe, Dec 12, 04:53 PM</span><span class="chiffre">$321</span></div><div class="recap-ligne recap-total"><span>Total</span><span class="chiffre">$321</span></div></div>`)}`),

  contact: studio('Contacts', `<div class="haut"><div class="rang-x">${avatar('MB', 'taille-l')}<div class="pile" style="gap:2px"><span class="titre-l">Maya Berg</span><span class="meta">maya.berg56@example.com</span></div></div>${bouton('Write to Maya', '')}</div>
<div class="cote"><div class="pile">${onglets('Activity', 'Details', 'Orders', 'Messages')}
<div class="carte"><div class="carte-corps"><textarea class="saisie" tabindex="-1" placeholder="Write a note about this person"></textarea><div class="rang-x droite">${bouton('Add note', '')}</div></div>${[['Email opened', 'The mistake on almost every first offer', 'Nov 17'], ['Offer purchased', 'Creators Club · $39', 'Nov 16'], ['Form submitted', 'Price Your First Offer · Opt-in', 'Nov 13'], ['Contact created', 'Free guide', 'Nov 13']].map(([a, b, c]) => `<div class="lisere">${texte(a, b)}<span class="meta">${c}</span></div>`).join('')}</div></div>
<div class="pile">${carte(`<span class="titre-xs">Tags</span><div class="rang-x">${etiquette('Customer')}${etiquette('Lead')}</div>${bouton(`${ico('plus')}Add a tag`)}`)}${carte(`<span class="titre-xs">Permissions</span><span class="meta">Subscribed to emails</span>${bouton(`${ico('plus')}Add to a sequence`)}`)}${carte('<span class="titre-xs">Origin</span><div class="recap"><div class="recap-ligne"><span class="meta">Added</span><span>Nov 13</span></div><div class="recap-ligne"><span class="meta">From</span><span>Free guide</span></div><div class="recap-ligne"><span class="meta">Source</span><span>youtube</span></div></div>', 't2')}</div></div>`),

  sequence: studio('Emails', `${tete(h('Price your first offer'), '', 'Sequences')}
${onglets('Steps', 'Contacts', 'Settings')}
<ul class="liste">${message(1, 'Your guide is here', 'Right after joining', '28 sent', '57.1% opened', '14.3% clicked')}${message(2, 'The mistake on almost every first offer', '1 day after the previous message, at 09:00', '27 sent', '59.3% opened', '22.2% clicked')}${message(3, 'Want to build it with me?', '2 days after the previous message, at 09:00', '27 sent', '44.4% opened', '14.8% clicked')}${message(4, 'Last day at this price', '3 days after the previous message, at 09:00', '25 sent', '52.0% opened', '16.0% clicked')}</ul>
<div class="rang-x">${bouton(`${ico('plus')}Add an email`)}${bouton(`${ico('plus')}Add a text`)}</div>`),

  automatisation: studio('Automations', `${tete(`${h('Welcome after a sign-up')}${etiquette('On')}`, bouton('Test') + bouton('Turn off'), 'Automations')}
<div class="flux">${noeud('eclair', 'When: Submits any form')}<i class="fil-v"></i>${noeud('courrier', 'Send an email', 'Welcome!')}<i class="fil-v"></i>${noeud('horloge', 'Wait 2 days')}<i class="fil-v"></i>${noeud('partage', 'Opened the email?')}<i class="fil-v"></i>
<div class="branches">${[['Yes', 'Where to start'], ['No', 'Did you see this?']].map(([a, b]) => `<div class="branche"><i class="fil-v"></i>${etiquette(a)}<i class="fil-v"></i>${noeud('courrier', 'Send an email', b)}</div>`).join('')}</div></div>`),

  sms: studio('SMS', `${tete(h('SMS'))}${onglets('Inbox', 'Broadcasts', 'Settings')}
<div class="sms"><ul class="liste"><li aria-selected="true">${avatar('AS')}${texte('Amara Silva', 'Is the template there too?')}</li><li>${avatar('LT')}${texte('Lucas Tanaka', 'Great, thank you!')}</li></ul>
<div class="conversation"><div class="conversation-tete">${avatar('AS')}${texte('Amara Silva', '+1 415 555 0130')}${bouton('Open contact')}</div><div class="fil"><div class="msg msg--moi"><div class="msg-bulle">The replay is ready in your members area.</div><span class="msg-meta">12:53 PM, delivered</span></div><div class="msg"><div class="msg-bulle">Thanks! Is the template there too?</div><span class="msg-meta">01:53 PM</span></div><div class="msg msg--moi"><div class="msg-bulle">Yes, under the last lesson.</div><span class="msg-meta">01:55 PM, delivered</span></div></div><div class="composeur"><span class="saisie moyen faux-choix discret">Text Amara</span>${bouton('Send', '')}</div></div></div>`),

  affilies: studio('Affiliates', `${tete(h('Affiliates'), bouton(`${ico('plus')}Add an affiliate`, ''))}
<div class="haut">${onglets('Affiliates', 'Commissions', 'To pay', 'Paid')}${segment('All', 'All', 'Waiting', 'Active')}</div>
<div class="tableau-cadre"><table class="tableau"><thead><tr><th>Affiliate</th><th>Status</th><th class="nombre">Visits</th><th class="nombre">Contacts</th><th class="nombre">Sales</th><th class="nombre">Earned</th></tr></thead><tbody>${affilie('Sofia Petrov', 'Active', '66', '6', '6', '$122.40')}${affilie('Noah Moreau', 'Active', '43', '2', '2', '$99.90')}${affilie('Amara Silva', 'Active', '20', '4', '4', '$81.60')}${affilie('Priya Patel', 'Active', '18', '3', '1', '$38.80')}${affilie('Lucas Tanaka', 'Active', '12', '1', '1', '$19.40')}${affilie('Liam Haddad', 'Waiting', '0', '0', '0', '–')}${affilie('Julia Novak', 'Waiting', '0', '0', '0', '–')}</tbody></table></div>`),

  formation: espace('Courses', `<div class="haut"><div class="pile" style="gap:9px"><span class="titre-l">Launch your offer</span><span class="texte-m discret">The program to launch a profitable offer in 30 days.</span><div><div class="progression plein"><i style="width:38%"></i></div><div class="axe-x meta" style="margin-top:6px"><span>3 / 8 lessons completed</span><span>38%</span></div></div><div class="rang-x"><span class="bouton">Continue ${ico('fleche')}</span></div></div><div class="vignette-cours"><span class="titre-s">Launch your offer</span></div></div>
<span class="surtitre discret">Getting started</span><ul class="liste">${lecon(1, 'Welcome to the program')}${lecon(2, 'Find your idea in 48 hours')}${lecon(3, 'Validate before you build')}</ul>
<span class="surtitre discret">Selling</span><ul class="liste">${lecon(4, 'Write your offer')}${lecon(5, 'Set your price')}</ul>`),

  abonnements: studio('Sales', `${tete(h('Sales'))}<div class="haut">${onglets('Orders', '*Subscriptions', 'Payments')}${segment('All', 'All', 'Active', 'Trial', 'Ended')}</div>
<ul class="liste">${[['Ingrid Lindqvist', 'Jan 18'], ['Julia Novak', 'Jan 14'], ['Priya Patel', 'Jan 9'], ['Aisha Haddad', 'Jan 6'], ['Maya Berg', 'Jan 17'], ['Emma Rossi', 'Jan 25'], ['Leila Okafor', 'Jan 17'], ['Sofia Petrov', 'Jan 11']].map(([a, b]) => `<li>${texte('Creators Club', `${a} · next payment ${b}`)}<span class="rang-x"><span class="optionnel">${etiquette('Active')}</span><span class="fort">$39</span><span class="meta optionnel">every month</span>${bouton('End')}</span></li>`).join('')}</ul>`),

  connexion: `<div class="corps"><div class="carte caisse connexion"><div class="carte-corps"><span class="marque"><span class="marque-signe">${ico('eclair')}</span>Demo</span><span class="titre-l">Log in</span><span class="texte-m discret">No password needed: we’ll email you a link.</span>
<div class="mot">If an account exists for <b>lea@example.com</b>, we just sent it an email. Click its button, or enter its 6-digit code here.</div>
<div class="champ"><span class="champ-libelle">Code from the email</span><span class="saisie code">418027</span></div><span class="bouton bouton--large">Log in</span>
<div class="haut"><span class="meta">Resend email</span><span class="meta">Use another address</span></div></div></div></div>`,

  communaute: espace('Community', `<div class="fil-c"><div class="pile"><div class="pastilles">${['Chat', 'All', 'Announcements', 'Introductions', 'Wins', 'Questions'].map((x, i) => `<button class="etiquette" tabindex="-1" aria-pressed="${i === 1}">${x}</button>`).join('')}</div>
${carte(`<div class="post"><div><div class="rang-x">${avatar('AM')}${texte('Alex Morgan', '2 h ago · Creator · Announcements')}${etiquette('Pinned')}</div><span class="titre-s">Live Q&amp;A this Thursday at 7 pm</span><span class="meta">Bring your questions on pricing and your first sales.</span></div><div class="affiche">LIVE<br>Q&amp;A</div></div><div class="reactions"><span>${ico('pouce')}8</span><span>${ico('message')}3</span></div>`)}
${carte(`<div class="rang-x">${avatar('AD')}${texte('Arthur Durand', '28 min ago · Questions')}</div><span class="titre-s">What should the next bonus module cover?</span>${vote('Facebook ads', 50)}${vote('Email sequences', 33)}${vote('Sales calls', 17)}<div class="reactions"><span>${ico('pouce')}5</span><span>${ico('message')}2</span></div>`)}</div>
${carte('<span class="titre-s">Launch your offer</span><div class="compte"><span class="meta"><b>18</b>Members</span><span class="meta"><b>4</b>Online</span><span class="meta"><b>1</b>Creator</span></div><span class="bouton taille-s">Invite</span>', 't2')}</div>`),

  classement: espace('Leaderboard', `${carte(`<div class="niveaux"><div class="moi">${avatar('AM', 'taille-xl')}<span class="titre-s">Alex Morgan</span><span class="meta">Level 2, 12 points to level 3</span></div>${niveau(1, '88.9%')}${niveau(2, '11.1%')}${[3, 4, 5, 6, 7, 8, 9].map((n) => niveau(n)).join('')}</div>`)}
<div class="trois">${podium('Last 7 days', ['Arthur Durand', '+6'], ['Emma Leroy', '+2'], ['Paul Petit', '+2'], ['Camille Leroy', '+1'], ['Hugo Leroy', '+1'], ['Gabriel Petit', '+1'])}${podium('Last 30 days', ['Arthur Durand', '+6'], ['Emma Leroy', '+4'], ['Adam Durand', '+4'], ['Hugo Leroy', '+1'], ['Paul Petit', '+1'], ['Camille Leroy', '+1'])}${podium('All time', ['Emma Leroy', '13'], ['Arthur Durand', '6'], ['Adam Durand', '4'], ['Gabriel Petit', '3'], ['Paul Petit', '3'], ['Hugo Leroy', '2'])}</div>`),
};

// Un écran vit dans son propre arbre : le style de la page n'y entre pas, le sien n'en sort pas. Il s'affiche sans JavaScript.
export const ecran = (nom, alt = '') => `<div class="ecran"><div class="vivant" data-ecran="${nom}"${alt ? ` role="img" aria-label="${alt}"` : ' aria-hidden="true"'} inert><template shadowrootmode="open"><link rel="stylesheet" href="/designs/openfunnel.css"><div class="e">${ECRANS[nom]}</div></template></div></div>`;

// Le choix du design, au-dessus des écrans.
export const choixDesign = () => DESIGNS.map((d, i) => `<button type="button" data-design="${d.id}"${d.sombre ? ' data-sombre' : ''}${d.polices ? ` data-polices="${d.polices.replace(/&/g, '&amp;')}"` : ''} aria-pressed="${!i}"><i style="background:linear-gradient(135deg,${d.fond} 50%,${d.action} 50%)"></i>${d.nom}</button>`).join('');
