---
title: "UTM: cómo armarlas para saber de dónde viene cada venta"
seoTitle: "UTM: qué son y cómo armarlas, con ejemplos"
description: "Qué son las UTM, qué poner en cada parámetro, ejemplos para Meta Ads, email y WhatsApp, y cómo ver en GA4 de dónde vino cada venta."
slug: utm-como-armarlas
pillar: metricas
keyword: utm
date: 2026-12-28
dateModified: 2026-12-28
author: Gabriel Uccello
draft: false
tldr:
  - "Una UTM es un parámetro que agregás al final de un link para que GA4 sepa de dónde vino la visita. Las tres que no pueden faltar son utm_source, utm_medium y utm_campaign."
  - "Escribí todo en minúsculas y con una convención fija: para GA4, `facebook` y `Facebook` son dos fuentes distintas."
  - "Para anuncios de Meta usá `utm_source=facebook`, `utm_medium=paid_social` y parámetros dinámicos como `{{campaign.name}}` y `{{ad.name}}`."
  - "Para saber de dónde vino cada venta necesitás UTM en los links y además la compra medida en GA4, con su valor y su ID de transacción."
tools: [rentabilidad]
faq:
  - q: "¿Qué significa UTM en marketing?"
    a: "En marketing, las UTM son etiquetas que se agregan al final de una URL para identificar el origen de una visita: fuente, medio, campaña y, si querés, anuncio o palabra clave. Las lee la herramienta de analítica, como GA4. No cambian la página que ve la persona, solo cómo queda registrada la visita."
  - q: "¿Cuáles son los parámetros UTM obligatorios?"
    a: "Google recomienda usar siempre utm_source (de dónde viene), utm_medium (qué tipo de canal es) y utm_campaign (qué campaña es). También sugiere sumar utm_id y utm_source_platform. utm_content sirve para diferenciar creatividades y utm_term para palabras clave pagas. Si falta un parámetro, en los informes puede aparecer como (not set)."
  - q: "¿Las UTM distinguen mayúsculas y minúsculas?"
    a: "Sí. Google aclara que los valores de los parámetros distinguen mayúsculas, así que utm_source=google y utm_source=Google se registran como dos fuentes distintas. La forma de evitarlo es usar siempre minúsculas, sin espacios ni tildes, y anotar la convención en un documento que use todo el equipo antes de publicar cada link."
  - q: "¿Hace falta usar UTM en Google Ads?"
    a: "En general no, si tenés el etiquetado automático activado y Google Ads vinculado con GA4. Ese sistema agrega un parámetro llamado GCLID a la URL del anuncio y lleva a Analytics los datos de campaña y costo. Verificá que las redirecciones de tu sitio no borren ese parámetro antes de llegar a la página final."
  - q: "¿Cómo veo las UTM en Tiendanube?"
    a: "En las estadísticas de Tiendanube, el panel Visitas tiene gráficos por UTM fuente, UTM medio y UTM campaña. Según su centro de ayuda, ese panel está disponible en los planes Escala y Evolución. Para atribuir ventas a cada origen con más detalle, cruzá esos datos con tus ventas o miralas en GA4."
---

Las UTM son parámetros que se agregan al final de un link para que tu herramienta de analítica sepa de dónde vino cada visita. Con tres alcanza para empezar (`utm_source`, `utm_medium` y `utm_campaign`), siempre en minúsculas y con los mismos nombres. Si además GA4 mide la compra, podés ver qué fuente, medio y campaña trajeron cada venta que llegó por un link etiquetado.

## Qué es una UTM

Una UTM es un dato que viaja en la URL, después del signo `?`, y que la analítica guarda junto con la visita. La persona llega a la misma página de siempre.

```
https://tutienda.com/productos/mochila?utm_source=newsletter&utm_medium=email&utm_campaign=liquidacion_verano
```

En ese link, la visita queda registrada como llegada desde el newsletter, por email, dentro de la campaña de liquidación de verano. Los parámetros se separan entre sí con `&`.

## Qué poner en cada parámetro UTM

