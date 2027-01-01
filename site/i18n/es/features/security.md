---
source: f6f61f04f1
slug: seguridad-de-tu-sitio
title: Seguridad: lo que protege a tu sitio y a tus clientes | OpenFunnel
h1: Seis niveles de seguridad, de la tarjeta al servidor.
description: Cómo protege OpenFunnel tu negocio: tarjetas que nunca llegan a tu sitio, acceso sin contraseña, claves cifradas y una base de datos que es solo tuya.
alt: La página de inicio de sesión de un sitio de OpenFunnel, que pide el código de seis dígitos enviado por email
---

Tu sitio guarda los datos de tus clientes, tus cursos y las claves de tu cuenta de pagos. Esto es lo que los protege, nivel por nivel, y lo que depende de ti.

> - **Los números de tarjeta nunca llegan a tu sitio.** Los recibe Stripe, Whop o SquidLane.
> - **No hay contraseñas que robar.** Se entra con un código que llega por email.
> - **Cada persona ve solo lo suyo**, y tu servidor lo comprueba cada vez.
> - **Tus claves están cifradas**, y tu base de datos es solo tuya.

## Nivel 1: los pagos

El comprador escribe los datos de su tarjeta en la página de Stripe o de SquidLane, o en el formulario de Whop. Tu sitio nunca ve el número. Para las renovaciones y las ofertas en un clic, guarda una referencia que solo sirve con tu propia cuenta de pagos.

- **Nadie puede cambiar un precio.** En cada pedido, tu servidor vuelve a calcular la oferta, el descuento y el total.
- **Nadie puede falsificar un pago.** Los avisos de Stripe, Whop y SquidLane van firmados, y antes de abrir un curso, tu sitio lo confirma directamente con ellos.
- **Nadie paga dos veces por error.** Un doble clic, o el mismo aviso enviado dos veces, cuenta una sola vez.

## Nivel 2: el inicio de sesión

No hay ninguna contraseña que adivinar, reutilizar o perder. Cada persona escribe su email y recibe un enlace y un código de seis dígitos.

- **El código sirve una sola vez, durante 15 minutos.** Se anula después de cinco intentos fallidos, y cada dirección tiene diez intentos al día. El enlace del email de bienvenida también sirve una sola vez, durante tres días.
- **La página de inicio de sesión no delata a nadie.** Responde lo mismo a cualquier dirección, sea conocida o no.
- **Las sesiones se cierran solas**, a los 30 días para un miembro y a los 7 días para un administrador. Con un solo botón cierras la sesión en todos tus dispositivos.
- **Un sitio nuevo te espera a ti.** Nadie puede quedárselo sin el código de instalación que recibes al lanzarlo.

## Nivel 3: quién ve qué

En cada página y en cada acción, tu servidor comprueba quién lo pide.

- **Cursos.** Una lección bloqueada solo envía su título. No hay ningún video ni texto escondido que alguien pueda sacar de la página.
- **Administración.** Sus páginas solo se abren para los administradores. A un miembro le responden "página no encontrada".
- **Miembros.** Nunca ven el email de los demás. Una publicación con un enlace, un video o un archivo espera tu aprobación, y los comentarios no pueden llevar enlaces.
- **Apps de IA.** Si activas MCP, un miembro puede dejar que una app lea sus cursos, y nada más. La app pierde el acceso cuando él lo pierde, y puedes cortarla para un miembro o para todos.
- **Afiliados.** Ven sus ventas y sus comisiones, no quién compró.

## Nivel 4: tus claves

Las claves que pegas, sean de Stripe, Whop, SquidLane, Twilio o systeme.io, se cifran antes de guardarse.

