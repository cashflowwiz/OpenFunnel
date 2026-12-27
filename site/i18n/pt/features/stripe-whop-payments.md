---
source: 7c0d0f5ae1
slug: pagamentos-stripe-whop
title: Venda com a sua conta da Stripe ou da Whop | OpenFunnel
h1: Sua própria conta da Stripe ou da Whop, sem taxa extra.
description: Conecte a sua própria conta da Stripe ou da Whop: o dinheiro cai direto nela. O software cuida de reembolsos, chargebacks e pagamentos recusados, e o acesso acompanha.
alt: O painel do OpenFunnel, com faturamento, pedidos e assinaturas
---

O OpenFunnel nunca fica com o seu dinheiro. Você conecta a sua própria conta da Stripe ou da Whop, os compradores pagam nela, e o software não tira nada das suas vendas.

> - **O dinheiro vai direto para a sua conta**, nos prazos que você tem com a Stripe ou a Whop.
> - **0% a mais**, em cada venda e em cada renovação.
> - **O software cuida de reembolsos, chargebacks e cartões recusados**, e o acesso aos seus cursos acompanha.
> - **Teste tudo antes** com os cartões de teste que já vêm no sistema, sem conectar nenhuma conta.

## Qual das duas escolher

| | Stripe | Whop |
| --- | --- | --- |
| Taxa em um cartão dos EUA | 2,9% + US$ 0,30 | 2,7% + US$ 0,30 |
| A mais nas assinaturas | 0,7% | 0,5% com a cobrança recorrente da própria Whop, que o OpenFunnel não precisa usar |
| Onde o cartão é digitado | Na página de pagamento da Stripe | No seu próprio site |
| Upsell de 1 clique | Sim | Sim |
| Novas tentativas de um cartão recusado | Nas datas definidas na Stripe | Depois de 1, 3, 5 e 7 dias |

Taxas consultadas nas páginas de preços da [Stripe](https://stripe.com/pricing) e da [Whop](https://docs.whop.com/fees) em 19 de dezembro de 2026.

## SquidLane, para pagamentos únicos

Você também pode conectar a SquidLane. O comprador paga na página dela, em euros, dólares ou libras, a partir de 3, com order bumps. Uma oferta com um clique abre essa página de novo com o cartão que ele acabou de usar, e o banco pode pedir uma confirmação.

Assinaturas, testes grátis e parcelamentos nos seus funis precisam da Stripe ou da Whop. Uma assinatura vendida direto na SquidLane ainda pode liberar um [curso](/features/online-courses).

## O que já vem resolvido

- **Reembolsos.** Reembolse um pedido inteiro ou só uma parte, pelo OpenFunnel, pela Stripe ou pela Whop. O pedido, o acesso e a [comissão do afiliado](/features/affiliate-program) acompanham em todos os casos.
- **Chargebacks.** O acesso é encerrado quando o cliente contesta a compra no cartão. Ele volta se você ganhar. Se você perder, o pagamento conta como reembolsado e a assinatura é encerrada. Enquanto o banco decide, os próximos pagamentos continuam sendo cobrados, a menos que você encerre a assinatura.
- **Pagamentos recusados.** O cliente recebe um link para trocar o cartão, e a cobrança é tentada de novo.
- **Mensagens atrasadas.** Às vezes a Stripe e a Whop enviam a mesma mensagem duas vezes, ou fora de ordem. Nada é contado nem liberado em dobro.

## Para onde vão as suas chaves

As chaves que você cola ficam criptografadas no seu próprio banco de dados. Os números dos cartões nunca chegam ao seu servidor: o comprador digita na página da Stripe ou no formulário da Whop. Cada mensagem da Stripe ou da Whop é verificada antes de mudar qualquer coisa.

## Já vende pela Stripe?

Coloque em um curso o ID do produto ou do preço da Stripe, e as assinaturas que já existem na sua conta liberam esse [curso](/features/online-courses) a partir do próximo pagamento. Para dar o acesso antes, envie um link de convite. O cliente entra com o e-mail que usou para pagar.

## O que ele ainda não faz

- **PayPal.**
- **Imposto sobre vendas e IVA**, nem nota fiscal em nome da sua empresa.

## Perguntas frequentes

### O OpenFunnel cobra comissão?

Não, e não existe uma versão paga que cobre. Algumas plataformas cobram nos planos menores: 5% no [Podia](/compare/podia), 7,5% no [Teachable](/compare/teachable), 10% na [Skool](/compare/skool).

### Posso trocar de uma para a outra?

Sim, em *Sales*, depois *Payments*. Os novos pedidos vão para a conta que você escolher, e um pedido já pago fica com a que recebeu, para que reembolsos e renovações continuem funcionando.

### Dá para usar outro gateway de pagamento?

A SquidLane, para pagamentos únicos. O código descreve em um só arquivo o que um gateway precisa fazer, então um desenvolvedor pode adicionar outro.

### O meu dinheiro passa por vocês em algum momento?

Não. Não existe uma conta do OpenFunnel no meio. Você instala o software na sua própria hospedagem, e ele conversa com a Stripe ou a Whop usando as suas chaves.
