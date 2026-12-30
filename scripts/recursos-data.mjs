// Contenido de los lead magnets (worker.ar/recursos/<slug>/) y de /herramientas/. Solo español.
// Regla editorial: voseo rioplatense, sin metricas ni porcentajes inventados, sin em dashes.
// El lint (npm run check) revisa em dash, frases prohibidas y signos de porcentaje en estas paginas.
import { RECURSOS } from '../src/lead-utils.js';

const BRAIN = 'https://brain.worker.ar/herramientas/';

// Estructura de cada recurso:
//   intro[]            parrafos antes de "Como usarla"
//   uso[]              pasos de "Como usarla"
//   nota               aviso corto debajo de los pasos (opcional)
//   introTable         tabla para completar dentro de la intro (opcional)
//   blocks[]           el primero se muestra completo; el resto se desbloquea con el mail
//     block: { id, h, intro, link?, specs?: [[label, texto]], items?: [{ t, rows?: [[label, texto]] }], table?: { cols, rows } }
//   cierre             { h, p } antes del boton al diagnostico
export const RECURSOS_PAGES = [
  {
    slug: 'auditoria-meta-ads',
    name: RECURSOS['auditoria-meta-ads'],
    pill: 'Planilla gratis',
    description: 'Checklist para auditar tu cuenta de Meta Ads: medición, estructura, creativos, catálogo, presupuesto y contraste con las ventas reales de la tienda.',
    lead: 'Revisá tu cuenta de Meta Ads bloque por bloque. Cada punto dice qué mirar, dónde se ve en el Administrador de anuncios y qué hacer si está mal.',
    intro: [
      'Es la lista que usamos cuando abrimos una cuenta de Meta Ads por primera vez. Está pensada para tiendas online. Los puntos de catálogo aplican solo si vendés con catálogo.',
    ],
    uso: [
      'Entrá al Administrador de anuncios con permisos de administrador.',
      'Andá en orden. Si la medición está mal, lo que sigue no se puede interpretar.',
      'Tildá cada punto cuando lo verificaste y anotá lo que encontraste. Arreglá primero lo de medición.',
    ],
    nota: 'Meta cambia los nombres de los menús seguido. Si no encontrás alguno, usá el buscador del Administrador.',
    blocks: [
      {
        id: 'medicion', h: '1. Medición',
        intro: 'Si Meta no recibe bien las compras, el algoritmo optimiza a ciegas. Empezá por acá.',
        items: [
          { t: 'Píxel instalado y disparando', rows: [
            ['Qué mirar', 'Que el píxel esté activo y reciba los eventos de la tienda: ver contenido, agregar al carrito, iniciar pago y compra.'],
            ['Dónde se ve', 'Administrador de eventos, tu píxel, pestaña Resumen. También sirve la extensión Meta Pixel Helper para Chrome.'],
            ['Si está mal', 'Reinstalalo desde la integración nativa de tu tienda (Tiendanube o Shopify) y probá de nuevo navegando y comprando vos.'],
          ] },
          { t: 'API de conversiones activa', rows: [
            ['Qué mirar', 'Que los eventos lleguen también desde el servidor, no solo desde el navegador.'],
            ['Dónde se ve', 'Administrador de eventos, Resumen: cada evento indica si se recibió desde el navegador, desde el servidor o desde los dos.'],
            ['Si está mal', 'Activala desde la integración de tu tienda o con tu partner técnico. Sin ella se pierden compras que el navegador no llega a reportar.'],
          ] },
          { t: 'Eventos deduplicados', rows: [
            ['Qué mirar', 'Que una misma compra enviada por el navegador y por el servidor cuente una sola vez. Eso se logra con el mismo ID de evento en los dos canales.'],
            ['Dónde se ve', 'Administrador de eventos, evento Compra, detalle: estado de deduplicación y advertencias. Controlá también que las compras de Meta no superen los pedidos reales de la tienda en el mismo período.'],
            ['Si está mal', 'Enviá el mismo ID de evento por los dos canales. Si usás integración nativa, revisá que no haya otro píxel o app que también mande compras.'],
          ] },
          { t: 'Dominio verificado', rows: [
            ['Qué mirar', 'Que el dominio de la tienda esté verificado en tu cuenta de negocio de Meta.'],
            ['Dónde se ve', 'Configuración del negocio, Seguridad de la marca, Dominios.'],
            ['Si está mal', 'Verificalo con el registro DNS o la metaetiqueta que te indica Meta, y revisá que el píxel y la cuenta publicitaria pertenezcan a ese negocio.'],
          ] },
          { t: 'Eventos priorizados', rows: [
            ['Qué mirar', 'Que Compra sea el evento por el que optimizan tus campañas de ventas. Si tu cuenta todavía pide ordenar los eventos del dominio, que Compra esté primera.'],
            ['Dónde se ve', 'Administrador de eventos, Configuración, configuración de eventos web (o medición de eventos agregados, según tu cuenta).'],
            ['Si está mal', 'Poné Compra primero y después, en este orden, Iniciar pago, Agregar al carrito y Ver contenido.'],
          ] },
          { t: 'Calidad de coincidencia de eventos', rows: [
            ['Qué mirar', 'Cuántos datos del cliente (mail, teléfono) acompañan a cada evento para que Meta lo asocie con una persona.'],
            ['Dónde se ve', 'Administrador de eventos, evento Compra, calidad de coincidencia de eventos.'],
            ['Si está mal', 'Mandá más parámetros del cliente por la API de conversiones, siempre cifrados como pide Meta.'],
          ] },
        ],
      },
      {
        id: 'estructura', h: '2. Estructura de la cuenta',
        intro: 'Una cuenta ordenada tiene pocas campañas con un propósito claro cada una.',
        items: [
          { t: 'Cantidad de campañas y conjuntos', rows: [
            ['Qué mirar', 'Cuántas campañas y conjuntos activos tenés y si cada uno cumple una función distinta: captación, retargeting, catálogo.'],
            ['Dónde se ve', 'Administrador de anuncios, pestaña Campañas, filtro de entrega Activas.'],
            ['Si está mal', 'Si hay varias campañas con el mismo objetivo y el mismo público, el presupuesto se parte en pedazos chicos. Unificá y dejá menos estructuras con más presupuesto cada una.'],
          ] },
          { t: 'Presupuesto de campaña (CBO) o por conjunto (ABO)', rows: [
            ['Qué mirar', 'Si el presupuesto está a nivel campaña o a nivel conjunto, y si esa decisión es intencional.'],
            ['Dónde se ve', 'En cada campaña, columna Presupuesto: figura el de la campaña o el de cada conjunto.'],
            ['Si está mal', 'CBO deja que Meta reparta entre conjuntos. ABO sirve cuando necesitás controlar cuánto va a cada público o estás haciendo una prueba. Elegí uno por campaña y no los mezcles sin motivo.'],
          ] },
          { t: 'Fase de aprendizaje', rows: [
            ['Qué mirar', 'Conjuntos que figuran en Aprendizaje limitado o que no salen de Aprendizaje.'],
            ['Dónde se ve', 'Pestaña Conjuntos de anuncios, columna Entrega.'],
            ['Si está mal', 'Suele indicar poco presupuesto para el costo de cada compra, demasiados conjuntos o ediciones frecuentes. Unificá conjuntos, subí presupuesto y dejá de editar mientras aprende.'],
          ] },
          { t: 'Solapamiento de públicos', rows: [
            ['Qué mirar', 'Conjuntos que le muestran anuncios a las mismas personas, o captación que no excluye a los compradores.'],
            ['Dónde se ve', 'Administrador de anuncios, Públicos: seleccioná dos o más y usá la opción de superposición de públicos. Si tu cuenta no la tiene, compará a mano las exclusiones de cada conjunto.'],
            ['Si está mal', 'Excluí compradores y visitantes recientes de las campañas de captación, y evitá que dos conjuntos de retargeting compitan por la misma gente.'],
          ] },
        ],
      },
      {
        id: 'creativos', h: '3. Creativos',
        intro: 'Los creativos son la palanca que más mueve el resultado una vez que la medición está bien.',
        items: [
          { t: 'Anuncios activos por conjunto', rows: [
            ['Qué mirar', 'Cuántos anuncios activos tiene cada conjunto.'],
            ['Dónde se ve', 'Pestaña Anuncios, filtro Activos, ordenados por conjunto.'],
            ['Si está mal', 'Con un solo anuncio Meta no tiene con qué probar. Con más de los que podés revisar uno por uno, el gasto se reparte y no sabés qué funciona. Dejá una cantidad que puedas leer anuncio por anuncio.'],
          ] },
          { t: 'Formatos 1:1, 4:5 y 9:16', rows: [
            ['Qué mirar', 'Que cada anuncio tenga versión para feed (1:1 o 4:5) y para Stories y Reels (9:16).'],
            ['Dónde se ve', 'En cada anuncio, Vista previa por ubicación. Para ver dónde se gasta: Desgloses, Por entrega, Ubicación.'],
            ['Si está mal', 'Si una ubicación gasta con una imagen mal recortada, subí la versión correcta del formato. No lo resuelvas apagando ubicaciones sin antes mirar los resultados.'],
          ] },
          { t: 'Frecuencia', rows: [
            ['Qué mirar', 'Cuántas veces, en promedio, vio cada persona tus anuncios en el período.'],
            ['Dónde se ve', 'Columna Frecuencia (Personalizar columnas, Entrega), con el rango de fechas que estás auditando.'],
            ['Si está mal', 'Si la frecuencia sube y el costo por compra sube con ella, el público se está saturando. Renová creativos o ampliá el público.'],
          ] },
          { t: 'Fatiga creativa', rows: [
            ['Qué mirar', 'Anuncios que antes andaban bien y fueron cayendo: el CTR de enlace baja y el costo por compra sube con un gasto parecido.'],
            ['Dónde se ve', 'Pestaña Anuncios, comparando dos períodos (por ejemplo los últimos 30 días contra los 30 anteriores), con las columnas CTR de enlace, costo por compra y frecuencia.'],
            ['Si está mal', 'Reemplazalos por variantes nuevas del mismo ángulo y sumá ángulos distintos. Apagá un anuncio cuando ya tenés recambio listo.'],
          ] },
          { t: 'Variedad de ángulos', rows: [
            ['Qué mirar', 'Si los anuncios dicen todos lo mismo con distinto diseño, o si hay ángulos distintos: beneficio, objeción, prueba social, oferta, uso del producto.'],
            ['Dónde se ve', 'Pestaña Anuncios, mirando las creatividades una al lado de la otra.'],
            ['Si está mal', 'Armá una grilla de ángulos y producí al menos un anuncio por cada uno.'],
          ] },
        ],
      },
      {
        id: 'catalogo', h: '4. Catálogo (solo si vendés con catálogo)',
        intro: 'Si tu tienda no usa catálogo en Meta, salteá este bloque.',
        items: [
          { t: 'Feed sin errores', rows: [
            ['Qué mirar', 'Productos con errores o advertencias de precio, disponibilidad, imagen o link.'],
            ['Dónde se ve', 'Administrador de comercio, Catálogo, Diagnóstico.'],
            ['Si está mal', 'Corregí el dato en la ficha del producto de tu tienda y esperá la próxima actualización del feed. Si el error persiste, revisá la conexión entre la tienda y el catálogo.'],
          ] },
          { t: 'Conjuntos de productos armados', rows: [
            ['Qué mirar', 'Que existan conjuntos con criterio (más vendidos, novedades, por categoría) y no se muestre todo el catálogo sin ordenar.'],
            ['Dónde se ve', 'Administrador de comercio, Catálogo, Conjuntos.'],
            ['Si está mal', 'Armá conjuntos por categoría o por producto estrella y asignalos a campañas distintas.'],
          ] },
          { t: 'Ventas Advantage+ catálogo', rows: [
            ['Qué mirar', 'Si hay campañas de ventas con catálogo activas, qué conjunto de productos usan y a qué público.'],
            ['Dónde se ve', 'Administrador de anuncios, Campañas: objetivo Ventas con catálogo conectado. En Administrador de comercio, el diagnóstico de eventos muestra si el ID de producto del píxel coincide con el del feed.'],
            ['Si está mal', 'Si no tenés ninguna, es un formato para sumar. Si la tenés, revisá que el catálogo conectado sea el correcto y que cada evento del píxel envíe el ID del producto.'],
          ] },
        ],
      },
      {
        id: 'presupuesto', h: '5. Presupuesto y puja',
        intro: 'Acá se ve si el dinero va a donde vende o a donde es más fácil gastar.',
        items: [
          { t: 'Distribución del gasto', rows: [
            ['Qué mirar', 'Cuánto va a captación, a retargeting y a catálogo, y si ese reparto responde a lo que realmente vende.'],
            ['Dónde se ve', 'Pestaña Campañas, columna Importe gastado, con el rango de 30 días.'],
            ['Si está mal', 'Un retargeting con mucho gasto suele estar comprando ventas que iban a pasar igual. Contrastalo con las ventas de la tienda en el bloque 6.'],
          ] },
          { t: 'Estrategia de puja', rows: [
            ['Qué mirar', 'Qué estrategia usa cada conjunto: volumen más alto, objetivo de costo, ROAS mínimo o tope de puja.'],
            ['Dónde se ve', 'Conjunto de anuncios, Editar, Optimización y entrega, Estrategia de puja.'],
            ['Si está mal', 'Si hay un tope u objetivo muy exigente y el conjunto no gasta, aflojalo. El ROAS mínimo conviene usarlo recién cuando conocés tu ROAS de equilibrio (bloque 6).'],
          ] },
          { t: 'Presupuesto suficiente por conjunto', rows: [
            ['Qué mirar', 'Que el presupuesto diario de cada conjunto alcance para conseguir compras todos los días y salir del aprendizaje.'],
            ['Dónde se ve', 'Pestaña Conjuntos de anuncios, columnas Resultados y Costo por resultado.'],
            ['Si está mal', 'Reducí la cantidad de conjuntos o subí el presupuesto de los que sí venden.'],
          ] },
          { t: 'Frecuencia de cambios', rows: [
            ['Qué mirar', 'Cuántas veces se editaron presupuestos, públicos y anuncios en los últimos días.'],
            ['Dónde se ve', 'Historial de actividad de la cuenta en el Administrador de anuncios.'],
            ['Si está mal', 'Las ediciones grandes reinician el aprendizaje. Hacé cambios chicos y espaciados.'],
          ] },
        ],
      },
      {
        id: 'contraste', h: '6. Contraste con las ventas reales de la tienda',
        intro: 'El número de Meta es el de la plataforma. Lo que importa es lo que entró a tu tienda y lo que te quedó después de costos.',
        link: { href: BRAIN + 'calculadora-rentabilidad', label: 'Calculá tu ROAS de equilibrio con la calculadora de rentabilidad de Worker Brain' },
        items: [
          { t: 'ROAS de la plataforma contra ventas de la tienda', rows: [
            ['Qué mirar', 'El valor de compras que reporta Meta contra las ventas del panel de tu tienda en el mismo período, con el mismo huso horario y sin pedidos cancelados.'],
            ['Dónde se ve', 'En Meta: columnas Valor de conversión de compras y ROAS de compras, anotando la ventana de atribución. En la tienda: reporte de ventas de Tiendanube o Shopify.'],
            ['Si está mal', 'Si Meta reporta mucho más que la tienda, buscá eventos duplicados (bloque 1) o una atribución muy amplia. Si reporta menos, puede faltar la API de conversiones o haber ventas que entran por otros canales.'],
          ] },
          { t: 'ROAS de equilibrio', rows: [
            ['Qué mirar', 'El ROAS mínimo para no perder plata. Se calcula como 1 dividido el margen de contribución, que es lo que te queda de cada peso vendido después del costo del producto, comisiones, envíos e impuestos, antes de publicidad.'],
            ['Dónde se ve', 'Con tus costos y la calculadora de rentabilidad de Worker Brain.'],
            ['Si está mal', 'Si tu ROAS está por debajo del de equilibrio, la campaña pierde plata aunque otras métricas se vean bien. Si está por encima y la tienda no lo refleja, volvé al punto anterior.'],
          ] },
          { t: 'ROAS general de la tienda', rows: [
            ['Qué mirar', 'Ventas totales de la tienda del período divididas por el gasto total en publicidad de todas las plataformas.'],
            ['Dónde se ve', 'Panel de ventas de la tienda y el gasto de cada plataforma publicitaria.'],
            ['Si está mal', 'Si cae mientras el ROAS de Meta se mantiene, Meta se está atribuyendo ventas que vienen de otro lado.'],
          ] },
        ],
        table: {
          h: 'Completá con tus números',
          cols: ['Dato', 'Valor'],
          rows: [
            'Período revisado', 'Gasto en Meta', 'Valor de compras según Meta', 'Ventas de la tienda en el mismo período',
            'Margen de contribución', 'ROAS de equilibrio (1 ÷ margen)', 'ROAS de Meta', 'ROAS general de la tienda',
          ],
        },
      },
    ],
    cierre: {
      h: '¿Querés que la hagamos con vos?',
      p: 'Si encontraste cosas rotas y no sabés por dónde seguir, pedí el diagnóstico gratis. Miramos tu cuenta y te decimos qué tocaríamos primero.',
    },
  },

  {
    slug: 'checklist-flujos-email',
    name: RECURSOS['checklist-flujos-email'],
    pill: 'Checklist gratis',
    description: 'Qué flujos automáticos tiene que tener tu ecommerce: disparador, cantidad de mails, timing y contenido de cada uno, más entregabilidad y WhatsApp.',
    lead: 'Los flujos automáticos venden sin que armes una campaña cada vez. Esta lista dice qué flujos tener, con qué disparador, cuántos mails, en qué momento y con qué contenido.',
    intro: [
      'Sirve con Perfit, Klaviyo o la herramienta de email que uses, conectada a Tiendanube o Shopify. Esas tiendas mandan los eventos (carrito, checkout, pedido) que activan cada flujo, así que revisá que la integración esté bien conectada.',
      'Las cantidades y los tiempos son un punto de partida. Ajustalos con el ritmo de compra de tu producto.',
    ],
    uso: [
      'Marcá cuáles de estos flujos ya tenés activos.',
      'Compará cada uno con la ficha: disparador, cantidad, tiempos y contenido.',
      'Si tenés que elegir por dónde empezar, arrancá por bienvenida y carrito abandonado. Parten de alguien que ya mostró interés.',
    ],
    blocks: [
      {
        id: 'bienvenida', h: '1. Bienvenida',
        intro: 'Es el primer contacto con alguien que acaba de darte su mail.',
        specs: [
          ['Disparador', 'Alguien se suscribe desde el popup, el formulario del pie de la tienda o el checkout, con permiso para recibir mails.'],
          ['Cantidad sugerida', '3 mails.'],
          ['Timing', 'El primero al instante, el segundo a los 2 días y el tercero a los 5 días.'],
          ['Qué lleva', 'Mail 1: da la bienvenida y entrega lo que prometía el formulario (cupón, guía o aviso de lanzamientos). Mail 2: los productos más vendidos y las razones para elegirte, como envíos, cambios y cuotas. Mail 3: reseñas reales de clientes y la forma de escribirte.'],
        ],
        items: [
          { t: 'El primer mail entrega lo prometido sin pasos extra' },
          { t: 'Si ofrecés cupón, tiene vencimiento y se usa una sola vez' },
          { t: 'Quien ya compró no recibe el mail de primera compra' },
          { t: 'Probaste el flujo completo con tu propio mail antes de activarlo' },
        ],
      },
      {
        id: 'carrito', h: '2. Carrito abandonado',
        intro: 'Alguien llegó hasta el checkout y no terminó. Es el flujo con más intención de compra.',
        specs: [
          ['Disparador', 'La persona inició el checkout o agregó productos al carrito, dejó su mail y no completó la compra.'],
          ['Cantidad sugerida', '3 mails.'],
          ['Timing', 'El primero a la hora, el segundo a las 24 horas y el tercero a las 72 horas.'],
          ['Qué lleva', 'Mail 1: recordatorio simple con foto, nombre y precio del producto y un botón directo al carrito. Mail 2: respuestas a las dudas de compra (envío, cuotas, cambios, medios de pago). Mail 3: último aviso, con una urgencia real (poco stock, cierre de una promo) o un incentivo solo si tu margen lo permite.'],
        ],
        items: [
          { t: 'El flujo se corta apenas la persona compra' },
          { t: 'El botón lleva al carrito armado y no a la home' },
          { t: 'No se pisa con el mail de recuperación que traiga tu tienda: dejá activo uno solo' },
          { t: 'Se ve bien en el celular' },
          { t: 'Medís aparte las compras que salen de este flujo' },
        ],
      },
      {
        id: 'navegacion', h: '3. Navegación abandonada',
        intro: 'Alguien miró productos y no agregó nada al carrito. Tiene menos intención que el carrito, así que el tono es más suave.',
        specs: [
          ['Disparador', 'Una persona que identificás por mail miró un producto o una categoría y no agregó nada al carrito.'],
          ['Cantidad sugerida', '1 o 2 mails.'],
          ['Timing', 'El primero unas horas después de la visita y el segundo al día siguiente, si no volvió.'],
          ['Qué lleva', 'El producto o la categoría que miró, dos o tres alternativas parecidas y una razón concreta para volver: reseñas, envío o stock.'],
        ],
        items: [
          { t: 'Solo se dispara a personas que identificás por mail' },
          { t: 'Excluye a quien ya está en el flujo de carrito abandonado, para no mandar dos mails por lo mismo' },
          { t: 'Una persona no recibe este flujo más de una vez en el período que definas' },
        ],
      },
      {
        id: 'postcompra', h: '4. Post-compra',
        intro: 'Después de la compra empieza la relación. Un buen post-compra baja las consultas y prepara la recompra.',
        specs: [
          ['Disparador', 'El pedido se paga.'],
          ['Cantidad sugerida', '3 o 4 mails, además de la confirmación del pedido que manda la tienda.'],
          ['Timing', 'Agradecimiento al pagar, aviso con el código de seguimiento cuando se despacha, pedido de reseña unos días después de que llega el producto y sugerencia de productos complementarios.'],
          ['Qué lleva', 'Qué esperar (plazos y seguimiento), cómo usar o cuidar el producto, un pedido de reseña de un solo clic y los productos que se usan junto con el que compró.'],
        ],
        items: [
          { t: 'El mail de despacho lleva el link de seguimiento' },
          { t: 'El pedido de reseña sale después de la entrega y no antes' },
          { t: 'Los complementos que sugerís tienen sentido con lo que compró' },
          { t: 'Hay un mail o un link claro para resolver problemas con el pedido' },
        ],
      },
      {
        id: 'recompra', h: '5. Recompra y reposición',
        intro: 'Vender de nuevo a un cliente cuesta menos que conseguir uno nuevo.',
        specs: [
          ['Disparador', 'Pasó el tiempo en que tu producto suele agotarse o en que tus clientes suelen volver a comprar.'],
          ['Cantidad sugerida', '1 o 2 mails.'],
          ['Timing', 'Calculá el plazo con tus pedidos: cuánto pasa entre la primera y la segunda compra de los clientes que repiten. Mandá el mail un poco antes de ese punto.'],
          ['Qué lleva', 'El producto que compró, la forma más fácil de repetir el pedido y una novedad que le sirva.'],
        ],
        items: [
          { t: 'Definiste el plazo con datos de tu tienda y no a ojo' },
          { t: 'Para productos que no se consumen (ropa, muebles), el disparador es una novedad o un complemento y no la reposición' },
          { t: 'El mail lleva directo a repetir el pedido' },
        ],
      },
      {
        id: 'winback', h: '6. Win-back',
        intro: 'Es el flujo para clientes que dejaron de comprar y de abrir mails.',
        specs: [
          ['Disparador', 'Un cliente sin compras y sin aperturas durante un plazo que definís según tu ciclo de recompra.'],
          ['Cantidad sugerida', '2 o 3 mails.'],
          ['Timing', 'Separados por varios días entre sí.'],
          ['Qué lleva', 'Mail 1: un "hace tiempo que no nos vemos" con novedades. Mail 2: una razón para volver, como un lanzamiento o un beneficio. Mail 3: preguntar si quiere seguir recibiendo tus mails. A quien no responde lo sacás de la lista activa.'],
        ],
        items: [
          { t: 'El plazo de inactividad está definido y escrito' },
          { t: 'El flujo se corta si la persona compra o abre un mail' },
          { t: 'Quien no responde al último mail sale de la lista activa' },
        ],
      },
      {
        id: 'entregabilidad', h: '7. Entregabilidad',
        intro: 'Un flujo perfecto no sirve si los mails caen en spam. Estos puntos se revisan una vez y después cada tanto.',
        items: [
          { t: 'SPF', rows: [
            ['Qué mirar', 'Un registro en el DNS de tu dominio que autoriza a tu herramienta de email a enviar en tu nombre.'],
            ['Dónde se ve', 'En el DNS del dominio (donde lo administrás). Perfit y Klaviyo te muestran qué registro agregar.'],
            ['Si está mal', 'Agregá el registro que indica la herramienta. Un dominio tiene un solo SPF: si ya existe uno, se amplía con el nuevo servicio y no se crea otro.'],
          ] },
          { t: 'DKIM', rows: [
            ['Qué mirar', 'La firma digital que prueba que el mail no fue alterado y salió de tu dominio.'],
            ['Dónde se ve', 'La herramienta te da el registro (CNAME o TXT) para cargar en el DNS y muestra si quedó verificado.'],
            ['Si está mal', 'Cargá el registro tal como lo da la herramienta, esperá a que se propague y volvé a verificar.'],
          ] },
          { t: 'DMARC', rows: [
            ['Qué mirar', 'Un registro que le dice a los servidores qué hacer con los mails que dicen ser tuyos y no pasan SPF ni DKIM.'],
            ['Dónde se ve', 'En el DNS, un registro TXT en _dmarc.tudominio.'],
            ['Si está mal', 'Empezá con la política de solo monitoreo y una casilla para recibir reportes. Endurecela cuando confirmes que todos tus envíos legítimos pasan.'],
          ] },
          { t: 'Dominio propio de envío', rows: [
            ['Qué mirar', 'Que envíes desde un dominio tuyo (por ejemplo hola@tumarca.com) y no desde una casilla gratuita ni desde el dominio compartido de la herramienta.'],
            ['Dónde se ve', 'En el remitente de los mails y en la sección de dominios de envío de tu herramienta.'],
            ['Si está mal', 'Configurá tu dominio de envío en la herramienta. Muchas marcas usan un subdominio, por ejemplo mail.tumarca.com, para separar los envíos masivos del correo diario.'],
          ] },
          { t: 'Limpieza de lista', rows: [
            ['Qué mirar', 'Rebotes, quejas, direcciones mal escritas y personas que hace mucho no abren nada. Nunca uses listas compradas.'],
            ['Dónde se ve', 'En los informes de tu herramienta: rebotes, quejas, bajas, y un segmento de contactos sin aperturas en el plazo que definas.'],
            ['Si está mal', 'Sacá los rebotes duros y las quejas enseguida. A los inactivos mandales el win-back y, si no responden, dalos de baja de la lista activa. Cada mail lleva un link de baja visible.'],
          ] },
        ],
      },
      {
        id: 'whatsapp', h: '8. WhatsApp',
        intro: 'WhatsApp suma un canal con mucha atención, pero tiene reglas propias.',
        link: { href: BRAIN + 'calculadora-whatsapp', label: 'Calculá cuánto cuesta enviar mensajes con la calculadora de WhatsApp de Worker Brain' },
        items: [
          { t: 'Plantillas aprobadas', rows: [
            ['Qué mirar', 'Los mensajes que enviás por tu cuenta fuera de una conversación abierta (carrito abandonado, estado del pedido, reposición) usan plantillas aprobadas por Meta.'],
            ['Dónde se ve', 'En el administrador de WhatsApp de tu cuenta de Meta o en el panel del proveedor que uses.'],
            ['Si está mal', 'Mandá las plantillas a aprobación con tiempo, con variables claras (nombre, producto, link). Si rechazan una, se corrige y se vuelve a enviar.'],
          ] },
          { t: 'Opt-in', rows: [
            ['Qué mirar', 'Que cada contacto haya aceptado recibir mensajes por WhatsApp y que guardes cuándo y desde dónde lo aceptó.'],
            ['Dónde se ve', 'En el checkout (con la casilla sin tildar de antemano), en tus formularios o en un mensaje donde la persona te escribió primero.'],
            ['Si está mal', 'Sumá la casilla al checkout y no le escribas a nadie que no la tildó.'],
          ] },
          { t: 'Flujos para empezar', rows: [
            ['Qué mirar', 'Que tengas, como mínimo, los mensajes de carrito abandonado, pedido despachado y reposición, cada uno corto y con un solo botón.'],
            ['Dónde se ve', 'En la herramienta que conecta tu tienda con WhatsApp.'],
            ['Si está mal', 'Armalos de a uno y probalos con tu propio número. Si el carrito abandonado ya sale por mail, definí el orden entre los dos canales para no mandar el mismo recordatorio al mismo tiempo.'],
          ] },
          { t: 'Baja de la lista', rows: [
            ['Qué mirar', 'Que todo mensaje comercial permita dejar de recibirlos, por ejemplo respondiendo BAJA.'],
            ['Dónde se ve', 'En el texto de cada plantilla y en la lista de contactos con baja.'],
            ['Si está mal', 'Agregá la opción de baja a la plantilla y respetá el pedido en el momento.'],
          ] },
        ],
      },
    ],
    cierre: {
      h: '¿Querés que armemos los flujos con vos?',
      p: 'Pedí el diagnóstico gratis. Miramos tu tienda y tus envíos actuales y te decimos qué flujo armaríamos primero.',
    },
  },

  {
    slug: 'plan-fecha-comercial',
    name: RECURSOS['plan-fecha-comercial'],
    pill: 'Plantilla gratis',
    description: 'Plan en cuatro etapas para Hot Sale, CyberMonday, Black Friday y Navidad: qué definir 30 a 45 días antes, qué cargar dos semanas antes, qué vigilar durante y qué analizar después.',
    lead: 'Una plantilla para llegar a Hot Sale, CyberMonday, Black Friday o Navidad con la oferta, el stock, los creativos y las listas listos antes de gastar en anuncios.',
    intro: [
      'Imprimila o completala en pantalla. Cada etapa tiene una tabla con la tarea, qué definir, un responsable, la fecha límite y una casilla para tildar.',
      'Contá hacia atrás desde el primer día de la fecha. Las fechas de cada evento cambian de un año al otro, así que confirmalas antes de empezar.',
    ],
    uso: [
      'Completá la tabla de datos de la fecha.',
      'Cargá el responsable y la fecha límite de cada tarea de la etapa en la que estás.',
      'Revisá la plantilla una vez por semana y tildá lo que ya está.',
    ],
    introTable: {
      h: 'Datos de la fecha',
      cols: ['Dato', 'Valor'],
      rows: [
        'Fecha comercial', 'Primer día', 'Último día', 'Objetivo de ventas',
        'Margen de contribución con el descuento aplicado', 'ROAS de equilibrio (1 ÷ margen)', 'Presupuesto total en anuncios',
      ],
    },
    blocks: [
      {
        id: 'etapa-1', h: 'Etapa 1. De 30 a 45 días antes',
        intro: 'Acá se decide lo que no se puede improvisar después: la oferta, el stock y los creativos.',
        link: { href: '/recursos/auditoria-meta-ads/', label: 'Revisá la medición con la planilla de auditoría de Meta Ads' },
        table: {
          cols: ['Tarea', 'Qué definir', 'Responsable', 'Fecha', 'Listo'],
          rows: [
            ['Oferta', 'Qué descuentos, packs, envío gratis o cuotas vas a ofrecer y hasta dónde da el margen. Calculá el ROAS de equilibrio con el descuento aplicado, no con el precio normal.'],
            ['Stock', 'Productos estrella de la fecha, cuántas unidades tenés, cuántas pedís al proveedor y qué hacés si un producto se agota (aviso de reposición o lista de espera).'],
            ['Creativos', 'Brief, formatos 1:1, 4:5 y 9:16, versiones de teaser, de oferta y de cierre, y fechas de entrega y de aprobación.'],
            ['Calentar audiencias', 'Sumar visitantes y gente que interactúa durante las semanas previas (contenido, video, catálogo) para tener públicos de retargeting amplios cuando arranque la fecha.'],
            ['Listas de mail y WhatsApp', 'Limpiar la lista, segmentarla (clientes, suscriptores, inactivos), confirmar el opt-in de WhatsApp y revisar SPF, DKIM y DMARC del dominio de envío.'],
            ['Tienda', 'Página o banner de la fecha, cupones probados, tiempos de envío, medios de pago y velocidad de carga.'],
            ['Medición', 'Píxel y API de conversiones funcionando, UTMs definidas y un panel con las ventas reales de la tienda para comparar con las de la plataforma.'],
            ['Presupuesto', 'Total para la fecha, cómo se reparte entre teaser, durante y después, y el tope diario.'],
          ],
        },
      },
      {
        id: 'etapa-2', h: 'Etapa 2. Dos semanas antes',
        intro: 'Es la etapa del teaser y de dejar todo cargado para que el día de la fecha solo haya que activar.',
        table: {
          cols: ['Tarea', 'Qué definir', 'Responsable', 'Fecha', 'Listo'],
          rows: [
            ['Teaser', 'Mensaje que anticipa sin mostrar todo, canales (anuncios, redes, mail) y fecha de salida.'],
            ['Registro o lista de espera', 'Formulario o lista de WhatsApp para avisar a quienes quieren acceso anticipado, y qué reciben a cambio.'],
            ['Precargar campañas', 'Campañas y conjuntos armados, con anuncios ya aprobados por Meta y UTMs puestas, listos para activar. La revisión de anuncios puede demorar o rechazar alguno, así que dejá margen.'],
            ['Probar el recorrido de compra', 'Comprá vos, desde el celular, con cada medio de pago y con el cupón. Comprobá que el evento de compra llegue a Meta y a Analytics.'],
            ['Mails y WhatsApp programados', 'Secuencia de la fecha: aviso, apertura y recordatorio de cierre, cada mensaje con su link y su UTM.'],
            ['Atención al cliente', 'Respuestas rápidas para las consultas típicas (envíos, cambios, cuotas, stock), quién responde y en qué horarios.'],
          ],
        },
      },
      {
        id: 'etapa-3', h: 'Etapa 3. Durante la fecha',
        intro: 'Con todo cargado, el trabajo es mirar y corregir rápido.',
        table: {
          cols: ['Tarea', 'Qué definir', 'Responsable', 'Fecha', 'Listo'],
          rows: [
            ['Presupuesto', 'Cuánto se gasta por día, quién puede subirlo o bajarlo y con qué criterio (ventas reales y ROAS de equilibrio, no solo el número de la plataforma). Dejá una reserva para los últimos días.'],
            ['Monitoreo', 'Horarios fijos de revisión y qué se mira en cada uno: ventas de la tienda, gasto, anuncios rechazados o sin entrega, stock y errores en el checkout.'],
            ['Rotación de creativos', 'Qué anuncios entran si uno se satura o si se agota el producto, y quién los aprueba. No dejes activos anuncios de productos sin stock.'],
            ['Comunicación', 'Mails y WhatsApp de apertura, recordatorio y último día, y los mensajes en la tienda y en redes.'],
            ['Logística y atención', 'Cuántos pedidos podés despachar por día y quién responde las consultas dentro del horario acordado.'],
          ],
        },
      },
      {
        id: 'etapa-4', h: 'Etapa 4. Después de la fecha',
        intro: 'Lo que hagas ahora decide si los clientes nuevos vuelven y si la próxima fecha sale mejor.',
        table: {
          cols: ['Tarea', 'Qué definir', 'Responsable', 'Fecha', 'Listo'],
          rows: [
            ['Cierre de la oferta', 'Apagar campañas, cupones y banners de la fecha para que nadie compre con una oferta vencida.'],
            ['Post-compra', 'Mails de agradecimiento, seguimiento del envío y pedido de reseña a los compradores de la fecha.'],
            ['Recompra', 'Segmento con los compradores de la fecha y un flujo para que vuelvan a comprar. Los clientes nuevos entran al flujo de recompra.'],
            ['Análisis', 'Ventas reales de la tienda contra lo que reportó la plataforma, ROAS contra el de equilibrio, qué ofertas y creativos anduvieron, cuántos clientes eran nuevos y cuántos ya te compraban, y el stock que sobró.'],
            ['Aprendizajes', 'Un documento de una página con qué repetir, qué cambiar y qué quedó sin probar. Guardalo antes de la próxima fecha.'],
          ],
        },
      },
    ],
    cierre: {
      h: '¿Querés que armemos el plan con vos?',
      p: 'Pedí el diagnóstico gratis. Miramos tu cuenta y tu tienda y te decimos qué prepararíamos primero para la próxima fecha.',
    },
  },
];

