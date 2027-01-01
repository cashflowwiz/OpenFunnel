---
name: Security
order: 14
title: Security: what protects your site and buyers | OpenFunnel
h1: Six levels of security, from the card to the server.
description: How OpenFunnel protects your business: cards that never reach your site, login without a password, encrypted keys, and a database that belongs to you alone.
updated: 2026-12-30
image: connexion.webp
alt: The login page of an OpenFunnel site, asking for the six-digit code sent by email
---

Your site holds your customers' details, your courses and the keys to your payment account. Here is what protects them, level by level, and what stays up to you.

> - **Card numbers never reach your site.** Stripe, Whop or SquidLane takes them.
> - **There's no password to steal.** People log in with a code sent by email.
> - **Each person sees only what's theirs**, and your server checks it every time.
> - **Your keys are encrypted**, and your database belongs to you alone.

## Level 1: payments

Buyers type their card on the page of Stripe or SquidLane, or in Whop's form. Your site never sees the number. For renewals and one-click offers, it keeps a reference that only works with your own account.

- **Nobody can change a price.** For every order, your server works out the offer, the discount and the total again.
- **Nobody can fake a payment.** Messages from Stripe, Whop and SquidLane are signed, and your site asks them directly before it opens a course.
- **Nobody pays twice by mistake.** A double click, or the same message sent twice, counts once.

## Level 2: logging in

There's no password to guess, reuse or lose. People type their email address and receive a link and a six-digit code.

- **The code works once, for 15 minutes.** It stops after five wrong tries, and an address gets ten tries a day. The link in the welcome email works once too, for three days.
- **The login page gives nobody away.** Every address gets the same answer, known or not.
- **Sessions end on their own**, after 30 days for a member and 7 days for an administrator. One button logs you out of every device.
- **A new site waits for you.** Nobody can claim it without the setup code you get at launch.

## Level 3: who sees what

On every page and for every action, your server checks who is asking.

- **Courses.** A locked lesson sends only its title. There's no hidden video or text to dig out of the page.
- **Administration.** Its pages open for administrators only. To a member, they answer "not found".
- **Members.** They never see each other's email address. A post with a link, a video or a file waits for your approval, and comments can't contain links.
- **AI apps.** If you turn on MCP, a member can let an app read their courses, and nothing else. It loses access when they do, and you can cut it for one member or for everyone.
- **Affiliates.** They see their sales and their commissions, not who bought.

## Level 4: your keys

The keys you paste, from Stripe, Whop, SquidLane, Twilio or systeme.io, are encrypted before they're saved.

- **What opens them isn't in the database.** It stays in your server's settings, so a stolen copy of the database can't read your keys.
- **They're never shown again**, not even to you. The screen only says that a key is in place.
- **A limited key is enough.** Stripe lets you create one with only the rights it needs. The [setup guide](https://github.com/goulagglobal/OpenFunnel#6-connect-your-services) lists them.

## Level 5: attacks on your pages

Your pages travel encrypted (HTTPS), and the usual attacks each meet an obstacle.

- **Code slipped into a page doesn't run.** The browser only runs scripts that carry a mark drawn at random for each visit.
- **Text stays text.** What visitors and members write is never treated as code, and the files they send can't run anything.
- **Nobody can wrap your site in theirs** to trick people into clicking.
- **Robots are held back.** There's a limit on tries for logins, sign-up forms, orders, discount codes, comments and messages.
- **Ad tags stay off sensitive pages.** Google, Meta and TikTok tags don't load on the login, invitation and unsubscribe pages, whose addresses can hold a private link. They do load in the members area.

## Level 6: your own hosting

OpenFunnel isn't a shared service. Your site runs on your own account, with its own database.

- **No other business is in it.** A break-in somewhere else doesn't touch your customers.
- **We can't get in.** There's no OpenFunnel account, and your site sends us nothing.
- **Anyone can check.** The [code is public](https://github.com/goulagglobal/OpenFunnel), along with the automatic tests for payments and access.

## What stays up to you

- **Your mailbox.** Whoever reads your email can log in to your site. Turn on two-step verification for your mailbox, and for your hosting account.
- **Your setup code.** Until your site can send emails, that code and your address log you in as the administrator. Keep it to yourself.
- **Updates.** A fix reaches your site when you update it, from [the launch page](/launch#update). Your content and your members stay.
- **Backups.** ExtraOrbital makes them on its paid plan, not on the free one. On your own server, you set them up.
- **Your team.** Every administrator can change everything, so only add people you trust.

## What it doesn't do yet

- **Roles for your team**, with only some of the rights.
- **A second step at login**, such as an authenticator app.
- **A cookie banner** for your ad tags.
- **An outside audit.** No firm has checked the code, and it holds no certification.

## Questions

### What would a thief find in a copy of my database?

Names, contact details, orders, messages and the text of your courses. No card numbers, no passwords, and no way to read your keys.

### Is open source software less safe?

Anyone can read the code: those who look for flaws, and those who fix them. What matters is running the latest version, so update your site when one comes out. The [list of updates](/#updates) says what changed.

### Does it help with GDPR?

It keeps proof of each consent, puts an unsubscribe link in your emails, exports your contacts, and lets you erase a contact who asks. A member's account can't be erased from the screens yet. Your privacy policy is yours to write, and you ask for consent yourself if you use ad tags.

### What does the launch page do with my ExtraOrbital account?

It creates your site or updates it, and nothing else. The access you give lasts an hour at most. We don't keep it: it stays encrypted in your own browser, and it's erased as soon as your site is online.
