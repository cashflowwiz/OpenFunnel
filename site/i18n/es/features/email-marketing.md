---
source: 059da25d58
slug: email-marketing-codigo-abierto
title: Email marketing de código abierto en tu servidor | OpenFunnel
h1: Email marketing sin pagar por contacto.
description: Campañas y secuencias de email en tu propio servidor, enviadas con Amazon SES, Resend o ExtraOrbital. Sin límite de contactos, desde 0,10 USD por cada 1000 emails.
alt: Una secuencia de emails en OpenFunnel, con las aperturas y los clics de cada mensaje
---

La mayoría de las herramientas de email marketing cobran más a medida que crece tu lista, incluso el mes en que no envías nada. OpenFunnel es gratis y de código abierto: conectas un servicio de email y solo pagas los emails que salen.

> - **Sin límite de contactos**, campañas ni secuencias.
> - **0,10 USD por cada 1000 emails** con Amazon SES, según [su página de precios](https://aws.amazon.com/ses/pricing/).
> - **Secuencias que se detienen cuando la persona compra**, para que nadie reciba un email de venta de algo que ya tiene.
> - **Emails y SMS en la misma secuencia**, con las esperas, los días y las horas que tú elijas.

## Cuánto cuesta enviar

| Emails al mes | Amazon SES | Resend |
| --- | --- | --- |
| 3000 | 0,30 USD | Gratis, 100 al día como máximo |
| 50 000 | 5 USD | 20 USD |
| 100 000 | 10 USD | 65 USD |

Amazon cobra 0,10 USD por cada 1000 emails. El plan de 20 USD de [Resend](https://resend.com/pricing) incluye 50 000 emails, y luego cuesta 0,90 USD por cada 1000 más. Las dos páginas de precios se consultaron el 19 de diciembre de 2026.

## Campañas

Escribe una vez y envía a todos, o a quienes tienen ciertas etiquetas, dejando fuera las que elijas. Antes de enviar ves el número exacto de personas, y puedes enviarla en el momento o programarla. Los resultados muestran quién abrió, quién hizo clic y quién se dio de baja.

## Secuencias

Una secuencia envía tus mensajes uno tras otro, desde el día en que alguien entra. Se entra desde un [formulario](/features/sales-funnel-builder), una [oferta](/features/subscriptions-payment-plans), una [automatización](/features/marketing-automation) o a mano.

- Cada mensaje espera el tiempo que le pongas, y después sale en el siguiente día y hora permitidos.
- La secuencia puede detenerse con cualquier compra, o solo con la compra de ciertas ofertas.
- Si añades un mensaje más adelante, puedes enviárselo a quienes ya habían llegado al final.

## Lo que te evita problemas

- **Baja con un clic**, en el email y en los botones que muestran Gmail y Apple Mail.
- **Tu dirección postal** al final de cada email de marketing, como exige la ley.
- **Registros confirmados (doble opt-in)**, si quieres que la gente haga clic en un enlace antes de recibir nada.
- **Un envío de prueba para ti**, y una vista previa en modo oscuro, antes de enviar.
- **Nombres con un texto por defecto**: `{{first_name|there}}` escribe "there" cuando no sabes el nombre.

## Lo que aún no hace

- **Eliminar los rebotes por su cuenta.** Tu servicio de email muestra los rebotes y las quejas, y OpenFunnel todavía no los lee.
- **Tests A/B** de asuntos.
- **Una biblioteca de diseños de email.** Los emails son texto con títulos, imágenes y botones, en el color de tu marca.

## Preguntas frecuentes

### ¿Necesito una cuenta en un servicio de email?

Si lo alojas en ExtraOrbital y conectas tu dominio, el envío ya queda configurado. En cualquier otro lugar, conectas Amazon SES o Resend con una clave.

### ¿Mis emails van a caer en spam?

Nadie puede prometerte que no. Salen de tu propio dominio a través de un servicio conocido, con baja en un clic. El resto depende de tu lista y de lo que escribas.

### ¿Puedo traer mi lista de Mailchimp, systeme.io o Kajabi?

Sí, con un archivo CSV. Quienes se habían dado de baja siguen de baja si el archivo lo indica. La página de [contactos](/features/contacts) detalla las columnas. Desde [systeme.io](/compare/systeme-io) basta con pegar una clave, y llegan también tus campañas.

### ¿Es más barato que una plataforma todo en uno?

Depende de tu lista. Con 1000 contactos, es difícil ganarle al plan gratis de [systeme.io](/compare/systeme-io). Con 25 000, [ClickFunnels](/compare/clickfunnels) cuesta 197 USD al mes, [Kajabi](/compare/kajabi) 249 y [Kartra](/compare/kartra) 549. OpenFunnel cuesta desde 22 USD, con el hosting y los emails incluidos.