export const HERRAMIENTAS = {
  title: 'Herramientas y recursos gratis para ecommerce',
  description: 'Calculadoras de Worker Brain para hacer los números de tu tienda y plantillas descargables para auditar Meta Ads, armar flujos de email y planear fechas comerciales.',
  h1: 'Herramientas y recursos gratis',
  lead: 'Calculadoras para hacer los números de tu tienda y plantillas para ordenar tus campañas, tus flujos de email y tus fechas comerciales.',
  toolsH: 'Calculadoras de Worker Brain',
  toolsP: 'Son gratis y no piden registro. Se abren en brain.worker.ar.',
  tools: [
    { slug: 'calculadora-rentabilidad', name: 'Calculadora de rentabilidad', text: 'Calculá tu margen y tu ROAS de equilibrio para saber cuánto podés pagar por cada venta sin perder plata.' },
    { slug: 'calculadora-roas', name: 'Calculadora de ROAS', text: 'Cargá tus ventas y lo que invertiste en anuncios, y mirá tu ROAS real contra el mínimo que necesitás según tu margen.' },
    { slug: 'diagnostico-ecommerce', name: 'Diagnóstico de ecommerce', text: 'Un diagnóstico exprés de tu tienda para ver por dónde empezar.' },
    { slug: 'calculadora-conversion', name: 'Calculadora de conversión', text: 'Calculá la tasa de conversión de tu tienda a partir de tus visitas y tus pedidos.' },
    { slug: 'calculadora-whatsapp', name: 'Calculadora de WhatsApp', text: 'Calculá cuánto cuesta enviar mensajes con la API de WhatsApp Business.' },
  ],
  recursosH: 'Plantillas descargables',
  recursosP: 'Las primeras secciones se leen sin registrarte. Dejás tu mail y desbloqueás el resto, con botón para imprimir o guardar en PDF.',
  recursos: {
    'auditoria-meta-ads': 'Medición, estructura, creativos, catálogo, presupuesto y contraste con las ventas reales de tu tienda.',
    'checklist-flujos-email': 'Bienvenida, carrito abandonado, navegación abandonada, post-compra, recompra y win-back, con entregabilidad y WhatsApp.',
    'plan-fecha-comercial': 'Cuatro etapas para Hot Sale, CyberMonday, Black Friday y Navidad, con tablas para completar.',
  },
};
