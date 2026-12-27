---
name: Stripe and Whop payments
order: 6
title: Sell with your own Stripe or Whop account | OpenFunnel
h1: Your own Stripe or Whop account, and no fee added.
description: Plug in your own Stripe or Whop account: the money goes straight to you. Refunds, disputes and failed payments are handled, and access follows on its own.
updated: 2026-12-24
image: tableau.webp
alt: The OpenFunnel dashboard, with revenue, orders and subscriptions
---

OpenFunnel never holds your money. You plug in your own Stripe or Whop account, buyers pay into it, and the software takes nothing on your sales.

> - **The money goes straight to your account**, on the schedule you have with Stripe or Whop.
> - **0% added**, on every sale and every renewal.
> - **Refunds, disputes and refused cards are handled**, and access to your courses follows.
> - **Try everything first** with built-in test cards, before you connect an account.

## Which one to choose

| | Stripe | Whop |
| --- | --- | --- |
| Fee on a US card | 2.9% + $0.30 | 2.7% + $0.30 |
| Extra on subscriptions | 0.7% | 0.5% with Whop's own billing, which OpenFunnel doesn't need |
| Where the card is typed | On Stripe's payment page | On your own site |
| One-click upsells | Yes | Yes |
| Retries of a refused card | On the schedule set in Stripe | After 1, 3, 5 and 7 days |

Fees read on the price pages of [Stripe](https://stripe.com/pricing) and [Whop](https://docs.whop.com/fees) on December 19, 2026.

## SquidLane, for one-time payments

You can also plug in SquidLane. Buyers pay on its page, in euros, dollars or pounds, from 3 up, order bumps included. A one-click offer opens that page again with the card they just used, and their bank may ask them to confirm.

Subscriptions, free trials and installments in your funnels need Stripe or Whop. A subscription sold on SquidLane itself can still open a [course](/features/online-courses).

## What is handled for you

- **Refunds.** Refund all or part of an order from OpenFunnel, or from Stripe or Whop. The order, the access and the [affiliate commission](/features/affiliate-program) follow either way.
- **Disputes.** Access closes when a dispute opens. It comes back if you win. If you lose, the payment counts as refunded and the subscription ends. While the bank decides, the next payments are still charged, unless you end the subscription.
- **Refused payments.** The customer gets a link to change their card, and the payment is tried again.
- **Late messages.** Stripe and Whop sometimes send the same message twice or in the wrong order. Nothing is counted or opened twice.

## Where your keys go

The keys you paste are encrypted in your own database. Card numbers never reach your server: buyers type them on Stripe's page or in Whop's form. Every message from Stripe or Whop is checked before it changes anything.

## Already selling with Stripe?

Enter the Stripe product or price ID in a course, and the subscriptions already running in your account open that [course](/features/online-courses) from their next payment. To let people in sooner, send them an invitation link. Customers log in with the email they paid with.

## What it doesn't do yet

- **PayPal.**
- **Sales tax and VAT**, or invoices in your company's name.

## Questions

### Does OpenFunnel take a commission?

No, and there's no paid version that would. Some platforms do on their smaller plans: 5% on [Podia](/compare/podia), 7.5% on [Teachable](/compare/teachable), 10% on [Skool](/compare/skool).

### Can I change from one to the other?

Yes, in *Sales*, then *Payments*. New orders go to the account you choose, and an order already paid stays with the one that took it, so refunds and renewals keep working.

### Do you support other payment providers?

SquidLane, for one-time payments. The code describes what a provider has to do in one file, so a developer can add another.

### Is my money ever on your side?

No. There's no OpenFunnel account in between. You install the software on your own hosting, and it talks to Stripe or Whop with your keys.
