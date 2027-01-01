// Le chat de la Communauté : aucune adresse e-mail ne part vers le navigateur, la version change à chaque écriture, emoji
// ou suppression, et une réponse ne montre jamais un message supprimé. Base en mémoire.
import test from 'node:test';
import assert from 'node:assert/strict';
import { q, appliquerSchema } from '../src/lib/db';
import { lireChat, marquerChatLu, nonLusChat, versionChat } from '../src/lib/chat';

const membre = async (nom: string) => (await q<{ id: string }>(`insert into users (email, name, prenom, unsubscribe_token) values ($1,$2,$2,$1) returning id`, [`${nom.toLowerCase()}@chat.example`, nom]))[0].id;
const u = (id: string, admin = false) => ({ id, admin }) as never;
// La base d'essai compte en millisecondes : deux écritures trop proches auraient la même heure.
const instant = () => new Promise((ok) => setTimeout(ok, 5));

test('Chat : qui voit quoi, non lus, version', async () => {
  await appliquerSchema(); await appliquerSchema();
  const [ana, bob] = [await membre('Ana'), await membre('Bob')];
  const v0 = await versionChat();
  await instant();
  const [m] = await q<{ id: string }>(`insert into chat_messages (user_id, corps) values ($1,'Hello') returning id`, [ana]);
  await instant();
  await q(`insert into chat_messages (user_id, corps) values ($1,'Again')`, [ana]);
  const v1 = await versionChat();
  assert.notEqual(v0, v1);
  const vus = async (id: string) => (await lireChat(u(id))).messages.map((x) => x.corps);
  assert.deepEqual(await vus(bob), ['Hello', 'Again']);
  assert.ok(!JSON.stringify(await lireChat(u(bob, true))).includes('chat.example'));
  assert.deepEqual((await lireChat(u(bob))).messages.map((x) => x.effacable), [false, false]);
  assert.deepEqual((await lireChat(u(ana))).messages.map((x) => x.effacable), [true, true]);
  assert.deepEqual((await lireChat(u(bob, true))).messages.map((x) => x.effacable), [true, true]);
  assert.equal((await lireChat(u(bob), 1)).reste, true);
  assert.deepEqual([await nonLusChat(u(bob)), await nonLusChat(u(ana))], [2, 0]);
  await marquerChatLu(bob);
  assert.equal(await nonLusChat(u(bob)), 0);
  await instant();
  await q(`update chat_messages set deleted_at = now(), maj_at = now() where id = $1`, [m.id]);
  assert.notEqual(await versionChat(), v1);
  assert.deepEqual(await vus(ana), ['Again']);
});

test('Chat : répondre et poser un emoji', async () => {
  await appliquerSchema();
  const [lea, tom] = [await membre('Lea'), await membre('Tom')];
  const [m] = await q<{ id: string }>(`insert into chat_messages (user_id, corps) values ($1,'Question') returning id`, [lea]);
  await q(`insert into chat_messages (user_id, corps, reponse_a, created_at) values ($1,'Answer', $2, now() + interval '1 second')`, [tom, m.id]);
  const poser = (qui: string, emoji: string) => q(`insert into chat_reactions (message_id, user_id, emoji) values ($1,$2,$3) on conflict (message_id, user_id) do update set emoji = excluded.emoji`, [m.id, qui, emoji]);
  await poser(lea, '🔥'); await poser(tom, '👍'); await poser(tom, '🔥');
  let [question, rep] = (await lireChat(u(tom))).messages.slice(-2);
  assert.deepEqual(question.reactions, [{ emoji: '🔥', n: 2, moi: true }]);
  assert.deepEqual(rep.reponse, { id: m.id, nom: 'Lea', corps: 'Question' });
  assert.deepEqual(rep.reactions, []);
  await q(`update chat_messages set deleted_at = now() where id = $1`, [m.id]);
  rep = (await lireChat(u(tom))).messages.at(-1)!;
  assert.deepEqual(rep.reponse, { id: m.id, nom: null, corps: null });
  // Un membre effacé emporte ses messages ; la réponse qu'on lui avait faite reste.
  await q(`delete from users where id = $1`, [lea]);
  rep = (await lireChat(u(tom))).messages.at(-1)!;
  assert.deepEqual([rep.corps, rep.reponse], ['Answer', null]);
});
