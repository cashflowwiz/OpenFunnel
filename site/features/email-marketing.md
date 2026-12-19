---
name: Email marketing
order: 8
title: Open source email marketing, self-hosted | OpenFunnel
h1: Email marketing without a price per contact.
description: Broadcasts and sequences on your own server, sent through Amazon SES, Resend or ExtraOrbital. No limit on contacts, from $0.10 per 1,000 emails.
updated: 2026-12-19
image: sequence.webp
alt: An email sequence in OpenFunnel, with opens and clicks for every message
---

Most email tools charge more as your list grows, even in a month when you send nothing. OpenFunnel is free and open source: you connect an email service, and you only pay for the emails that leave.

> - **No limit on contacts**, broadcasts or sequences.
> - **$0.10 per 1,000 emails** with Amazon SES, according to [its price page](https://aws.amazon.com/ses/pricing/).
> - **Sequences that stop when the person buys**, so nobody gets a sales email for something they already have.
> - **Emails and texts in the same sequence**, with your own delays, days and hours.

## What sending costs

| Emails a month | Amazon SES | Resend |
| --- | --- | --- |
| 3,000 | $0.30 | Free, 100 a day at most |
| 50,000 | $5 | $20 |
| 100,000 | $10 | $65 |

Amazon charges $0.10 per 1,000 emails. The $20 plan of [Resend](https://resend.com/pricing) includes 50,000 emails, then $0.90 for each extra 1,000. Both price pages were read on December 19, 2026.

## Broadcasts

Write once, then send to everyone or to the people who have certain tags, leaving out the tags you choose. You see the exact number of people before it goes, and you can send it now or at a set time. The results show who opened, who clicked and who unsubscribed.

## Sequences

A sequence sends your messages one after the other, from the day someone joins. People join from a [form](/features/sales-funnel-builder), an [offer](/features/subscriptions-payment-plans), an [automation](/features/marketing-automation), or by hand.

- Each message waits for the delay you set, then for an allowed day and hour.
- The sequence can stop at any purchase, or at the purchase of certain offers.
- Add a message later, and you can send it to people who had already reached the end.

## What keeps you out of trouble

- **One-click unsubscribe**, in the email and in the buttons that Gmail and Apple Mail show.
- **Your postal address** at the bottom of every marketing email, which the law requires.
- **Confirmed sign-ups**, if you want people to click a link before they receive anything.
- **A test to yourself**, and a preview in dark mode, before you send.
- **Personal details with a fallback**: `{{first_name|there}}` writes "there" when you don't know the name.

## What it doesn't do yet

- **Remove bounces on its own.** Your email service shows bounces and complaints, and OpenFunnel doesn't read them back yet.
- **A/B tests** of subject lines.
- **A library of email designs.** Emails are text with headings, images and buttons, in your brand color.

## Questions

### Do I need an account with an email service?

If you host on ExtraOrbital and connect your domain, sending is set up for you. Anywhere else, you connect Amazon SES or Resend with a key.

### Will my emails land in spam?

Nobody can promise that. They leave from your own domain through a known service, with one-click unsubscribe. The rest depends on your list and on what you write.

### Can I bring my list from Mailchimp, systeme.io or Kajabi?

Yes, with a CSV file. People who had unsubscribed stay unsubscribed if the file says so. The page on [contacts](/features/contacts) lists the columns. From [systeme.io](/compare/systeme-io), you paste a key instead, and your campaigns come over too.

### Is it cheaper than an all-in-one platform?

It depends on your list. With 1,000 contacts, the free plan of [systeme.io](/compare/systeme-io) is hard to beat. With 25,000, [ClickFunnels](/compare/clickfunnels) costs $197 a month, [Kajabi](/compare/kajabi) $249 and [Kartra](/compare/kartra) $549. OpenFunnel costs about $50, hosting and emails included.
