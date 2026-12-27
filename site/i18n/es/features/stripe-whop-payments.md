---
source: 7c0d0f5ae1
slug: pagos-stripe-whop
title: Vende con tu propia cuenta de Stripe o Whop | OpenFunnel
h1: Tu propia cuenta de Stripe o Whop, y sin comisión añadida.
description: Conecta tu propia cuenta de Stripe o Whop: el dinero va directo a ti. Los reembolsos, las disputas y los pagos fallidos se gestionan solos, y los accesos se ajustan.
alt: El panel de control de OpenFunnel, con ingresos, pedidos y suscripciones
---

Tu dinero nunca está en manos de OpenFunnel. Conectas tu propia cuenta de Stripe o Whop, los compradores pagan ahí, y el software no se queda con nada de tus ventas.

> - **El dinero va directo a tu cuenta**, en los plazos que tengas con Stripe o Whop.
> - **0 % de comisión añadida**, en cada venta y en cada renovación.
> - **Los reembolsos, las disputas y las tarjetas rechazadas se gestionan solos**, y el acceso a tus cursos se ajusta.
> - **Pruébalo todo antes** con las tarjetas de prueba incluidas, sin conectar una cuenta.

## Cuál elegir

| | Stripe | Whop |
| --- | --- | --- |
| Comisión con una tarjeta de Estados Unidos | 2,9 % + 0,30 USD | 2,7 % + 0,30 USD |
| Extra por las suscripciones | 0,7 % | 0,5 % con la facturación propia de Whop, que OpenFunnel no necesita |
| Dónde se escribe la tarjeta | En la página de pago de Stripe | En tu propio sitio |
| Upsells en un clic | Sí | Sí |
| Nuevos intentos con una tarjeta rechazada | Según el calendario definido en Stripe | A los 1, 3, 5 y 7 días |

Comisiones consultadas en las páginas de precios de [Stripe](https://stripe.com/pricing) y [Whop](https://docs.whop.com/fees) el 19 de diciembre de 2026.

## SquidLane, para pagos únicos

También puedes conectar SquidLane. El comprador paga en su página, en euros, dólares o libras, a partir de 3, order bumps incluidos. Una oferta en un clic vuelve a abrir esa página con la tarjeta que acaba de usar, y su banco puede pedirle que confirme.

Las suscripciones, las pruebas gratis y los pagos a plazos de tus embudos necesitan Stripe o Whop. Una suscripción vendida directamente en SquidLane sí puede abrir un [curso](/features/online-courses).

## De qué se encarga por ti

- **Reembolsos.** Devuelve todo o parte de un pedido desde OpenFunnel, o desde Stripe o Whop. En los dos casos se actualizan el pedido, el acceso y la [comisión de afiliado](/features/affiliate-program).
- **Disputas.** El acceso se cierra cuando se abre una disputa. Vuelve si la ganas. Si la pierdes, el pago cuenta como reembolsado y la suscripción se cancela. Mientras el banco decide, los siguientes pagos se siguen cobrando, a menos que canceles la suscripción.
- **Pagos rechazados.** El cliente recibe un enlace para cambiar de tarjeta, y el cobro se vuelve a intentar.
- **Avisos que llegan tarde.** Stripe y Whop a veces envían el mismo aviso dos veces o en desorden. Nada se cuenta ni se abre dos veces.

## Adónde van tus claves

Las claves que pegas se guardan cifradas en tu propia base de datos. Los números de tarjeta nunca llegan a tu servidor: el comprador los escribe en la página de Stripe o en el formulario de Whop. Cada aviso de Stripe o de Whop se comprueba antes de cambiar nada.

## ¿Ya vendes con Stripe?

Escribe en un curso el ID del producto o del precio de Stripe, y las suscripciones que ya están activas en tu cuenta abrirán ese [curso](/features/online-courses) a partir de su próximo cobro. Si quieres que entren antes, envíales un enlace de invitación. Los clientes entran con el email con el que pagaron.

## Lo que aún no hace

- **PayPal.**
- **Impuesto sobre las ventas e IVA**, y facturas a nombre de tu empresa.

## Preguntas frecuentes

### ¿OpenFunnel cobra alguna comisión?

No, y no hay una versión de pago que lo haga. Algunas plataformas sí la cobran en sus planes más pequeños: un 5 % en [Podia](/compare/podia), un 7,5 % en [Teachable](/compare/teachable), un 10 % en [Skool](/compare/skool).

### ¿Puedo pasar de una a otra?

Sí, en *Sales*, luego *Payments*. Los pedidos nuevos van a la cuenta que elijas, y un pedido ya pagado se queda en la que lo cobró, así que los reembolsos y las renovaciones siguen funcionando.

### ¿Se pueden usar otras pasarelas de pago?

SquidLane, para pagos únicos. El código describe en un solo archivo lo que tiene que hacer una pasarela, así que un desarrollador puede añadir otra.

### ¿Mi dinero pasa en algún momento por OpenFunnel?

No. No hay ninguna cuenta de OpenFunnel de por medio. Instalas el software en tu propio hosting, y se comunica con Stripe o Whop con tus claves.
