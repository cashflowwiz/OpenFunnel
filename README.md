# OpenFunnel

An open-source, self-hosted platform to market and sell online: funnels, checkout with order bumps and one-click
upsells, contacts, email broadcasts and sequences, SMS, automations, affiliates, and a members area for your courses
and community. One app, one database, your own Stripe or Whop account, no fee added on
your sales.

**[Launch with EO](https://openfunnel.org/launch)** · **[See the page and the screens](https://openfunnel.org)** · **[Try the demo funnel](https://openfunnel.org/f/launch-workshop)** · **[What's new](CHANGELOG.md)**

![The page editor, with a sales page open](site/img/editeur.webp)

**[English](#english)** · **[Français](#français)**

---

## English

### Mission

I'm ultra bullish on info products. I think info and coaching are going to explode with AI.

I owe this industry a huge amount. Making OpenFunnel, and giving it away free to everyone, is my way of giving back.

**Arnaud Labossière**, who makes OpenFunnel. Co-founder of [Whoscale](https://whoscale.io), contributor to
[ExtraOrbital](https://extraorbital.dev) and [IDEAS](https://ideas.xyz).

### What you get

| Module | What it does |
| --- | --- |
| **Funnels** | Pages linked in order: opt-in, sales page, checkout, upsell, downsell, thank you. Drag-and-drop editor with sections, columns, video, countdown, testimonials, questions, pricing; drafts, version history, phone preview; visitors, sign-ups and sales for each step; an offer that closes for each visitor after a set time |
| **Offers** | One-off prices, subscriptions, payment plans, free trials, setup fees, coupons, sales limit, shipped products; what each offer opens: courses, files, tags, email sequences |
| **Checkout** | Choice of price, order bumps, discount code, one-click upsell and downsell on the card just used, a single receipt, a page where buyers change their card or end their subscription |
| **Sales** | Orders, full or partial refunds (access and commissions follow), subscriptions, failed payments, disputes, CSV export |
| **Contacts** | One record per person, members included, with their whole history; tags, custom fields, notes, search, CSV import |
| **Emails** | Broadcasts to everyone or to some tags, now or later; sequences with delays, sending days and hours; opens, clicks, one-click unsubscribe; emails that stop when the person buys |
| **SMS** (Twilio) | Broadcasts, messages in sequences and automations, a two-way inbox, STOP and START handled, sending hours by country |
| **Automations** | A trigger, then emails, texts, tags, waits, conditions, goals, course access, calls to other tools; four templates to start from |
| **Affiliates** | A link for each affiliate, commission by percentage or amount, on renewals too, held for a set number of days, lowered when you refund; a space where affiliates follow their sales |
| **Courses** | Courses, sections, lessons, progress, comments, announcements, community with polls, attachments and a live chat, points and leaderboard, private messages, invitation links, MCP for the members' AI apps |
| **Members' sales page** | The home page for visitors: title, video, images, member count, the creator, price and button, set in *Courses › Settings › Sales page* |
| **Webhooks** | Any event sent to another tool, signed, retried for 15 hours |
| **Move from systeme.io** | Paste your account's key: contacts with their tags and fields, courses with their students, communities with their members, products, prices and coupon codes, funnels with their pages, emails and rules come over, after a preview. Nothing changes in systeme.io |

How the pieces fit: everything a person does (signs up, buys, opens an email, finishes a lesson) is written as an event
on their record, and sequences, automations, affiliates and webhooks all react to the same events.

**Start with what you need.** At setup, choose *Courses and community* or *Everything*, and change your mind whenever you
like in *Settings › Tools*. The members area alone has its own, lighter admin; the day you turn everything on, your members
are added to your contacts. Nothing is deleted either way.

Stack: Next.js 16 (App Router), React 19, Postgres. The interface is in English; code and comments are in French.

### 1. Try it on your computer (5 minutes)

Requirements: Node.js 20.9 or later.

```bash
npm install
npm run db:seed
npm run dev
```

The second line is optional: it fills the site with demo data (64 contacts, two funnels, orders, emails, courses).

Open http://localhost:3210. A built-in database (PGlite, stored in `.data/`) is created on the spot: nothing else to
install. With the demo data, log in as `admin@example.com`. Without it, the first visit opens the setup (see 2).

Locally nothing is really sent or charged: emails are written as files in `.outbox/` (the login code is in the subject
line), and the checkout offers test cards.

Then follow the whole path once: open *Funnels › Launch Workshop › View funnel*, buy with the "Accepted" test card,
answer the upsell, and look at the order, the contact and the receipt.

### 2. First run

The first visit opens `/installation`, in four steps:

1. **Account**: your email, the setup code (the launch page fills it in; locally, the terminal prints it: `ABCD-EFGH`), then
   your name. You become the administrator.
2. **Brand**: name, logo, colour, support email, footer links.
3. **What to start with**: courses and community, or everything; and two sample courses if you want them.
4. **Payment**: connect Stripe or Whop now, or later.

You then land on the dashboard, where *Get started* lists what is left to set (with courses and community alone, on the
admin of the members area).

Keep the setup code: online, it logs you back in until the site has an email service, then it opens nothing. If it is
lost: locally, restart `npm run dev`; online, read the server log, or set `SETUP_TOKEN` (8 characters or more) and restart.

### 3. Put it online with ExtraOrbital (recommended)

[ExtraOrbital](https://extraorbital.dev) hosts the site, its Postgres database and its e-mail sending,
and fills most settings by itself from `.env.example`.

**From your browser.** Open **[openfunnel.org/launch](https://openfunnel.org/launch)**, name your site and allow access to your
ExtraOrbital account. About a minute later, the page gives you its address and its setup code, and opens the first run. No
terminal, nothing to install. The *Update a site* tab puts the latest version on a site launched there: your content, your
members and your settings stay. The access you give lasts an hour at most, is used for nothing else and is never kept
([its code](site/launch)). With several teams on ExtraOrbital, the site goes into your default one.

**From a terminal**, in this folder:

```bash
npx extraorbital add neon
npx extraorbital deploy
npx extraorbital logs --prod
```

The first line adds a Postgres database to the project. The second builds the site, puts it online and prints its address;
`npm run deploy` does the same. The third shows the server log, where the setup code is. Then open the printed address: it
starts the first run.

What ExtraOrbital fills for you, at every deploy:
- `SITE_URL`: the site's address (your own domain once it is live);
- `REGLAGES_CLE`: a random encryption key, created once and kept;
- `ADMIN_EMAILS`: the e-mail of the account that deploys;
- `POSTGRES_URL`: from the `neon` database.

**Your own domain and e-mails.** Login codes must be e-mailed, so the site needs a sending domain. In your browser: open
your project on ExtraOrbital, connect or buy a domain in its *Domains* tab and make it the primary one, then choose
*Update a site* on the launch page. From a terminal, look at the names still free and their prices:

```bash
npx extraorbital domains check myacademy
```

Buy the one you want, or connect a domain you already own with `npx extraorbital domains attach courses.example.com --wait`:

```bash
npx extraorbital domains buy myacademy.com
```

Then deploy once more, so the site picks up the domain. `npx extraorbital emails` tells you where your sending stands.

```bash
npx extraorbital deploy
```

With a domain, `SES_API_URL`, `SES_API_KEY` and `SES_FROM_DOMAIN` are set for you: e-mails leave from
`connexion@e.myacademy.com` under your brand name, and mail sent to `@myacademy.com` is forwarded to you.

Before deploying, `npx extraorbital deploy --check` lists any variable production would still lack.
`npx extraorbital deployments` lists versions and `npx extraorbital rollback` goes back one.

### 4. Other hosts

#### Docker (your own server)

```bash
cp .env.example .env
```

In `.env`, fill `SITE_URL`, `REGLAGES_CLE`, `MAIL_FROM` and an email service. Then start the site on port 3000, with its
Postgres database:

```bash
docker compose up -d
```

The setup code is in its log:

```bash
docker compose logs app | grep -i installation
```

Set `POSTGRES_PASSWORD` in your shell or in `.env`. Put a reverse proxy with HTTPS (Caddy, Nginx, Traefik) in front of
port 3000: login cookies are HTTPS-only.

#### Vercel

1. Create a Postgres database (Neon, Supabase…).
2. Import the project and set the variables of `.env.example`, replacing every `{…}` template with a real value:
   `SITE_URL`, `POSTGRES_URL` or `DATABASE_URL`, `REGLAGES_CLE` (`openssl rand -hex 32`), `MAIL_FROM` with
   `RESEND_API_KEY` or your own SES keys, and `CRON_SECRET`.
3. On Vercel's free plan, delete `vercel.json`: it asks for a call every minute (see 5), which that plan refuses.
4. Deploy, then read the setup code in the function logs (or set `SETUP_TOKEN` beforehand).

### 5. The background runner

Sequences, scheduled broadcasts, automation waits, subscription follow-ups and the import from systeme.io run as background
jobs.

- **A server that stays up** (Docker, `npm start`): the app runs them by itself every 10 seconds. Nothing to set.
- **ExtraOrbital**: `CRON_SECRET` and the call every minute are set for you at each deploy.
- **Another host that puts the app to sleep** (Vercel and other serverless hosts): set `CRON_SECRET`, and have a scheduler call
  `https://your-site/api/cron` every minute with the header `Authorization: Bearer <CRON_SECRET>`. `vercel.json`
  already asks Vercel for it, on a paid plan.

Without one of them, nothing scheduled leaves, and an import only goes on while its page is open. With courses and community
alone and nothing waiting, these calls only look at the database once an hour, so a database that sleeps between two visits
is left asleep.

### 6. Connect your services

#### Stripe (funnels, offers, subscriptions)

1. Developers › API keys: create a **restricted key** with write access to Checkout Sessions, PaymentIntents, Charges and
   Refunds, Customers, Customer portal, Products, Subscriptions and Invoices, and paste it in *Sales › Payments › Stripe*.
2. Developers › Webhooks › Add destination: the address shown there (`https://your-site/api/paiements/stripe`), with
   `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `checkout.session.expired`,
   `customer.subscription.created`, `customer.subscription.updated`, `customer.subscription.deleted`, `invoice.paid`,
   `invoice.payment_failed`, `charge.refunded`, `charge.dispute.created`, `charge.dispute.closed`.
   Paste its signing secret (`whsec_…`).
3. *Sales › Payments › Settings*: choose Stripe as the payment method, the default currency, and how long a buyer can
   accept a one-click offer.

Prices live here, not in Stripe: there is nothing to create in your Stripe catalogue. Until Stripe is connected, or with a
test key, online orders can only be placed by a logged-in administrator, so a test card never opens a free access.

#### Whop (funnels, offers, subscriptions)

Whop can take the payments of your funnels instead of Stripe: order form with bumps, one-click offers, subscriptions,
payment plans, free trials, card changes and refunds. Buyers pay on your site, in Whop's card form.

1. Developer › API keys: create a company key with the permissions listed in *Sales › Payments › Whop*, and paste it there.
2. Developer › Webhooks (API v1): the address shown there (`https://your-site/api/paiements/whop`), with the events listed
   under it. Paste its secret.
3. *Sales › Payments › Settings*: choose Whop.
4. Apple Pay and Google Pay: [register your domain at Whop](https://docs.whop.com/payments/apple-pay.md).

Nothing to create in Whop: prices live here. Renewals and payment plans are charged by this app on the saved card, so the
scheduled tasks of step 5 must run. A key from [sandbox.whop.com](https://sandbox.whop.com) is a test key: only a logged-in
administrator can order with it. The sandbox does not offer Apple Pay or Google Pay.

#### SquidLane (one-time payments)

SquidLane can take the one-time payments of your funnels: order form with bumps, discount codes, one-click offers and
refunds. Buyers pay on SquidLane's page. Subscriptions, free trials and payment plans need Stripe or Whop: with SquidLane,
the checkout refuses them.

1. In SquidLane, Settings › API Tokens: create a token with **Full access**. Paste it in *Sales › Payments › SquidLane*.
2. Create one **flexible** offer in SquidLane and paste its ID (`offr_…`) in the same place. Every funnel payment goes through
   it, at the price set here.
3. Account Settings › Webhooks: the address `https://your-site/api/paiements/squidlane`, with the event `order.updated`.
   Paste its secret.
4. *Sales › Payments › Settings*: choose SquidLane.

Prices are in EUR, USD or GBP, from 3.00 to 50,000. A one-click offer goes through SquidLane's page with the card just used, in
the same browser and within two hours; the bank may ask for a confirmation, and otherwise the buyer types their card again.
SquidLane has no test mode: every order is a real payment. A new SquidLane account may need its support to open card payments.

#### Email

| Service | Variables |
| --- | --- |
| ExtraOrbital | set for you once a domain is attached |
| Resend | `MAIL_FROM`, `RESEND_API_KEY` |
| Amazon SES | `MAIL_FROM`, `SES_REGION`, `SES_ACCESS_KEY_ID`, `SES_SECRET_ACCESS_KEY` |

Then fill in *Settings › Sender*: the name and address your emails leave with, and your postal address, which the law
requires at the bottom of marketing emails. Marketing emails do not leave without it.

#### SMS with Twilio

1. *SMS › Settings › Twilio account*: paste the Account SID and the Auth Token.
2. *Sender*: your Twilio number, a name, or a Messaging Service.
3. *Replies*: copy the address into your number's "A message comes in" setting at Twilio, with HTTP POST.
4. *Sending hours*: marketing texts only leave within these hours, at the recipient's local time.

A contact only receives marketing texts after agreeing to them. In the United States, Twilio also asks you to register
your brand and campaign (A2P 10DLC) before sending.

#### Payments taken outside your funnels

To open a course when someone pays outside your funnels, with Whop or a Stripe Payment Link:

1. Whop: Developer › Webhooks (API v1), the address `https://your-site/api/paiements/whop`, events `membership.activated`,
   `membership.updated`, `membership.deactivated`, `payment.succeeded`, `refund.created`, `refund.updated`. Paste its
   secret in *Courses › Integrations › Payments*. If Whop already takes your funnel payments, it is the same webhook.
2. In each course, enter the product or plan reference of your payment provider.
3. SquidLane: the webhook described above, and the product (`prod_…`) or offer (`offr_…`) ID in the course. Subscriptions sold on
   SquidLane open and close the course too. The API token is optional here.
4. To try Whop's checkout on the members' sales page without real money: use an account on sandbox.whop.com and set
   `WHOP_SANDBOX=1`.

These payments show in *Courses › Outside sales*; funnel orders are in *Sales*.

A subscriber who cancels, or whose subscription the provider ends before term, keeps access until the last day of the period
they paid for; it then closes by itself. Only a full refund closes it at once.

#### Access without a payment

- **One person**: *Courses › Members › Give access* opens one course or the whole area to any email address.
- **A link to share**: *Courses › Invites*. You choose what it opens (every course, the ones you publish later included, or just
  one; the community comes with it), for how long (unlimited, 7, 14, 30 or 90 days, or a year), for how many people, and until
  when the link works.

A link never gives administrator rights and never counts as revenue. It logs nobody in by itself: the person types their email,
confirms it with the usual code, and only then gets access. *Stop link* stops new entries; *Stop and remove access* also closes
the access it gave.

With courses and community alone, the menu called *Courses* here is called *Admin*.

#### Lesson videos

Paste a YouTube, Vimeo, Wistia, Loom, Bunny Stream, Dailymotion, Google Drive, Cloudflare Stream or Mux link, or the address of a
video file (.mp4, .webm, .mov). Where your video host allows it, restrict embedding to your domain.

#### Coming from systeme.io

1. In systeme.io, in your profile settings, create an API key, not an MCP key, under *MCP & API keys*.
2. *Settings › Connections › systeme.io*: paste it and choose what to bring over. With courses and community alone, it's in
   *Admin › Integrations › systeme.io*, for your courses and the people who have access to them.
3. Look at what was found, then confirm. It runs in the background (see 5), at the speed systeme.io allows for your plan.

The key is only used to read. Pages are read at their public address, so they have to be online. Courses and pages arrive
offline, automations turned off, and importing again adds nothing twice. There is one community here, and any course opens it:
each community you had there becomes a course without lessons, which lets its members in.

Once `SITE_URL` is the domain you had there, the links to your old pages open the new ones. The page at the root of the domain
opens there again too, unless you turn on the members' sales page.

systeme.io doesn't share the video and the text of lessons. The import leaves out students' progress, quizzes, assignments,
certificates, past orders, running subscriptions, workflows, websites, community posts, lesson comments, blog articles,
affiliates, bookings, sales pipelines, helpdesk messages, statistics and connections with other tools.
[What comes over, item by item](https://openfunnel.org/compare/systeme-io).

#### Other tools

*Automations › Webhooks* sends the events you choose to an address. Each call carries the headers `webhook-id`,
`webhook-timestamp` and `webhook-signature` of the [Standard Webhooks](https://www.standardwebhooks.com) convention.

### 7. Before you take real money

The purchase path, renewals, refunds, disputes, SMS, emails and the import from systeme.io are covered by automated tests, but
against **simulated** services (Stripe, Whop, SquidLane, Twilio, email, systeme.io). Before opening to the public, do one full run on
your own accounts: a purchase with a Stripe test key or a Whop sandbox key, an upsell, a refund, a subscription and a payment
plan (a Stripe test clock shows its last payment), one broadcast to yourself, one text and its reply.

Not handled yet: bounces and spam complaints are not read back from the email service (unsubscribe those contacts by
hand), and there is no tax calculation, calendar or booking.

### 8. Security

The same in plain words, with what stays up to you: [six levels of security](https://openfunnel.org/features/security).

- **No password.** Login by a 6-digit code or a link, single use, valid 15 minutes (three days for the link of the
  welcome email), stored as a hash, with limits on tries and the same answer whether the address has an account or not.
  Sessions are stored in the database, in a `__Host-` httpOnly cookie. While a site has no email service, its administrator,
  and nobody else, logs in with the setup code.
- **The first run is protected** by the setup code, so nobody can claim a fresh site before you.
- **Payments**: prices, discounts and rights are read again in the database at every order; every webhook is signed and
  checked on its raw body; a double click or a replayed event never charges twice. Cards never touch your server.
- **Secrets pasted in the admin** are encrypted (AES-256-GCM) with `REGLAGES_CLE`. Keep that key safe and never change it.
- **The MCP is off** until you turn it on in *Courses › Integrations › MCP*. It then reads the published lessons a member can
  open, and nothing else. Members approve each app on your site (OAuth, PKCE); tokens are stored as hashes, last an hour and
  can't be renewed after 60 days without use; access is read again in the database at every question, within daily limits.
- Parameterised SQL, Markdown without raw HTML, a nonce-based Content Security Policy, pages that cannot be framed.

### 9. Development

```bash
npm run typecheck
npm test
npm run test:pilote
npm run build
```

In order: TypeScript, the tests on an in-memory database, the same tests through the real Postgres driver, the production
build. `npm run db:seed` fills your local database with demo data.

| Where | What |
| --- | --- |
| `src/app/studio` | The admin: one folder per module |
| `src/app/admin`, `src/app/(membre)` | Course admin, members area |
| `src/app/f`, `src/app/paiement` | Public funnel pages, payment pages |
| `src/lib/studio` | The rules of each module; `evenements.ts` is the event journal, `taches.ts` the background jobs |
| `db/*.sql` | The schema, applied at start-up when it changes; every file can be replayed |
| `src/lib/outils.ts` | What the site opens, chosen at setup or in *Settings › Tools*: courses and community alone, or everything |
| `design-system/` | Colours, type, spacing and the rule of each component |
| `site/` | The public site, online at https://openfunnel.org: the home page, a page per feature (`features/`), a comparison per platform (`compare/`), and `build.mjs`, which puts them together with the updates of `CHANGELOG.md`, in twenty languages (`i18n/`). To add or fix a translation, write in `i18n/<language>/`, then run `node site/traductions.mjs <language>`: it lists what is missing, and what does not say the same as the English page |

Another payment provider: write the object described in `src/lib/studio/ventes/fournisseurs/types.ts`, with `essai.ts`,
`stripe.ts` and `whop.ts` as models.

### 10. Roadmap

What is there, and what is not yet: **done**, **partly** or **to do**.

**Coming soon**
- Ad conversion tracking, each sign-up and each sale reported to your ad accounts: *To do; today, the Google, Meta and TikTok
  tags only count visits.*
- A mobile app for the members area: *To do; today, courses and community open in the phone's browser.*

**Pages and funnels**
- Drag-and-drop editor, drafts, version history, phone preview, duplicate a funnel: *Done.*
- Ready-made funnels for a free guide and for a sale: *Done.* More page templates: *To do.*
- A/B tests between two versions of a page: *To do.*
- An image shown when a page is shared, surveys, audio players: *To do.*
- Evergreen webinars: *To do.*
- A blog: *To do.*
- A different domain for each funnel: *To do; the whole app answers on one address.*
- A funnel page as the home page: *To do; the site's address opens the members area, its sales page, or the page brought over
  from the root of the same domain at systeme.io.*

**Selling**
- Order bumps, one-click upsells and downsells, coupons, trials, subscriptions, payment plans: *Done.*
- Stripe and Whop: *Done.* SquidLane: *Partly; one-time payments, no subscriptions.* PayPal: *To do.*
- Refunds, disputes, failed payments, a page where buyers change their card: *Done.*
- Sales tax and VAT, invoices in your company's name: *To do.*
- A box to accept your terms at checkout: *To do.*
- Shipping fees, and several units in one order: *To do; the checkout asks for the address, and the price you set has to cover the shipping.*

**Emails and texts**
- Broadcasts, sequences, opens and clicks, one-click unsubscribe: *Done.*
- Two-way SMS through Twilio, STOP and sending hours: *Done.*
- Bounces and spam complaints read back from the email service: *To do.*

**Contacts and automations**
- Tags, custom fields, notes, history, CSV import and export: *Done.*
- A systeme.io account brought over with its key: *Done, without the video and the text of lessons, which systeme.io doesn't
  share.* Accounts from other platforms: *To do; contacts come in by CSV.*
- Triggers, waits, conditions, goals, calls to other tools, signed webhooks: *Done.*
- A reminder to people who left the checkout without paying: *To do.*
- Booking calendar, sales pipelines, and a helpdesk: *To do.*

**Courses**
- Courses, progress, comments, announcements, invitation links: *Done.*
- Courses and community alone, everything else turned on later: *Done.*
- Quizzes, assignments and certificates: *To do.*
- Lessons released over time: *To do.*
- Courses read by the members' AI apps, through MCP: *Done; the text of the lessons, not what is said in the videos.*
- Videos sent straight to your site: *To do; you paste a link from your video host.*
- Files to download in a lesson: *Partly: a link in its text.*
- A lesson editor like a document: *To do; today, you write with formatting signs.*
- A search across lessons, and a ready-made reminder to students who stall: *To do.*
- Free sample lessons: *Partly: a lesson marked "Free preview" opens to anyone with an account, not to visitors.*
- A public catalogue, and student reviews: *To do.*
- A course in several languages: *To do.*

**Community**
- Categories, polls, GIFs, attachments, private messages, points, levels and leaderboards: *Done.*
- A live chat, with replies and emojis: *Done.*
- Events with sign-up, a calendar, live calls: *To do.*
- Questions asked on joining, a welcome video, an automatic private message to new members: *To do.*
- Posting unlocked from a given level: *To do.*
- A community anyone can read and only members can post in: *To do.*
- A video shown to someone who cancels: *To do.*

**Affiliates**
- Links, commissions on sales and renewals, hold period, a space for each affiliate, list of payments to make: *Done.*
- Paying affiliates automatically: *To do; you pay them, then mark it as paid.*

**The team**
- Several administrators: *Partly: all with the same rights.*
- The interface in other languages, and pages that read from right to left: *To do.*

**Law and trust**
- A cookie banner: *To do; tracking tags load as soon as you set them.*
- Members who delete their own account or download their data: *To do.*
- A limit on the number of devices for one account: *To do.*

**Compared with four paid platforms** (their own pricing pages and help centers, read on December 19 and 24, 2026; ranges go
from the smallest plan to the largest one). One page each, seven more platforms and the sources: https://openfunnel.org/#compare

|  | OpenFunnel | systeme.io | ClickFunnels | SamCart | HighLevel |
| --- | --- | --- | --- | --- | --- |
| Price per month | Free; you pay your host | Free, then $17 to $97 | $97 to $297, or $5,997 a year | $79 or $199 | $97 to $497 |
| Contacts | Unlimited | 2,000 to unlimited | 10,000 to 400,000 | No limit listed | Unlimited |
| Funnels | Unlimited | 3 to unlimited | Unlimited | Unlimited pages | Yes |
| Order bumps, one-click upsells | Yes | 1 to unlimited | Yes | On the $199 plan | Yes |
| Emails | The price of your email service | Unlimited | 50,000 to 1.2 million a month | Through your email tool | $0.675 per 1,000 |
| Texts | Through your Twilio account | Through your Twilio account | Through your Twilio account | Through other tools | Yes, billed per text |
| Automations | Unlimited | 1 to unlimited | Yes | Through other tools | Yes |
| Affiliate program | Yes | Yes | From the $297 plan | On the $199 plan | Yes |
| Courses | Unlimited | 1 to unlimited | 3 to 20 | Yes | Yes |
| Community | Yes | 1 to unlimited | Yes | Through Circle | Yes |
| Your data | On your account | On their servers | On their servers | On their servers | On their servers |
| Source code | Open, MIT-0 license | Closed | Closed | Closed | Closed |
| Booking calendar | Not yet | 1 to unlimited | Yes | Through Google Calendar or Calendly | Yes |
| A/B tests | Not yet | 1 to unlimited | Yes | On the $199 plan | Yes |
| PayPal | Not yet | Yes | Yes | Yes | Yes |
| Screens in other languages | Not yet | Yes, per site, course and student | Japanese; the checkout, if you retype its words | The checkout only | 12 languages, 11 at the checkout |

### License

MIT-0, see [LICENSE](LICENSE): use it, clone it, change it, sell it, resell it. There are no conditions: you don't even have to
keep the license file. This is an independent project, not affiliated with the services named on this page.

---

## Français

### La mission

Je suis ultra bullish sur l'info. Je pense que l'info et le coaching vont exploser avec l'IA.

Je dois énormément à cette industrie. Fabriquer OpenFunnel et le donner gratuitement à tout le monde, c'est ma manière de
lui rendre ce qu'elle m'a apporté.

**Arnaud Labossière**, qui fabrique OpenFunnel. Cofondateur de [Whoscale](https://whoscale.io), contributeur
d'[ExtraOrbital](https://extraorbital.dev) et d'[IDEAS](https://ideas.xyz).

### Ce que vous obtenez

| Module | Ce qu'il fait |
| --- | --- |
| **Funnels** | Des pages qui s'enchaînent : inscription, page de vente, bon de commande, upsell, downsell, merci. Éditeur en glisser-déposer avec sections, colonnes, vidéo, compte à rebours, témoignages, questions, prix ; brouillons, historique, aperçu téléphone ; visiteurs, inscrits et ventes de chaque étape ; une offre qui se ferme pour chaque visiteur après un délai |
| **Offers** | Paiement unique, abonnement, paiement en plusieurs fois, essai gratuit, frais de départ, codes de réduction, nombre de places, produits à expédier ; ce que l'offre ouvre : formations, fichiers, tags, séquences d'e-mails |
| **Checkout** | Choix du prix, order bumps, code de réduction, upsell et downsell en un clic sur la carte qui vient de servir, un seul reçu, une page où le client change sa carte ou arrête son abonnement |
| **Sales** | Commandes, remboursements complets ou partiels (accès et commissions suivent), abonnements, paiements refusés, litiges, export CSV |
| **Contacts** | Une fiche par personne, membres compris, avec toute son histoire ; tags, champs personnalisés, notes, recherche, import CSV |
| **Emails** | Envois à tous ou à des tags, tout de suite ou plus tard ; séquences avec délais, jours et heures d'envoi ; ouvertures, clics, désinscription en un clic ; arrêt quand la personne achète |
| **SMS** (Twilio) | Envois groupés, messages dans les séquences et les automatisations, boîte de réception, STOP et START gérés, heures d'envoi par pays |
| **Automations** | Un déclencheur, puis e-mails, SMS, tags, attentes, conditions, objectifs, accès aux formations, appels à d'autres outils ; quatre modèles pour commencer |
| **Affiliates** | Un lien par affilié, commission en pourcentage ou en montant, aussi sur les renouvellements, gardée un nombre de jours choisi, baissée en cas de remboursement ; un espace où l'affilié suit ses ventes |
| **Courses** | Formations, sections, leçons, progression, commentaires, annonces, communauté avec sondages, pièces jointes et chat en direct, points et classement, messages privés, liens d'invitation, MCP pour les applications d'IA des membres |
| **Page de vente de l'espace** | L'accueil des visiteurs : titre, vidéo, images, nombre de membres, créateur, prix et bouton, réglée dans *Courses › Settings › Sales page* |
| **Webhooks** | N'importe quel événement envoyé à un autre outil, signé, réessayé pendant 15 heures |
| **Move from systeme.io** | Collez la clé de votre compte : contacts avec leurs tags et leurs champs, formations avec leurs élèves, communautés avec leurs membres, produits, prix et codes de réduction, tunnels avec leurs pages, e-mails et règles arrivent ici, après un aperçu. Rien ne change chez systeme.io |

Comment tout se branche : chaque chose qu'une personne fait (s'inscrire, acheter, ouvrir un e-mail, finir une leçon) s'écrit
comme un événement sur sa fiche ; les séquences, les automatisations, l'affiliation et les webhooks réagissent aux mêmes
événements.

**Commencez par ce qu'il vous faut.** À l'installation, choisissez *Courses and community* (les formations et la communauté)
ou *Everything* (tout), et changez d'avis quand vous voulez dans *Settings › Tools*. L'espace membre seul a sa propre
administration, plus légère ; le jour où vous ouvrez tout, vos membres entrent dans vos contacts. Rien n'est effacé, dans un
sens comme dans l'autre.

Technique : Next.js 16, React 19, Postgres. L'interface est en anglais ; le code et ses commentaires sont en français.

### 1. L'essayer sur son ordinateur (5 minutes)

Il faut Node.js 20.9 ou plus récent.

```bash
npm install
npm run db:seed
npm run dev
```

La deuxième ligne est facultative : elle remplit le site de données de démonstration (64 contacts, deux tunnels, commandes,
e-mails, formations).

Ouvrez http://localhost:3210. Une base intégrée (PGlite, rangée dans `.data/`) se crée toute seule. Avec la démonstration,
connectez-vous avec `admin@example.com`. Sans elle, la première visite ouvre l'installation (voir 2).

En local, rien n'est vraiment envoyé ni débité : les e-mails s'écrivent dans `.outbox/` (le code de connexion est dans
l'objet), et le bon de commande propose des cartes d'essai.

Faites ensuite le parcours entier une fois : *Funnels › Launch Workshop › View funnel*, achetez avec la carte d'essai
« Accepted », répondez à l'upsell, puis regardez la commande, la fiche du contact et le reçu.

### 2. Premier démarrage

La première visite ouvre `/installation`, en quatre étapes :

1. **Compte** : votre e-mail, le code d'installation (la page de lancement le remplit ; en local, le terminal l'affiche :
   `ABCD-EFGH`), puis votre nom. Vous devenez administrateur.
2. **Marque** : nom, logo, couleur, e-mail de support, liens du pied de page.
3. **Point de départ** : les formations et la communauté, ou tout ; et deux formations d'exemple si vous les voulez.
4. **Paiement** : brancher Stripe ou Whop tout de suite, ou plus tard.

Vous arrivez ensuite sur le tableau de bord, où *Get started* liste ce qui reste à régler (avec les formations et la
communauté seules, sur l'administration de l'espace membre).

Gardez le code d'installation : en ligne, il vous reconnecte tant que le site n'a pas de service d'e-mail, puis il n'ouvre
plus rien. Code perdu : en local, relancez `npm run dev` ; en ligne, relisez le journal du serveur, ou posez
`SETUP_TOKEN` (8 caractères ou plus) et redémarrez.

### 3. Mettre en ligne avec ExtraOrbital (recommandé)

[ExtraOrbital](https://extraorbital.dev) héberge le site, sa base Postgres et l'envoi de ses e-mails, et
remplit seul la plupart des réglages à partir de `.env.example`.

**Depuis votre navigateur.** Ouvrez **[openfunnel.org/launch](https://openfunnel.org/launch)**, donnez un nom à votre site et autorisez l'accès à votre
compte ExtraOrbital. Une minute plus tard environ, la page vous donne son adresse et son code d'installation, et ouvre le
premier démarrage. Pas de terminal, rien à installer. L'onglet *Update a site* met la dernière version sur un site lancé
de là : votre contenu, vos membres et vos réglages restent. L'accès donné dure une heure au plus, ne sert à rien d'autre et
n'est jamais gardé ([son code](site/launch)). Avec plusieurs équipes chez ExtraOrbital, le site va dans celle par défaut.

**Depuis un terminal**, dans ce dossier :

```bash
npx extraorbital add neon
npx extraorbital deploy
npx extraorbital logs --prod
```

La première ligne ajoute une base Postgres au projet. La deuxième construit le site, le met en ligne et affiche son
adresse ; `npm run deploy` fait la même chose. La troisième montre le journal du serveur, où se trouve le code
d'installation. Ouvrez ensuite l'adresse affichée : le premier démarrage commence.

Ce qu'ExtraOrbital remplit pour vous, à chaque mise en ligne :
- `SITE_URL` : l'adresse du site (votre domaine dès qu'il est actif) ;
- `REGLAGES_CLE` : une clé de chiffrement tirée au hasard une fois, puis gardée ;
- `ADMIN_EMAILS` : l'e-mail du compte qui déploie ;
- `POSTGRES_URL` : depuis la base `neon`.

**Votre domaine et vos e-mails.** Les codes de connexion partent par e-mail : le site a besoin d'un domaine d'envoi. Dans
votre navigateur : ouvrez votre projet chez ExtraOrbital, reliez ou achetez un domaine dans son onglet *Domains* et faites-en
le domaine principal, puis choisissez *Update a site* sur la page de lancement. Depuis un terminal, regardez les noms encore
libres et leur prix :

```bash
npx extraorbital domains check monecole
```

Achetez celui que vous voulez, ou reliez un domaine que vous avez déjà avec
`npx extraorbital domains attach cours.exemple.fr --wait` :

```bash
npx extraorbital domains buy monecole.fr
```

Mettez ensuite en ligne une fois de plus, pour que le site prenne le domaine. `npx extraorbital emails` dit où en est votre
envoi.

```bash
npx extraorbital deploy
```

Avec un domaine, `SES_API_URL`, `SES_API_KEY` et `SES_FROM_DOMAIN` sont posées pour vous : les e-mails
partent de `connexion@e.monecole.fr` sous le nom de votre marque, et le courrier écrit à `@monecole.fr`
vous est renvoyé.

Avant de mettre en ligne, `npx extraorbital deploy --check` liste les variables qui manqueraient.
`npx extraorbital deployments` liste les versions et `npx extraorbital rollback` revient à la précédente.

### 4. Autres hébergeurs

#### Docker (votre serveur)

```bash
cp .env.example .env
```

Dans `.env`, remplissez `SITE_URL`, `REGLAGES_CLE`, `MAIL_FROM` et un service d'e-mail. Démarrez ensuite le site sur le port
3000, avec sa base Postgres :

```bash
docker compose up -d
```

Le code d'installation est dans son journal :

```bash
docker compose logs app | grep -i installation
```

Posez `POSTGRES_PASSWORD` dans votre terminal ou dans `.env`. Placez devant le port 3000 un proxy en HTTPS (Caddy, Nginx,
Traefik) : les cookies de connexion ne passent qu'en HTTPS.

#### Vercel

1. Créez une base Postgres (Neon, Supabase…).
2. Importez le projet et posez les variables de `.env.example`, en remplaçant chaque modèle `{…}` par une vraie valeur :
   `SITE_URL`, `POSTGRES_URL` ou `DATABASE_URL`, `REGLAGES_CLE` (`openssl rand -hex 32`), `MAIL_FROM` avec
   `RESEND_API_KEY` ou vos propres clés SES, et `CRON_SECRET`.
3. Avec la formule gratuite de Vercel, supprimez `vercel.json` : il demande un appel par minute (voir 5), qu'elle refuse.
4. Déployez, puis lisez le code d'installation dans les journaux des fonctions (ou posez `SETUP_TOKEN` avant).

### 5. Les tâches de fond

Les séquences, les envois programmés, les attentes des automatisations, le suivi des abonnements et la reprise d'un compte
systeme.io sont des tâches de fond.

- **Un serveur qui reste allumé** (Docker, `npm start`) : l'application les lance seule toutes les 10 secondes. Rien à régler.
- **ExtraOrbital** : `CRON_SECRET` et l'appel de chaque minute sont posés pour vous à chaque mise en ligne.
- **Un autre hébergeur qui endort l'application** (Vercel et les autres « serverless ») : posez `CRON_SECRET`, et faites appeler
  `https://votre-site/api/cron` chaque minute avec l'en-tête `Authorization: Bearer <CRON_SECRET>`. `vercel.json` le
  demande déjà à Vercel, avec une formule payante.

Sans l'un d'eux, rien de ce qui est programmé ne part, et une reprise n'avance que tant que sa page est ouverte. Avec les
formations et la communauté seules, et quand rien n'attend, ces appels ne regardent la base qu'une fois par heure : une base
qui s'endort entre deux visites reste endormie.

### 6. Brancher vos services

#### Stripe (tunnels, offres, abonnements)

1. Développeurs › Clés API : créez une **clé restreinte** avec écriture sur Checkout Sessions, PaymentIntents, Charges and
   Refunds, Customers, Customer portal, Products, Subscriptions et Invoices, et collez-la dans *Sales › Payments › Stripe*.
2. Développeurs › Webhooks › Ajouter une destination : l'adresse affichée au même endroit
   (`https://votre-site/api/paiements/stripe`), avec
   `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `checkout.session.expired`,
   `customer.subscription.created`, `customer.subscription.updated`, `customer.subscription.deleted`, `invoice.paid`,
   `invoice.payment_failed`, `charge.refunded`, `charge.dispute.created`, `charge.dispute.closed`.
   Collez son secret de signature (`whsec_…`).
3. *Sales › Payments › Settings* : choisissez Stripe comme moyen de paiement, la devise par défaut, et le temps laissé à
   l'acheteur pour accepter une offre en un clic.

Les prix vivent ici, pas chez Stripe : il n'y a rien à créer dans votre catalogue Stripe. Tant que Stripe n'est pas branché,
ou avec une clé de test, seul un administrateur connecté peut commander en ligne : une carte d'essai n'ouvre jamais un accès
gratuit.

#### Whop (tunnels, offres, abonnements)

Whop peut encaisser les paiements de vos tunnels à la place de Stripe : bon de commande et ses bumps, offres en un clic,
abonnements, paiements en plusieurs fois, essais gratuits, changement de carte et remboursements. L'acheteur paie sur votre
site, dans le formulaire de carte de Whop.

1. Développeur › Clés API : créez une clé d'entreprise avec les permissions listées dans *Sales › Payments › Whop*, et
   collez-la au même endroit.
2. Développeur › Webhooks (API v1) : l'adresse affichée là (`https://votre-site/api/paiements/whop`), avec les événements
   listés dessous. Collez son secret.
3. *Sales › Payments › Settings* : choisissez Whop.
4. Apple Pay et Google Pay : [déclarez votre domaine chez Whop](https://docs.whop.com/payments/apple-pay.md).

Rien à créer chez Whop : les prix vivent ici. Les renouvellements et les paiements en plusieurs fois sont débités par cette
application sur la carte gardée : les tâches programmées de l'étape 5 doivent donc tourner. Une clé de
[sandbox.whop.com](https://sandbox.whop.com) est une clé de test : seul un administrateur connecté peut commander avec elle.
Cet environnement de test ne propose ni Apple Pay ni Google Pay.

#### SquidLane (paiements uniques)

SquidLane peut encaisser les paiements uniques de vos tunnels : bon de commande et ses bumps, codes de réduction, offres en un
clic et remboursements. L'acheteur paie sur la page de SquidLane. Les abonnements, les essais gratuits et les paiements en
plusieurs fois demandent Stripe ou Whop : avec SquidLane, le bon de commande les refuse.

1. Dans SquidLane, Settings › API Tokens : créez un jeton **Full access**. Collez-le dans *Sales › Payments › SquidLane*.
2. Créez une offre **flexible** dans SquidLane et collez son identifiant (`offr_…`) au même endroit. Chaque paiement de vos
   tunnels passe par elle, au prix fixé ici.
3. Account Settings › Webhooks : l'adresse `https://votre-site/api/paiements/squidlane`, avec l'événement `order.updated`.
   Collez son secret.
4. *Sales › Payments › Settings* : choisissez SquidLane.

Les prix sont en EUR, USD ou GBP, de 3,00 à 50 000. Une offre en un clic passe par la page de SquidLane avec la carte qui vient
de servir, dans le même navigateur et dans les deux heures ; la banque peut demander une confirmation, et sinon l'acheteur
retape sa carte. SquidLane n'a pas de mode de test : chaque commande est un vrai paiement. Sur un compte SquidLane neuf, il
faut parfois demander à son support d'ouvrir les paiements par carte.

#### E-mail

| Service | Variables |
| --- | --- |
| ExtraOrbital | posées pour vous dès qu'un domaine est rattaché |
| Resend | `MAIL_FROM`, `RESEND_API_KEY` |
| Amazon SES | `MAIL_FROM`, `SES_REGION`, `SES_ACCESS_KEY_ID`, `SES_SECRET_ACCESS_KEY` |

Remplissez ensuite *Settings › Sender* : le nom et l'adresse d'envoi, et votre adresse postale, que la loi demande en bas des
e-mails de marketing. Sans elle, ces e-mails ne partent pas.

#### SMS avec Twilio

1. *SMS › Settings › Twilio account* : collez l'Account SID et l'Auth Token.
2. *Sender* : votre numéro Twilio, un nom, ou un Messaging Service.
3. *Replies* : copiez l'adresse dans le réglage « A message comes in » de votre numéro chez Twilio, en HTTP POST.
4. *Sending hours* : les SMS de marketing ne partent qu'à ces heures, à l'heure locale du destinataire.

Un contact ne reçoit de SMS de marketing qu'après avoir donné son accord. Aux États-Unis, Twilio demande aussi d'enregistrer
votre marque et votre campagne (A2P 10DLC) avant d'envoyer.

#### Les paiements pris hors de vos tunnels

Pour ouvrir une formation quand quelqu'un paie hors de vos tunnels, avec Whop ou un lien de paiement Stripe :

1. Whop : Développeur › Webhooks (API v1), l'adresse `https://votre-site/api/paiements/whop`, événements
   `membership.activated`, `membership.updated`, `membership.deactivated`, `payment.succeeded`, `refund.created`,
   `refund.updated`. Collez son secret dans *Courses › Integrations › Payments*. Si Whop encaisse déjà vos tunnels, c'est le
   même webhook.
2. Dans chaque formation, notez la référence du produit ou du plan chez votre moyen de paiement.
3. SquidLane : le webhook décrit plus haut, et l'identifiant du produit (`prod_…`) ou de l'offre (`offr_…`) dans la formation.
   Les abonnements vendus sur SquidLane ouvrent et ferment aussi la formation. Le jeton est facultatif ici.
4. Pour essayer la caisse Whop de la page de vente de l'espace sans argent réel : prenez un compte sur sandbox.whop.com et
   posez `WHOP_SANDBOX=1`.

Ces paiements se lisent dans *Courses › Outside sales* ; les commandes des tunnels sont dans *Sales*.

Celui qui résilie, ou dont le moyen de paiement arrête l'abonnement avant terme, garde l'accès jusqu'au dernier jour de la
période payée ; l'accès se ferme ensuite tout seul. Seul un remboursement complet le ferme tout de suite.

#### Ouvrir un accès sans paiement

- **Une personne** : *Courses › Members › Give access* ouvre une formation ou tout l'espace à n'importe quelle adresse e-mail.
- **Un lien à partager** : *Courses › Invites*. Vous choisissez ce qu'il ouvre (toutes les formations, y compris celles que vous
  publierez plus tard, ou une seule ; la communauté vient avec), pour combien de temps (sans limite, 7, 14, 30 ou 90 jours, ou un
  an), pour combien de personnes, et jusqu'à quand le lien marche.

Un lien ne donne jamais les droits d'administrateur et ne compte jamais comme un revenu. Il ne connecte personne à lui seul : la
personne donne son e-mail, le confirme avec le code habituel, et c'est seulement alors que l'accès s'ouvre. *Stop link* empêche
toute nouvelle entrée ; *Stop and remove access* ferme aussi les accès qu'il a ouverts.

Avec les formations et la communauté seules, le menu appelé ici *Courses* s'appelle *Admin*.

#### Les vidéos des leçons

Collez un lien YouTube, Vimeo, Wistia, Loom, Bunny Stream, Dailymotion, Google Drive, Cloudflare Stream ou Mux, ou l'adresse d'un
fichier vidéo (.mp4, .webm, .mov). Quand votre hébergeur vidéo le permet, limitez l'intégration à votre domaine.

#### Si vous venez de systeme.io

1. Chez systeme.io, dans les réglages de votre profil, créez une clé API, pas une clé MCP, sous *MCP & API keys*.
2. *Settings › Connections › systeme.io* : collez-la et choisissez ce que vous voulez reprendre. Avec les formations et la
   communauté seules, c'est dans *Admin › Integrations › systeme.io*, pour vos formations et les personnes qui y ont accès.
3. Regardez ce qui a été trouvé, puis confirmez. Le travail se fait en arrière-plan (voir 5), à la vitesse que systeme.io permet
   à votre forfait.

La clé ne sert qu'à lire. Les pages se lisent à leur adresse publique : elles doivent être en ligne. Les formations et les pages
arrivent hors ligne, les automatisations éteintes, et recommencer n'ajoute rien en double. Il y a une seule communauté ici, et
n'importe quelle formation l'ouvre : chacune de vos communautés devient une formation sans leçon, qui y fait entrer ses membres.

Une fois que `SITE_URL` est le domaine que vous aviez là-bas, les liens vers vos anciennes pages ouvrent les nouvelles. La page
qui s'ouvrait à la racine du domaine s'y ouvre encore, sauf si vous allumez la page de vente de l'espace membre.

systeme.io ne donne ni la vidéo ni le texte des leçons. La reprise laisse de côté la progression des élèves, les quiz, les
devoirs, les certificats, les commandes passées, les abonnements en cours, les workflows, les sites web, les messages de la
communauté, les commentaires des leçons, les articles de blog, les affiliés, les rendez-vous, le suivi des ventes par étapes, les
messages du helpdesk, les statistiques et les connexions avec d'autres outils.
[Ce qui est repris, élément par élément](https://openfunnel.org/fr/comparatif/systeme-io).

#### D'autres outils

*Automations › Webhooks* envoie les événements choisis à une adresse. Chaque appel porte les en-têtes `webhook-id`,
`webhook-timestamp` et `webhook-signature` de la convention [Standard Webhooks](https://www.standardwebhooks.com).

### 7. Avant d'encaisser pour de vrai

Le parcours d'achat, les renouvellements, les remboursements, les litiges, les SMS, les e-mails et la reprise d'un compte
systeme.io sont couverts par des tests automatiques, mais face à des services **simulés** (Stripe, Whop, SquidLane, Twilio, e-mail,
systeme.io). Avant d'ouvrir au public, faites un tour complet sur vos comptes : un achat avec une clé de test de Stripe ou de
Whop, un upsell, un remboursement, un abonnement et un paiement en plusieurs fois (une « test clock » de Stripe montre sa
dernière échéance), un envoi à vous-même, un SMS et sa réponse.

Pas encore géré : les e-mails en erreur et les plaintes pour spam ne remontent pas du service d'e-mail (désinscrivez ces contacts
à la main), et il n'y a ni calcul de TVA, ni agenda, ni prise de rendez-vous.

### 8. Sécurité

La même chose en mots simples, avec ce qui reste entre vos mains : [six niveaux de sécurité](https://openfunnel.org/fr/fonctions/securite).

- **Pas de mot de passe.** Connexion par code à 6 chiffres ou par lien, à usage unique, valable 15 minutes (trois jours pour le
  lien de l'e-mail de bienvenue), gardé par empreinte, avec un nombre d'essais limité et la même réponse que l'adresse ait un
  compte ou non. Sessions en base, cookie `__Host-` httpOnly. Tant qu'un site n'a pas de service d'e-mail, son
  administrateur, et lui seul, se connecte avec le code d'installation.
- **Le premier démarrage est protégé** par le code d'installation : personne ne peut prendre un site neuf avant vous.
- **Paiements** : prix, remises et droits sont relus en base à chaque commande ; chaque webhook est signé et vérifié sur son
  corps brut ; un double clic ou un événement rejoué ne débite jamais deux fois. Les cartes ne passent jamais par votre serveur.
- **Les secrets collés dans l'admin** sont chiffrés (AES-256-GCM) avec `REGLAGES_CLE`. Gardez cette clé et ne la changez jamais.
- **Le MCP est fermé** tant que vous ne l'ouvrez pas dans *Courses › Integrations › MCP*. Il lit alors les leçons publiées que le
  membre peut ouvrir, et rien d'autre. Le membre autorise chaque application sur votre site (OAuth, PKCE) ; les jetons sont
  gardés par empreinte, durent une heure et ne se renouvellent plus après 60 jours sans servir ; le droit de lire est relu en base à
  chaque question, dans des limites par jour.
- Requêtes SQL paramétrées, Markdown sans HTML brut, politique de sécurité du contenu à nonce, pages non encadrables.

### 9. Développement

```bash
npm run typecheck
npm test
npm run test:pilote
npm run build
```

Dans l'ordre : TypeScript, les tests sur une base en mémoire, les mêmes tests par le vrai pilote Postgres, la construction de
production. `npm run db:seed` remplit votre base locale de données de démonstration.

| Où | Quoi |
| --- | --- |
| `src/app/studio` | L'administration : un dossier par module |
| `src/app/admin`, `src/app/(membre)` | Administration des formations, espace membre |
| `src/app/f`, `src/app/paiement` | Pages publiques des tunnels, pages de paiement |
| `src/lib/studio` | Les règles de chaque module ; `evenements.ts` est le journal des événements, `taches.ts` les tâches de fond |
| `db/*.sql` | Le schéma, appliqué au démarrage quand il change ; chaque fichier peut être rejoué |
| `src/lib/outils.ts` | Ce que le site ouvre, choisi à l'installation ou dans *Settings › Tools* : les formations et la communauté seules, ou tout |
| `design-system/` | Couleurs, typographie, espacements et la règle de chaque composant |
| `site/` | Le site public, en ligne sur https://openfunnel.org : l'accueil, une page par fonction (`features/`), une comparaison par plateforme (`compare/`), et `build.mjs`, qui les assemble avec les mises à jour de `CHANGELOG.md`, en vingt langues (`i18n/`). Pour ajouter ou corriger une traduction : écrire dans `i18n/<langue>/`, puis `node site/traductions.mjs <langue>`, qui dit ce qui manque et ce qui ne dit pas la même chose que l'anglais |

Un autre moyen de paiement : écrivez l'objet décrit dans `src/lib/studio/ventes/fournisseurs/types.ts`, sur le modèle de
`essai.ts`, `stripe.ts` et `whop.ts`.

### 10. Feuille de route

Ce qui est là, et ce qui n'y est pas encore : **fait**, **en partie** ou **à faire**.

**Bientôt**
- Le suivi des conversions publicitaires, chaque inscription et chaque vente signalée à vos comptes publicitaires : *À faire ;
  aujourd'hui, les pixels Google, Meta et TikTok ne comptent que les visites.*
- Une application mobile pour l'espace membre : *À faire ; aujourd'hui, les formations et la communauté s'ouvrent dans le
  navigateur du téléphone.*

**Pages et tunnels**
- Éditeur en glisser-déposer, brouillons, historique, aperçu téléphone, tunnel à dupliquer : *Fait.*
- Tunnels tout prêts pour un guide gratuit et pour une vente : *Fait.* D'autres modèles de pages : *À faire.*
- Tests A/B entre deux versions d'une page : *À faire.*
- Une image affichée quand une page est partagée, des sondages, des lecteurs audio : *À faire.*
- Webinaires en continu : *À faire.*
- Un blog : *À faire.*
- Un domaine différent pour chaque tunnel : *À faire ; toute l'application répond à une seule adresse.*
- Une page de tunnel comme page d'accueil : *À faire ; l'adresse du site ouvre l'espace membre, sa page de vente, ou la page
  reprise de la racine du même domaine chez systeme.io.*

**Vente**
- Order bumps, upsells et downsells en un clic, codes de réduction, essais, abonnements, paiements en plusieurs fois : *Fait.*
- Stripe et Whop : *Fait.* SquidLane : *En partie ; les paiements uniques, sans les abonnements.* PayPal : *À faire.*
- Remboursements, litiges, paiements refusés, une page où l'acheteur change sa carte : *Fait.*
- TVA, factures au nom de votre société : *À faire.*
- Une case pour accepter vos conditions au bon de commande : *À faire.*
- Frais de livraison, et plusieurs exemplaires par commande : *À faire ; le bon de commande demande l'adresse, et votre prix doit couvrir l'envoi.*

**E-mails et SMS**
- Envois groupés, séquences, ouvertures et clics, désinscription en un clic : *Fait.*
- SMS dans les deux sens par Twilio, STOP et heures d'envoi : *Fait.*
- E-mails en erreur et plaintes pour spam relus chez le service d'e-mail : *À faire.*

**Contacts et automatisations**
- Tags, champs personnalisés, notes, historique, import et export CSV : *Fait.*
- Un compte systeme.io repris avec sa clé : *Fait, sans la vidéo ni le texte des leçons, que systeme.io ne donne pas.* Les comptes
  d'autres plateformes : *À faire ; les contacts arrivent par CSV.*
- Déclencheurs, attentes, conditions, objectifs, appels à d'autres outils, webhooks signés : *Fait.*
- Une relance à ceux qui quittent le bon de commande sans payer : *À faire.*
- Agenda de rendez-vous, suivi des ventes par étapes, et helpdesk : *À faire.*

**Formations**
- Formations, progression, commentaires, annonces, liens d'invitation : *Fait.*
- Les formations et la communauté seules, le reste ouvert plus tard : *Fait.*
- Quiz, devoirs et certificats : *À faire.*
- Leçons ouvertes au fil du temps : *À faire.*
- Les cours lus par les applications d'IA des membres, par le MCP : *Fait ; le texte des leçons, pas ce qui se dit dans les vidéos.*
- Vidéos envoyées directement sur votre site : *À faire ; vous collez un lien de votre hébergeur vidéo.*
- Fichiers à télécharger dans une leçon : *En partie : un lien dans son texte.*
- Un éditeur de leçon comme un document : *À faire ; aujourd'hui, le texte s'écrit avec des signes de mise en forme.*
- Une recherche dans les leçons, et un rappel tout prêt pour l'élève qui décroche : *À faire.*
- Des leçons offertes en extrait : *En partie : une leçon cochée « Free preview » s'ouvre à qui a un compte, pas aux visiteurs.*
- Un catalogue public, et les avis des élèves : *À faire.*
- Une formation en plusieurs langues : *À faire.*

**Communauté**
- Catégories, sondages, GIF, pièces jointes, messages privés, points, niveaux et classement : *Fait.*
- Un chat en direct, avec réponses et emojis : *Fait.*
- Événements avec inscription, calendrier, appels en direct : *À faire.*
- Questions posées à l'entrée, vidéo d'accueil, message privé automatique aux nouveaux membres : *À faire.*
- Le droit de publier ouvert à partir d'un niveau : *À faire.*
- Une communauté que tout le monde peut lire, où seuls les membres écrivent : *À faire.*
- Une vidéo montrée à celui qui résilie : *À faire.*

**Affiliation**
- Liens, commissions sur les ventes et les renouvellements, délai de garde, un espace par affilié, liste des paiements à faire : *Fait.*
- Payer les affiliés automatiquement : *À faire ; vous les payez, puis vous le notez.*

**L'équipe**
- Plusieurs administrateurs : *En partie : tous avec les mêmes droits.*
- L'interface dans d'autres langues, et les pages qui se lisent de droite à gauche : *À faire.*

**Loi et confiance**
- Un bandeau de cookies : *À faire ; les pixels se chargent dès que vous les posez.*
- Le membre qui efface son compte ou télécharge ses données lui-même : *À faire.*
- Une limite au nombre d'appareils pour un même compte : *À faire.*

**Comparé à quatre plateformes payantes** (leurs propres pages de prix et leurs aides, lues les 19 et 24 décembre 2026 ; les
écarts vont de la plus petite formule à la plus grande). Une page pour chacune, sept autres plateformes et les sources :
https://openfunnel.org/fr#compare

|  | OpenFunnel | systeme.io | ClickFunnels | SamCart | HighLevel |
| --- | --- | --- | --- | --- | --- |
| Prix par mois | Gratuit ; vous payez votre hébergeur | Gratuit, puis 17 à 97 $ | 97 à 297 $, ou 5 997 $ par an | 79 ou 199 $ | 97 à 497 $ |
| Contacts | Illimité | 2 000 à illimité | 10 000 à 400 000 | Aucune limite indiquée | Illimité |
| Tunnels | Illimité | 3 à illimité | Illimité | Pages illimitées | Oui |
| Order bumps, upsells en un clic | Oui | 1 à illimité | Oui | Dans la formule à 199 $ | Oui |
| E-mails | Le prix de votre service d'e-mail | Illimité | 50 000 à 1,2 million par mois | Par votre outil d'e-mail | 0,675 $ les 1 000 |
| SMS | Par votre compte Twilio | Par votre compte Twilio | Par votre compte Twilio | Par d'autres outils | Oui, facturés au SMS |
| Automatisations | Illimité | 1 à illimité | Oui | Par d'autres outils | Oui |
| Affiliation | Oui | Oui | Dès la formule à 297 $ | Dans la formule à 199 $ | Oui |
| Formations | Illimité | 1 à illimité | 3 à 20 | Oui | Oui |
| Communauté | Oui | 1 à illimité | Oui | Par Circle | Oui |
| Vos données | Sur votre compte | Sur leurs serveurs | Sur leurs serveurs | Sur leurs serveurs | Sur leurs serveurs |
| Code source | Ouvert, licence MIT-0 | Fermé | Fermé | Fermé | Fermé |
| Agenda de rendez-vous | Pas encore | 1 à illimité | Oui | Par Google Agenda ou Calendly | Oui |
| Tests A/B | Pas encore | 1 à illimité | Oui | Dans la formule à 199 $ | Oui |
| PayPal | Pas encore | Oui | Oui | Oui | Oui |
| Écrans dans d'autres langues | Pas encore | Oui, par site, formation et élève | Le japonais ; la page de paiement, si vous réécrivez ses textes | La page de paiement seulement | 12 langues, 11 sur la page de paiement |

### Licence

MIT-0, voir [LICENSE](LICENSE) : utilisez-le, clonez-le, changez-le, vendez-le, revendez-le. Il n'y a aucune condition : pas
même celle de garder le fichier de licence. Projet indépendant, sans lien avec les services nommés sur cette page.
