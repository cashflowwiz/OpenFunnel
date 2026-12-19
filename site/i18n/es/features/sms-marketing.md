---
source: 17f7084f1d
slug: sms-marketing-con-twilio
title: SMS marketing con tu propia cuenta de Twilio | OpenFunnel
h1: SMS marketing con tu propia cuenta de Twilio.
description: Envía SMS desde tu propio número de Twilio, solos o dentro de una secuencia de emails. Con bandeja para responder, STOP gestionado y horarios por país. Código abierto.
alt: Una conversación por SMS con un cliente en OpenFunnel
---

Conecta tu número de Twilio y OpenFunnel envía tus SMS desde él: a todo un grupo, dentro de una secuencia de emails o desde una automatización. Twilio te cobra directamente, y OpenFunnel no añade nada.

> - **El precio de Twilio**: 0,0083 USD por un SMS enviado en Estados Unidos, más el cargo de la operadora, según [su página de precios](https://www.twilio.com/en-us/sms/pricing/us) el 19 de diciembre de 2026.
> - **Una bandeja de entrada para conversar**: las respuestas llegan a OpenFunnel, y contestas desde ahí.
> - **STOP, START y HELP gestionados**, en inglés y en francés.
> - **No despiertas a nadie**: los SMS salen dentro del horario que permites, en la hora local de quien los recibe.

## Dónde puedes usar los SMS

- **Una campaña**, para todos los que aceptaron recibir SMS o para ciertas etiquetas.
- **Una secuencia**, entre dos emails: un email el lunes, un SMS el jueves.
- **Una [automatización](/features/marketing-automation)**: un SMS una hora después de un registro, o cuando falla un pago.

Antes de enviar, ves cuántas personas lo recibirán y en cuántas partes se divide cada SMS. Un emoji o una tilde pueden convertir un SMS en dos, y duplicar su precio.

## Horarios de envío por país

| Quién lo recibe | Días | Horas, en su hora local |
| --- | --- | --- |
| Estados Unidos | Todos los días | De 8:00 a 21:00 |
| Francia | De lunes a sábado, nunca en un día festivo | De 8:00 a 21:30 |
| El resto del mundo | De lunes a sábado | De 9:00 a 20:00 |

Estas son las reglas con las que empiezas. Puedes cambiarlas y añadir un país. Un SMS escrito fuera de ese horario espera al siguiente momento permitido.

## Un permiso que puedes demostrar

La gente acepta en un [formulario](/features/landing-page-builder), junto al campo del teléfono, con el texto que tú escribiste. OpenFunnel guarda ese texto, la página y la fecha. Quien responde STOP no recibe nada más, hasta que envía START.

## Lo que no hace

- **Registrarte ante las operadoras.** En Estados Unidos, las empresas tienen que registrar su marca y su campaña antes de enviar SMS. Eso lo haces en Twilio.
- **Imágenes.** Por ahora, solo texto.
- **WhatsApp.**

## Preguntas frecuentes

### ¿Puedo usar un proveedor que no sea Twilio?

Aún no. Twilio es el único conectado.

### ¿A qué países puedo enviar SMS?

A los que permitan tu cuenta y tu número de Twilio. Los precios y las reglas cambian mucho de un país a otro, así que míralos primero en Twilio.

### ¿La gente puede responder?

Sí, si tu número puede recibir SMS. El mensaje abre una conversación en OpenFunnel y aparece en el [contacto](/features/contacts). Un remitente que es solo un nombre no puede recibir respuestas.

### ¿Cómo cobran los SMS otras plataformas?

ClickFunnels también usa tu cuenta de Twilio. HighLevel cobra cada SMS aparte de su plan, y SamCart necesita otra herramienta. La [comparación con HighLevel](/compare/gohighlevel) da los detalles.