`utm_source` dice de dónde viene la persona, `utm_medium` qué tipo de canal es y `utm_campaign` qué acción la trajo. La [ayuda de Google Analytics](https://support.google.com/analytics/answer/10917952?hl=es) recomienda usar siempre esos tres.

| Parámetro | Qué responde | Ejemplo |
| --- | --- | --- |
| `utm_source` | ¿De qué plataforma o envío vino? | `facebook`, `newsletter` |
| `utm_medium` | ¿Qué tipo de canal es? | `paid_social`, `email` |
| `utm_campaign` | ¿Qué campaña es? | `liquidacion_verano` |
| `utm_id` | ¿Cuál es el ID de la campaña? | el ID que le da la plataforma |
| `utm_content` | ¿Qué anuncio, pieza o botón fue? | `video_unboxing`, `boton_header` |
| `utm_term` | ¿Qué palabra clave o segmento? | `mochila_urbana` |

## Cómo armar una UTM paso a paso

Armar una UTM lleva un minuto si la convención ya está escrita. Este es el orden:

1. Copiá la URL final, la de la página donde querés que caiga la persona.
2. Si la URL no tiene ningún parámetro, agregá `?`. Si ya tiene uno (por ejemplo, `?variant=123`), seguí con `&`.
3. Sumá `utm_source`, `utm_medium` y `utm_campaign`.
4. Agregá `utm_content` cuando haya más de un link o pieza para comparar.
5. Abrí el link en una ventana privada y confirmá que la página carga y que los parámetros siguen en la barra de direcciones. Si una redirección los borra, la visita pierde el origen.

Para no escribirlo a mano podés usar el generador de URL de campaña que Google enlaza en la [ayuda sobre URL personalizadas](https://support.google.com/analytics/answer/10917952?hl=es).

## Qué convención de nombres usar

La regla que más problemas evita es una sola: minúsculas siempre. Google aclara que [los valores distinguen mayúsculas](https://support.google.com/analytics/answer/10917952?hl=es), así que `Email`, `email` y `E-mail` terminan en filas distintas del informe.

Dejá escrito antes de publicar:

- Una sola `utm_source` por plataforma. Si es `facebook`, no puede ser también `fb` o `meta`.
- Una lista cerrada de `utm_medium`: por ejemplo `paid_social`, `organic_social`, `email`, `whatsapp`, `influencer`, `qr`.
- Palabras separadas con guion bajo, sin espacios, tildes ni eñes.
- Un formato fijo para campañas, por ejemplo `objetivo_producto_mes`.
- Nada de datos personales. Google pide [no incluir información que identifique a una persona](https://support.google.com/analytics/answer/6366371?hl=es) en las URL ni en los parámetros de campaña, como mails o teléfonos.

El `utm_medium` importa más de lo que parece, porque GA4 lo usa para ordenar el tráfico en canales. Según sus [definiciones de canales](https://support.google.com/analytics/answer/9756891?hl=es), para que una visita entre en Paid Social la fuente tiene que estar en la lista de redes sociales de Google y el medio tiene que indicar pauta, por ejemplo `cpc` o un valor que empiece con `paid`. Un medio inventado como `anuncio_ig` puede terminar en "Unassigned" (sin asignar).

## Plantilla de UTM para cada canal

Esta tabla sirve como punto de partida: copiala en una planilla, cambiá los nombres de campaña y sumá una columna con el link final.

| Canal | `utm_source` | `utm_medium` | `utm_campaign` | `utm_content` |
| --- | --- | --- | --- | --- |
| Anuncios de Meta | `facebook` | `paid_social` | `{{campaign.name}}` | `{{ad.name}}` |
| Bio de Instagram | `instagram` | `organic_social` | `bio` | `link_principal` |
| Newsletter | `newsletter` | `email` | `liquidacion_verano` | `boton_principal` |
| Email de carrito abandonado | `carrito_abandonado` | `email` | `recupero` | `mail_1` |
| Difusión de WhatsApp | `difusion` | `whatsapp` | `liquidacion_verano` | `mensaje_1` |
| Influencer | `codigo_del_creador` | `influencer` | `lanzamiento_marzo` | `historia` |
| QR en packaging | `packaging` | `qr` | `recompra` | `caja` |

Después del primer envío de cada canal, entrá a GA4 y fijate en qué canal cayó. Si no es el que esperabas, corregí la convención antes de seguir generando links.

## Cómo poner UTM en los anuncios de Meta

En Meta no conviene escribir los nombres a mano: usás parámetros dinámicos, que la plataforma reemplaza por el nombre o el ID real de cada campaña y anuncio. En el Administrador de anuncios de Meta, se cargan en el [campo de parámetros de URL del anuncio](https://www.facebook.com/business/help/1016122818401732).

```
utm_source=facebook&utm_medium=paid_social&utm_campaign={{campaign.name}}&utm_id={{campaign.id}}&utm_term={{adset.name}}&utm_content={{ad.name}}
```

En este esquema usamos `utm_term` para el conjunto de anuncios, así cada nivel de la campaña queda identificado.

Un detalle que suele confundir: según la [documentación para desarrolladores de Meta](https://developers.facebook.com/documentation/ads-commerce/instagram/ads-api/guides/url-tags-for-tracking), los parámetros de nombre toman el que tenía la campaña, el conjunto o el anuncio cuando se publicó por primera vez. Si lo renombrás después, la UTM sigue mandando el anterior. Nombrá bien antes de publicar, algo que también ordena la lectura del [Administrador de anuncios](/blog/meta-ads/administrador-de-anuncios-de-meta/).

En Google Ads el camino es otro. El [etiquetado automático](https://support.google.com/google-ads/answer/3095550?hl=es) agrega el parámetro GCLID y, con la cuenta vinculada a GA4, lleva los datos de campaña y costo sin que armes UTM.

## Cómo ver de dónde vino cada venta

La UTM identifica la visita y el evento de compra identifica la venta: necesitás las dos cosas. Antes de mirar informes, confirmá que GA4 registre la compra (`purchase`) con valor, moneda e ID de transacción.

1. En GA4, abrí el informe de adquisición de tráfico.
2. Elegí como dimensión "Fuente/medio de la sesión" o "Campaña de la sesión".
3. Mirá las compras y los ingresos de cada fila.
4. Para ir venta por venta, armá una exploración que cruce "ID de transacción" con "Fuente/medio de la sesión".
5. Compará el total con las ventas de tu tienda en las mismas fechas.

En Tiendanube, el panel Visitas muestra gráficos por [UTM fuente, medio y campaña](https://ayuda.tiendanube.com/es_AR/123489-estadisticas/como-usar-las-estadisticas-de-visitas-para-entender-el-comportamiento-de-tus-clientes) en los planes Escala y Evolución, y la propia ayuda recomienda cruzar esos datos con las ventas.

> Ejemplo (números inventados): en un mes, `facebook / paid_social` muestra 40 compras por $2.000.000 y `newsletter / email` 15 compras por $900.000. Si en anuncios de Meta gastaste $500.000, el ROAS según GA4 es 4. El email no tiene ese costo de pauta, así que no se compara con la misma cuenta.

Ese número de GA4 no va a coincidir exacto con el de Meta, porque cada herramienta atribuye las ventas con sus propias reglas. Para saber si ese resultado deja plata, compará contra tu [ROAS de equilibrio](/blog/metricas/que-es-el-roas-como-se-calcula/).

## Errores comunes con las UTM

La mayoría de los problemas salen de links armados sin una convención compartida. Revisá estos:

- **UTM en links internos.** No etiquetes el banner de tu home ni el menú: mezclás el origen con el que llegó la persona con uno puesto por vos.
- **Mayúsculas y variantes.** `Facebook`, `facebook` y `FB` parten una misma fuente en tres.
- **Links sin etiquetar.** Un envío de WhatsApp sin UTM puede quedar registrado como tráfico directo y no sabés que fue tuyo.
- **Nombres que nadie entiende.** `camp1` o `prueba_final_2` no dicen nada tres meses después.
- **No probar el link.** Un `?` repetido o una redirección pueden romper la medición sin que la página deje de abrir.

Las UTM tampoco capturan todo. Si alguien ve un anuncio, no hace clic y después entra escribiendo tu dirección, no hay parámetro que lo cuente.

## Qué hacer ahora

1. **Escribí tu convención** en una planilla: fuentes y medios permitidos, formato de campaña y quién crea los links.
2. **Cargá los parámetros dinámicos** en tus anuncios de Meta activos y en los próximos, y etiquetá los links de email y WhatsApp.
3. **Revisá en GA4 a la semana** qué aparece como (not set), "Unassigned" o duplicado, y corregí esos links.
