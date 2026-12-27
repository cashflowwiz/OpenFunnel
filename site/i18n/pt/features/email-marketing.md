---
source: 059da25d58
slug: email-marketing
title: E-mail marketing open source no seu servidor | OpenFunnel
h1: E-mail marketing sem pagar por contato.
description: Disparos e sequências no seu próprio servidor, enviados pelo Amazon SES, Resend ou ExtraOrbital. Sem limite de contatos, a partir de US$ 0,10 a cada 1.000 e-mails.
alt: Uma sequência de e-mails no OpenFunnel, com aberturas e cliques de cada mensagem
---

A maioria das ferramentas de e-mail cobra mais à medida que a lista cresce, mesmo no mês em que você não envia nada. O OpenFunnel é gratuito e open source: você conecta um serviço de envio e só paga pelos e-mails que saem.

> - **Sem limite de contatos**, de disparos ou de sequências.
> - **US$ 0,10 a cada 1.000 e-mails** com o Amazon SES, segundo a [página de preços dele](https://aws.amazon.com/ses/pricing/).
> - **Sequências que param quando a pessoa compra**, para ninguém receber e-mail vendendo o que já comprou.
> - **E-mails e SMS na mesma sequência**, com os intervalos, os dias e os horários que você definir.

## Quanto custa enviar

| E-mails por mês | Amazon SES | Resend |
| --- | --- | --- |
| 3.000 | US$ 0,30 | Grátis, no máximo 100 por dia |
| 50.000 | US$ 5 | US$ 20 |
| 100.000 | US$ 10 | US$ 65 |

A Amazon cobra US$ 0,10 a cada 1.000 e-mails. O plano de US$ 20 do [Resend](https://resend.com/pricing) inclui 50.000 e-mails e depois cobra US$ 0,90 a cada 1.000 a mais. As duas páginas de preços foram consultadas em 19 de dezembro de 2026.

## Disparos

Escreva uma vez e envie para a lista inteira ou só para quem tem certas tags, deixando de fora as tags que você escolher. Você vê o número exato de pessoas antes do envio e pode disparar na hora ou agendar. Os resultados mostram quem abriu, quem clicou e quem se descadastrou.

## Sequências

A sequência envia suas mensagens uma depois da outra, a partir do dia em que a pessoa entra. Ela pode entrar por um [formulário](/features/sales-funnel-builder), por uma [oferta](/features/subscriptions-payment-plans), por uma [automação](/features/marketing-automation), ou ser colocada por você.

- Cada mensagem espera o intervalo que você definiu e, depois, um dia e um horário permitidos.
- A sequência pode parar em qualquer compra, ou só na compra de certas ofertas.
- Se você adicionar uma mensagem mais tarde, pode enviá-la também a quem já tinha chegado ao fim.

## O que evita dor de cabeça

- **Descadastro com um clique**, no e-mail e nos botões que o Gmail e o Apple Mail mostram.
- **Seu endereço postal** no rodapé de cada e-mail de marketing, como a lei exige.
- **Cadastro confirmado**, se você quiser que a pessoa clique em um link antes de receber qualquer coisa.
- **Um teste para você** e uma prévia no modo escuro, antes de enviar.
- **Personalização com valor padrão**: `{{first_name|there}}` escreve "there" quando você não sabe o nome.

## O que ele ainda não faz

- **Tirar os bounces da lista sozinho.** O seu serviço de envio mostra os e-mails que voltaram e as reclamações de spam, e o OpenFunnel ainda não lê essa informação.
- **Testes A/B** de assunto.
- **Uma biblioteca de modelos de e-mail.** Os e-mails são texto com títulos, imagens e botões, na cor da sua marca.

## Perguntas frequentes

### Preciso de uma conta em um serviço de e-mail?

Se você hospeda na ExtraOrbital e conecta o seu domínio, o envio já vem configurado. Em qualquer outro lugar, você conecta o Amazon SES ou o Resend com uma chave.

### Meus e-mails vão cair no spam?

Ninguém pode garantir que não. Eles saem do seu próprio domínio, por um serviço conhecido, com descadastro em um clique. O resto depende da sua lista e do que você escreve.

### Posso trazer minha lista do Mailchimp, da systeme.io ou do Kajabi?

Sim, com um arquivo CSV. Quem já tinha se descadastrado continua descadastrado, se o arquivo indicar isso. A página sobre [contatos](/features/contacts) lista as colunas. Da [systeme.io](/compare/systeme-io), nem precisa de arquivo: você cola uma chave, e as suas campanhas vêm junto.

### Sai mais barato que uma plataforma tudo em um?

Depende da sua lista. Com 1.000 contatos, é difícil bater o plano gratuito da [systeme.io](/compare/systeme-io). Com 25.000, o [ClickFunnels](/compare/clickfunnels) custa US$ 197 por mês, o [Kajabi](/compare/kajabi), US$ 249, e o [Kartra](/compare/kartra), US$ 549. O OpenFunnel custa a partir de US$ 22, com hospedagem e e-mails incluídos.
