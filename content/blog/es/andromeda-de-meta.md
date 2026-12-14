---
title: "Andrómeda de Meta: qué cambió en cómo se reparten tus anuncios"
description: "Qué es Andrómeda, en qué etapa de la entrega de anuncios actúa, qué confirmó Meta y qué conviene probar en tu propia cuenta de ecommerce."
slug: andromeda-de-meta
pillar: meta-ads
keyword: andromeda meta
date: 2026-12-14
dateModified: 2026-12-14
author: Gabriel Uccello
draft: false
translation: meta-andromeda-explained
tools: [rentabilidad]
tldr:
  - "Andrómeda es el sistema de aprendizaje automático de Meta para la etapa de recuperación de anuncios: el primer paso, donde pasa de decenas de millones de anuncios candidatos a unos pocos miles (blog de ingeniería de Meta, 2 de diciembre de 2024)."
  - "La recuperación ocurre antes del ranking. Tu anuncio tiene que ser elegido como candidato para una persona antes de que los modelos de ranking decidan si se muestra."
  - "Meta informó +6% de recall en la recuperación y +8% de calidad de anuncios en segmentos seleccionados. No publicó ninguna cifra de ROAS ni de CPA atribuida a Andrómeda."
  - "Meta dice que se espera que la cantidad de creatividades crezca mucho y que más diversidad de candidatos puede mejorar los resultados de los anunciantes. No publicó una regla de cuántas creatividades correr."
  - "Qué hacer: pocos conceptos realmente distintos, medidos contra tu ROAS de equilibrio, sin tomar como regla de Meta lo que dicen las agencias (incluida la nuestra)."
faq:
  - q: "¿Qué es Andrómeda de Meta?"
    a: "Andrómeda es el sistema de aprendizaje automático de Meta para la etapa de recuperación de anuncios, descrito en una nota del blog de ingeniería de Meta del 2 de diciembre de 2024. Esa etapa elige unos pocos miles de anuncios relevantes entre decenas de millones de candidatos, antes de que los modelos de ranking decidan cuáles mostrar."
  - q: "¿Andrómeda es lo mismo que Advantage+?"
    a: "No. Advantage+ es un conjunto de funciones de automatización en las herramientas de anuncios de Meta (audiencias, presupuesto, ubicaciones y creatividades). Andrómeda es el motor de recuperación que trabaja por debajo en la entrega. Meta titula su nota alrededor de Advantage+, pero son cosas distintas, y Andrómeda no se activa ni se desactiva desde la cuenta."
  - q: "¿Cuántas creatividades tengo que correr con Andrómeda?"
    a: "Meta no publicó un número. Su nota dice que se espera un crecimiento en la cantidad de creatividades y que más diversidad de candidatos puede mejorar los resultados. Un criterio razonable es arrancar con tres a cinco conceptos distintos por grupo de productos, medirlos contra el ROAS de equilibrio y sumar más cuando los actuales dejen de rendir."
  - q: "¿Cambiar un texto o un color cuenta como una creatividad nueva?"
    a: "Meta no documentó cómo trata Andrómeda a los anuncios casi idénticos, y no encontramos una declaración oficial al respecto. Muchos profesionales dicen que las ediciones mínimas aportan poco, pero es una opinión, no una regla de Meta. Compará un concepto distinto contra una variación mínima y leé el resultado en el mismo período."
  - q: "¿Andrómeda cambió el rendimiento de los anuncios de ecommerce?"
    a: "Meta publicó mejoras de recall y de calidad de anuncios del sistema de recuperación, no resultados de cuenta para anunciantes. Para saber si tu rendimiento cambió, compará períodos con la misma configuración de atribución y contrastá contra los ingresos totales de la tienda, no solo contra el ROAS que muestra el Administrador de anuncios de Meta."
---

