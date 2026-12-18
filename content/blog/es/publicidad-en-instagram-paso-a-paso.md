---
title: "Cómo hacer publicidad en Instagram para vender (paso a paso)"
description: "Cómo anunciar en Instagram desde el Administrador de anuncios de Meta: qué preparar, cómo armar la campaña, cuánto invertir y cómo saber si vende."
slug: publicidad-en-instagram-paso-a-paso
pillar: meta-ads
keyword: como hacer publicidad en instagram
date: 2026-12-18
dateModified: 2026-12-18
author: Gabriel Uccello
draft: false
tldr:
  - "La publicidad en Instagram se hace desde el Administrador de anuncios de Meta: creás una campaña con objetivo de ventas, un conjunto de anuncios (presupuesto, audiencia, ubicaciones) y varios anuncios."
  - "Antes de invertir, calculá tu techo de costo por compra: el margen de contribución de una venta. Si pagás más que eso por venta en anuncios, perdés plata."
  - "Instalá la medición (píxel de Meta y API de conversiones) y probá que las compras lleguen con su valor. Sin eso el sistema optimiza a ciegas."
  - "Según la ayuda de Meta, un conjunto sale del aprendizaje con unos 50 eventos de optimización. Presupuesto aproximado de la primera semana: 50 × tu costo por compra esperado."
  - "Una vez que la campaña corre, revisala todos los días sin editar lo que funciona y compará el gasto con las ventas reales de tu tienda."
tools: [conversion, rentabilidad]
faq:
  - q: "¿Cómo hacer publicidad en Instagram desde cero?"
    a: "Conviene tener tu cuenta de Instagram como profesional, conectada a una página de Facebook y a una cuenta publicitaria. Después instalá la medición en tu tienda y creá una campaña de ventas en el Administrador de anuncios de Meta. Elegí presupuesto, audiencia, ubicaciones y creatividades, y revisá los resultados contra tu costo por compra máximo."
  - q: "¿Conviene promocionar una publicación o usar el Administrador de anuncios?"
    a: "Promocionar una publicación es más rápido, pero te da menos control sobre objetivo, ubicaciones y evento de optimización. Para vender en una tienda online conviene el Administrador de anuncios de Meta, donde elegís el objetivo de ventas y medís compras. Promocionar sirve para probar qué contenido tiene respuesta antes de armar la campaña."
  - q: "¿Cuánto hay que invertir en publicidad en Instagram para empezar?"
    a: "No hay un monto único. Depende de cuánto cuesta cada compra en tu cuenta. Meta indica que un conjunto de anuncios sale del aprendizaje con unos 50 eventos de optimización. Multiplicá 50 por tu costo por compra esperado para saber cuánta plata necesitás en la primera semana, y dividila por 7 para el presupuesto diario."
  - q: "¿Por qué mis anuncios de Instagram no venden?"
    a: "Las causas más comunes están antes del anuncio: una tienda que no convierte, un costo por compra por encima de tu margen o medición incompleta. Revisá primero tu tasa de conversión y tu ROAS de equilibrio. Si ambos están bien, probá creatividades nuevas, porque un anuncio que se repite mucho se agota y sube el costo por compra."
  - q: "¿Cuánto tarda en aprobarse un anuncio de Instagram?"
    a: "Meta revisa cada anuncio contra sus Normas de publicidad antes de mostrarlo. Según su ayuda, la mayoría se revisa en 24 horas, aunque algunos tardan más. Si pasó ese plazo, revisá si quedó rechazado o si la cuenta tiene un aviso, y evitá duplicarlo varias veces mientras esperás."
---

Para hacer publicidad en Instagram y vender, creás los anuncios en el Administrador de anuncios de Meta, con un objetivo de ventas, un presupuesto y varias creatividades, y los medís contra lo que realmente podés pagar por cada venta. Esa cuenta se hace antes de gastar: tu techo de costo por compra es el margen de contribución de la venta. Todo lo demás (audiencia, formato, texto) importa menos que llegar a la primera campaña con ese número claro y la medición funcionando.

## Qué necesitás tener listo antes de anunciar en Instagram

Antes de crear la campaña hay cuatro cosas para ordenar, porque ninguna se arregla subiendo el presupuesto:

1. **Una cuenta de Instagram profesional**, conectada a una página de Facebook y a una cuenta publicitaria con el método de pago al día.
2. **Una tienda que convierte.** Si la ficha de producto, el envío o el checkout espantan al visitante, el anuncio solo te hace pagar más por ese problema. La [calculadora de conversión de Worker Brain](https://brain.worker.ar/herramientas/calculadora-conversion) te muestra qué tasa necesitás.
3. **Un techo de costo por compra.** Es el margen de contribución de una venta (precio sin IVA menos costo, envío y comisión de cobro).
4. **Medición instalada.** El píxel de Meta y la API de conversiones, con las compras llegando con su valor.

Si alguno falla, arreglalo primero. En las cuentas que manejamos, la mayoría de los "los anuncios no venden" se explican en el punto 2, 3 o 4, no en el anuncio.

## Cómo calcular cuánto podés pagar por una venta

El techo de costo por compra es lo que te queda de cada venta después de los costos variables, y es el límite de lo que podés pagar en anuncios sin perder plata en esa venta. El cálculo tiene tres pasos:

1. **Margen de contribución en pesos** = precio sin IVA − costo del producto − envío − comisión de cobro.
2. **Techo de costo por compra** = ese margen en pesos.
3. **ROAS de equilibrio** = precio sin IVA ÷ margen en pesos (es lo mismo que 1 ÷ margen porcentual).

Ejemplo (números inventados para ilustrar el método): vendés un producto a $30.000 sin IVA y, descontados costo, envío y comisión, te quedan $9.000. Tu techo de costo por compra es $9.000 y tu ROAS de equilibrio es 30.000 ÷ 9.000 = 3,33. Si por cada venta pagás más de $9.000 en anuncios, perdés plata en esa venta, aunque el panel muestre un ROAS que parece sano. La definición completa del indicador está en [qué es el ROAS y cómo se calcula](https://worker.ar/blog/metricas/que-es-el-roas-como-se-calcula/), y podés hacer la cuenta con tus costos en la [calculadora de rentabilidad de Worker Brain](https://brain.worker.ar/herramientas/calculadora-rentabilidad).

## Cómo instalar la medición antes de la primera campaña

Meta optimiza con los eventos que le llegan, así que si las compras no llegan, o llegan sin valor, el sistema trabaja con datos incompletos. Lo mínimo es:

1. Píxel de Meta instalado en la tienda, con los eventos de ver producto, agregar al carrito, iniciar pago y compra.
2. API de conversiones enviando los mismos eventos desde el servidor, con un identificador común para que cada compra se cuente una sola vez.
3. Una compra de prueba para confirmar que aparece en el Administrador de anuncios con su valor.

Si tu tienda está en Tiendanube o en otra plataforma, la integración con Meta suele resolver los pasos 1 y 2. El paso 3 lo tenés que hacer vos. El detalle de cómo se arma la medición está en la [guía de Meta Ads para tiendas online](https://worker.ar/blog/meta-ads/meta-ads-guia-tiendas-online/).

## Cómo crear la campaña de Instagram paso a paso

Una campaña que vende se arma en tres niveles dentro del Administrador de anuncios de Meta, y cada uno resuelve una decisión distinta. Los nombres de las opciones pueden cambiar con las actualizaciones de la plataforma, así que guiate por la función y no por el texto exacto del botón.

1. **Campaña: elegí el objetivo de ventas.** Si tu meta es que compren en la tienda, el objetivo tiene que estar alineado con compras, no con interacciones ni alcance. Un objetivo equivocado optimiza hacia gente que da "me gusta", no hacia gente que compra.
2. **Conjunto de anuncios: presupuesto, ubicaciones y audiencia.** Definí el evento que Meta tiene que conseguir (compra), un presupuesto diario y dónde se muestran los anuncios. Instagram está entre las ubicaciones disponibles: podés dejar las automáticas o elegir solo Instagram (feed, Stories, Reels) si querés aislar su resultado.
3. **Anuncio: creatividades y texto.** Subí varias piezas distintas entre sí (no cinco variantes de la misma foto), con un texto corto, una oferta clara y el enlace a la ficha de producto o a una colección.
4. **Revisá la vista previa por ubicación.** Un video vertical que se ve bien en Stories puede quedar recortado en el feed. Verificá cómo se ve en cada lugar antes de publicar.
5. **Publicá y esperá la revisión.** Meta revisa cada anuncio contra sus [Normas de publicidad](https://transparency.meta.com/policies/ad-standards/) y, según su [ayuda sobre anuncios "En revisión"](https://www.facebook.com/business/help/204798856225114), la mayoría se revisa en 24 horas.

## Qué diferencia hay entre promocionar una publicación y crear un anuncio

Promocionar una publicación es la vía rápida desde la app de Instagram: elegís un post que ya existe y le ponés presupuesto. Sirve para saber qué contenido genera respuesta, pero para vender en una tienda online lo habitual es crear el anuncio en el Administrador de anuncios de Meta, porque ahí elegís el objetivo de ventas, la ubicación, el evento de optimización y varias creatividades a la vez.

Una forma práctica de combinarlos: usá las publicaciones orgánicas que mejor responden como material para los anuncios, y armá la campaña de ventas con esas piezas.

## Cuánto invertir para empezar

El presupuesto mínimo útil es el que alcanza para que Meta consiga suficientes compras. Según la [ayuda de Meta sobre la fase de aprendizaje](https://www.facebook.com/business/help/112167992830700), un conjunto de anuncios sale de ese período al acumular alrededor de 50 eventos de optimización después de su [última edición significativa](https://www.facebook.com/business/help/942374239243867). Con eso se estima el presupuesto de la primera semana:

1. **Estimá tu costo por compra esperado** (si no tenés historial, usá tu techo como referencia máxima).
2. **Multiplicalo por 50.** Es el gasto aproximado para salir del aprendizaje.
3. **Dividilo por 7** para el presupuesto diario.

Ejemplo (inventado): si esperás pagar $6.000 por compra, 50 × $6.000 = $300.000 por semana, es decir unos $42.900 por día. Si ese número te queda grande, la salida no es dividir el presupuesto en cinco conjuntos con $8.000 cada uno, sino concentrarlo en uno o dos para que cada conjunto junte suficientes eventos.

## Cómo saber si la publicidad en Instagram está vendiendo

La campaña vende cuando el costo por compra queda por debajo de tu techo durante varios días seguidos, medido contra las ventas reales. Dos números conviene mirar juntos: el costo por compra y la tasa de conversión de la tienda, porque el segundo explica muchas veces al primero.

Ejemplo (inventado): tu techo es $9.000 y cada visita desde Instagram te cuesta $300. Con 1.000 visitas gastás $300.000.

| Tasa de conversión | Compras | Costo por compra | Contra el techo ($9.000) |
| --- | --- | --- | --- |
| 2% | 20 | $15.000 | Por encima, perdés plata |
| 3% | 30 | $10.000 | Por encima, todavía perdés |
| 4% | 40 | $7.500 | Por debajo, ganás margen |

El mismo anuncio, con el mismo costo por visita, pasa de perder a ganar solo por mejorar la conversión de la tienda. Por eso, antes de culpar al anuncio, mirá la ficha de producto, los costos de envío y el checkout.

Para el seguimiento diario, la regla es mirar sin tocar: gasto, entrega, rechazos, costo por compra y frecuencia, como detallamos en [qué mirar todos los días en el Administrador de anuncios de Meta](https://worker.ar/blog/meta-ads/administrador-de-anuncios-de-meta/). Y una vez al mes, comparar el gasto total en anuncios contra las ventas totales de la tienda, porque Meta atribuye con su propio modelo y no siempre coincide con tu panel de ventas.

## Errores frecuentes al empezar

- **Anunciar sin saber el margen.** Sin techo de costo por compra, no hay forma de decir si una campaña funciona.
- **Elegir un objetivo de interacción para vender.** Optimiza hacia quienes reaccionan, no hacia quienes compran.
- **Editar todo cada día.** Cada edición grande puede reiniciar el aprendizaje del conjunto.
- **Usar una sola creatividad.** Cuando se repite mucho, se agota y el costo por compra sube.
- **Medir solo dentro de Instagram.** Una venta puede aparecer también en Google Ads o en GA4. Cruzá siempre con las ventas de la tienda.

## Qué hacer ahora

1. **Calculá tu techo de costo por compra** con el margen de tus 3 productos más vendidos y anotalo.
2. **Hacé una compra de prueba** en tu tienda y confirmá que llega al Administrador de anuncios con su valor.
3. **Creá una campaña de ventas con un solo conjunto de anuncios y 3 o 4 creatividades distintas**, con un presupuesto diario calculado con la fórmula de arriba, y durante 7 días solo registrá los números sin editar.