- **Lo que hace falta para leerlas no está en la base de datos.** Se queda en la configuración de tu servidor, así que con una copia robada de la base de datos nadie puede leer tus claves.
- **Nunca se vuelven a mostrar**, ni siquiera a ti. La pantalla solo indica que ya hay una clave guardada.
- **Basta con una clave limitada.** En Stripe puedes crear una que solo tenga los permisos necesarios. La [guía de instalación](https://github.com/goulagglobal/OpenFunnel#6-connect-your-services) dice cuáles son.

## Nivel 5: los ataques a tus páginas

Tus páginas viajan cifradas (HTTPS), y cada uno de los ataques habituales se encuentra con un obstáculo.

- **El código metido a escondidas en una página no se ejecuta.** El navegador solo ejecuta los scripts que llevan una marca, que cambia al azar en cada visita.
- **Un texto es solo un texto.** Lo que escriben los visitantes y los miembros nunca se trata como código, y los archivos que envían no pueden ejecutar nada.
- **Nadie puede mostrar tu sitio dentro del suyo** para conseguir clics con engaños.
- **Los bots tienen un freno.** Hay un límite de intentos para iniciar sesión, registrarse, hacer pedidos, usar códigos de descuento, comentar y enviar mensajes.
- **Los píxeles publicitarios no entran en las páginas delicadas.** Los de Google, Meta y TikTok no se cargan en las páginas de inicio de sesión, de invitación y de baja, porque su dirección puede ser un enlace privado. En el área de miembros sí se cargan.

## Nivel 6: tu propio hosting

OpenFunnel no es un servicio compartido. Tu sitio funciona en tu propia cuenta, con su propia base de datos.

- **Ahí no hay ningún otro negocio.** Una intrusión en otra parte no afecta a tus clientes.
- **Nosotros no podemos entrar.** No hay ninguna cuenta de OpenFunnel, y tu sitio no nos envía nada.
- **Cualquiera puede comprobarlo.** El [código es público](https://github.com/goulagglobal/OpenFunnel), igual que las pruebas automáticas de los pagos y los accesos.

## Lo que depende de ti

- **Tu correo.** Quien pueda leerlo puede entrar en tu sitio. Activa la verificación en dos pasos en tu correo, y también en tu cuenta de hosting.
- **Tu código de instalación.** Mientras tu sitio no pueda enviar emails, ese código y tu dirección de email bastan para entrar como administrador. No lo compartas con nadie.
- **Las actualizaciones.** Una corrección llega a tu sitio cuando lo actualizas, desde [la página de lanzamiento](/launch#update). Tu contenido y tus miembros no cambian.
- **Las copias de seguridad.** ExtraOrbital las hace en su plan de pago, no en el gratis. En tu propio servidor, las configuras tú.
- **Tu equipo.** Cualquier administrador puede cambiarlo todo, así que añade solo a personas de confianza.

## Lo que aún no hace

- **Roles para tu equipo**, con solo una parte de los permisos.
- **Un segundo paso al iniciar sesión**, como una app de autenticación.
- **Un aviso de cookies** para tus píxeles.
- **Una auditoría externa.** Ninguna empresa ha revisado el código, y no tiene ninguna certificación.

## Preguntas frecuentes

### ¿Qué encontraría un ladrón en una copia de mi base de datos?

Nombres, datos de contacto, pedidos, mensajes y el texto de tus cursos. Ningún número de tarjeta, ninguna contraseña y ninguna forma de leer tus claves.

### ¿Es menos seguro el software de código abierto?

Cualquiera puede leer el código: quien busca fallos y quien los corrige. Lo que cuenta es tener la última versión, así que actualiza tu sitio cuando salga una nueva. La [lista de novedades](/#updates) dice qué cambió.

### ¿Ayuda con el RGPD, la ley europea de protección de datos?

Guarda la prueba de cada consentimiento, pone un enlace de baja en tus emails, exporta tus contactos y te permite borrar un contacto que lo pida. La cuenta de un miembro todavía no se puede borrar desde la administración. La política de privacidad la escribes tú, y si usas píxeles publicitarios, el consentimiento también lo pides tú.

### ¿Qué hace la página de lanzamiento con mi cuenta de ExtraOrbital?

Crea tu sitio o lo actualiza, y nada más. El acceso que das dura una hora como máximo. No lo guardamos: se queda cifrado en tu propio navegador y se borra en cuanto tu sitio está online.