Andrómeda es el sistema de aprendizaje automático que usa Meta para el primer paso de elegir qué anuncios puede ver una persona: la recuperación. Según el [blog de ingeniería de Meta (2 de diciembre de 2024)](https://engineering.fb.com/2024/12/02/production-engineering/meta-andromeda-advantage-automation-next-gen-personalized-ads-retrieval-engine/), pasa de decenas de millones de anuncios candidatos a unos pocos miles, y recién después intervienen los modelos de ranking. Para una tienda online, la consecuencia práctica es que tus anuncios compiten primero por ser elegidos como candidatos, y lo que le das al sistema para elegir importa.

## Qué es Andrómeda de Meta

Andrómeda es el diseño de aprendizaje automático propio de Meta para la recuperación de anuncios. En su nota, Meta define la recuperación como "el primer paso" de su sistema de recomendación de anuncios en varias etapas. La publicación se titula "Meta Andromeda: Supercharging Advantage+ automation with the next-gen personalized ads retrieval engine".

Lo que Meta dice en esa página:

- Selecciona entre "decenas de millones de anuncios candidatos" y deja "unos pocos miles" relevantes.
- Corre sobre chips NVIDIA Grace Hopper, y la nota menciona también los aceleradores propios de Meta (MTIA) como integración futura.
- Organiza los anuncios en un índice jerárquico, pensado para escalar a medida que crece la cantidad de creatividades.
- Espera que la cantidad de creatividades en sus sistemas "crezca significativamente", en parte por las herramientas de IA generativa. Según la nota, en un mes más de un millón de anunciantes usaron esas herramientas para crear más de 15 millones de anuncios.

Andrómeda es infraestructura. No es una opción del Administrador de anuncios de Meta, y nadie puede activarla ni desactivarla para su cuenta.

## En qué etapa de la entrega actúa Andrómeda

Actúa antes del ranking. Según Meta, la entrega tiene dos etapas que importan acá:

1. **Recuperación (Andrómeda).** Del conjunto enorme de anuncios elegibles, el sistema elige unos pocos miles que parecen relevantes para una persona determinada.
2. **Ranking.** Modelos más grandes y complejos puntúan esa lista corta, predicen el valor para la persona y para el anunciante, y definen qué anuncios se muestran.

Meta aclara además que la recuperación maneja alrededor de tres órdenes de magnitud más anuncios que las etapas siguientes. Un anuncio que no es recuperado no llega a los modelos de ranking para esa persona, sin importar su puja o su presupuesto.

## Qué resultados informó Meta

Meta informó mejoras del sistema de recuperación, no mejoras de ROAS para anunciantes. En la misma nota habla de "+6% de recall" en la recuperación, con "+8% de calidad de anuncios en segmentos seleccionados", tras el despliegue en Instagram y Facebook, y de una mejora de más de 3 veces en las consultas de inferencia por segundo del modelo de punta a punta.

Tres límites para leer esos números:

- Son cifras de Meta, de su propio equipo de ingeniería, no mediciones independientes.
- El +8% corresponde a "segmentos seleccionados" y la nota no dice cuáles.
- Ninguna es una cifra de conversiones, CPA o ROAS de un anunciante.

La nota cita también un dato de Advantage+ que a veces se atribuye a Andrómeda: un aumento de 22% en ROAS para anunciantes que no usaban Advantage+ creative y activaron sus funciones de segmentación con IA. Es un resultado de Advantage+, no de Andrómeda, y la página no da período ni metodología. No sirve para proyectar tu cuenta.

## Qué dijo Meta sobre la diversidad de creatividades

Meta confirmó una dirección, no una regla. La nota dice que, hacia adelante, se espera que el modelo de recuperación pase a una función de pérdida autorregresiva para entregar "un conjunto más diverso de anuncios candidatos", y que "una mayor diversidad de anuncios puede mejorar la experiencia de las personas con los anuncios e impulsar mejores resultados para los anunciantes". Es una declaración sobre el diseño futuro del modelo y sus objetivos, no un resultado ya medido.

En otra nota de Meta sobre el período Cyber 5, [Cyber 5 2025: qué funcionó, qué cambió y cómo ganar](https://www.facebook.com/business/news/cyber-5-2025-what-worked) (15 de diciembre de 2025), la empresa informa que los conjuntos de anuncios con al menos una imagen, un video y un video vertical con audio registraron un CPA 7,3% más bajo. La medición es la mediana diaria por anunciante, en anuncios con optimización de compras de todos los sectores, entre el 1 de octubre y el 30 de noviembre de 2025. La nota no aclara contra qué grupo se compara ese 7,3%, así que el dato sirve como pista sobre mezcla de formatos y no como regla.

No encontramos una página oficial de Meta que defina cómo se agrupan o cuentan las creatividades parecidas, ni que recomiende una cantidad de creatividades. Lo que circula sobre "puntajes de similitud" internos o agrupación por ID no está respaldado por lo que leímos en los dominios de Meta. Tomalo como hipótesis.

## Cómo conviene responder si vendés online

Corré menos anuncios, pero más distintos entre sí, y juzgalos con tu margen, no con el humor de la plataforma. Esta sección es nuestra opinión de trabajo en la gestión de cuentas, no una regla de Meta.

1. **Definí qué es "distinto" para tu producto.** Un concepto nuevo cambia el motivo de compra: otro problema, beneficio, prueba, oferta o tipo de cliente. Cambiar el color de un botón o el título sobre la misma imagen no lo es.
2. **Cubrí los formatos que apunta el dato de Meta.** La nota de Cyber 5 compara conjuntos que mezclaban imagen, video y video vertical. Fijate que cada concepto exista en los formatos de tus ubicaciones.
3. **Mantené un número manejable.** Más creatividades reparten el presupuesto y enlentecen el aprendizaje. Arrancá con tres a cinco conceptos por grupo de productos y evaluálos cuando tengan conversiones suficientes para leer.
4. **Juzgá cada concepto contra el ROAS de equilibrio.** Calculalo primero con la [calculadora de rentabilidad](https://brain.worker.ar/herramientas/calculadora-rentabilidad) y la explicación de [qué es el ROAS y cómo se calcula](https://worker.ar/blog/metricas/que-es-el-roas-como-se-calcula/), y comparalo concepto por concepto.
5. **Cuidá la medición.** Las compras tienen que llegar a Meta con su valor, por el píxel y por la API de conversiones, sin duplicados. Sin eso ninguna prueba de creatividades es confiable. El paso a paso está en la [guía de Meta Ads para tiendas online](https://worker.ar/blog/meta-ads/meta-ads-guia-tiendas-online/).

Ejemplo (números inventados): una tienda vende un producto de $60.000 con un margen de contribución de 40%, así que su ROAS de equilibrio es 1 ÷ 0,40 = 2,50. Prueba cuatro conceptos con $500.000 cada uno en el mismo período. El concepto A informa ROAS 2,1, el B 3,4, el C 2,6 y el D 1,8. Solo B y C superan el equilibrio. A y D son candidatos a reemplazar por conceptos nuevos, no por copias editadas de sí mismos.

## Qué probar en tu propia cuenta

Probá las afirmaciones que te importan en lugar de adoptarlas. Tres pruebas baratas resuelven la mayoría de las discusiones:

| Pregunta | Prueba | Qué leer |
| --- | --- | --- |
| ¿Las ediciones mínimas suman? | Mismo conjunto: un concepto nuevo contra una variación mínima de un anuncio existente | Parte del gasto y costo por compra después de la misma cantidad de días |
| ¿Más conceptos ayudan? | Dos conjuntos comparables con 3 conceptos contra 8 | Costo por compra y cuántos conceptos reciben gasto real |
| ¿Importan los formatos? | Un concepto armado como imagen, video y video vertical | Costo por compra por formato, con la misma configuración de atribución |

Mantené fija la configuración de atribución en todas las pruebas. La ventana se elige por conjunto de anuncios en el Administrador de anuncios de Meta, y cambiarla modifica los números que ves ([Acerca de la configuración de atribución, Centro de ayuda para empresas de Meta](https://en-gb.facebook.com/business/help/460276478298895)).

## Qué hacer ahora

1. **Auditá tus creatividades activas.** Listá cada anuncio y escribí una línea con el motivo de compra que lo diferencia. Si dos anuncios comparten la misma línea, son un solo concepto.
2. **Calculá tu ROAS de equilibrio por grupo de productos** y marcá cada concepto como por encima o por debajo de ese número en los últimos 30 días, con la misma configuración de atribución.
3. **Corré una de las tres pruebas de arriba** durante dos a tres semanas, anotá el resultado y recién ahí decidí cuántas creatividades necesita tu cuenta.
