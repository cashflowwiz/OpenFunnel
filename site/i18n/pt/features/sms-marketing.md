---
source: 17f7084f1d
slug: sms-marketing
title: SMS marketing com a sua conta da Twilio | OpenFunnel
h1: SMS marketing na sua própria conta da Twilio.
description: Envie SMS do seu número da Twilio, avulsos ou dentro de sequências de e-mails. Caixa de entrada para responder, descadastro com STOP e horários por país. Open source.
alt: Uma conversa por SMS com um cliente no OpenFunnel
---

Conecte o seu número da Twilio, e o OpenFunnel envia seus SMS por ele: para um grupo inteiro, dentro de uma sequência de e-mails ou a partir de uma automação. A Twilio cobra direto de você, e o OpenFunnel não acrescenta nada.

> - **O preço da própria Twilio**: US$ 0,0083 por SMS enviado nos Estados Unidos, mais a taxa da operadora, segundo a [página de preços dela](https://www.twilio.com/en-us/sms/pricing/us) em 19 de dezembro de 2026.
> - **Uma caixa de entrada para responder**: as respostas chegam ao OpenFunnel, e você continua a conversa por lá.
> - **STOP, START e HELP reconhecidos automaticamente**, em inglês e em francês.
> - **Ninguém acorda com um SMS**: as mensagens saem nos horários que você permite, na hora local de quem recebe.

## Onde usar o SMS

- **Em um disparo**, para todo mundo que aceitou receber SMS ou só para certas tags.
- **Em uma sequência**, entre dois e-mails: um e-mail na segunda, um SMS na quinta.
- **Em uma [automação](/features/marketing-automation)**: um SMS uma hora depois do cadastro, ou quando um pagamento falha.

Antes de enviar, você vê quantas pessoas vão receber e em quantas partes cada SMS será contado. Um emoji ou um acento pode transformar um SMS em dois, e dobrar o preço.

## Horários de envio por país

| Quem recebe | Dias | Horários, na hora local |
| --- | --- | --- |
| Estados Unidos | Todos os dias | 8h às 21h |
| França | Segunda a sábado, nunca em feriado | 8h às 21h30 |
| Resto do mundo | Segunda a sábado | 9h às 20h |

Essas são as regras iniciais. Você pode mudá-las e adicionar um país. Um SMS escrito fora desses horários espera a próxima janela de envio.

## Permissão, com prova

A pessoa dá o aceite em um [formulário](/features/landing-page-builder), ao lado do campo de telefone, com o texto que você escreveu. O OpenFunnel guarda esse texto, a página e a data. Quem responde STOP não recebe mais nada, até enviar START.

## O que ele não faz

- **Registrar você nas operadoras.** Nos Estados Unidos, a empresa precisa registrar a marca e a campanha antes de enviar SMS. Você faz isso na Twilio.
- **Imagens.** Por enquanto, só texto.
- **WhatsApp.**

## Perguntas frequentes

### Posso usar outro serviço no lugar da Twilio?

Ainda não. A Twilio é a única conectada.

### Para quais países posso enviar SMS?

Para os que a sua conta e o seu número da Twilio permitem. Preços e regras mudam muito de um país para outro, então confira antes na Twilio.

### As pessoas podem responder?

Sim, se o seu número puder receber SMS. A mensagem abre uma conversa no OpenFunnel e aparece no [contato](/features/contacts). Um remetente que é só um nome não recebe respostas.

### Como as outras plataformas cobram o SMS?

O ClickFunnels também usa a sua conta da Twilio. O HighLevel cobra cada SMS além do plano, e o SamCart precisa de outra ferramenta. A [comparação com o HighLevel](/compare/gohighlevel) traz os detalhes.
