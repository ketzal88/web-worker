// Datos de las landings de servicio (/agencia-*/) y de los casos indexables (/casos/).
// Solo ES. El resultado de cada caso (stat, bars, kpis) copia lo publicado en public/index.html.
// Partida, moves y aprendimos salen del worklog y el CLAUDE.md de cada cliente en Worker Brain:
// solo porcentajes o cantidades no monetarias anotadas con periodo, nunca montos de dinero.
// Fechas pendientes en la home (cs-ph) y secciones ocultas (data-pend) quedan afuera a proposito.

import { aplicarGeo, GEO_ACTIVO, GEO_LASTMOD } from './geo-2027.mjs';

export const SERVICIOS_LASTMOD = GEO_ACTIVO ? GEO_LASTMOD : '2026-12-15';

const ART = {
  roas: { t: 'Qué es el ROAS, cómo se calcula y cuál es un buen ROAS para tu tienda', u: '/blog/metricas/que-es-el-roas-como-se-calcula/' },
  guia: { t: 'Meta Ads: guía para tiendas online en 2027', u: '/blog/meta-ads/meta-ads-guia-tiendas-online/' },
  admin: { t: 'Administrador de anuncios de Meta: qué mirar todos los días (y qué no tocar)', u: '/blog/meta-ads/administrador-de-anuncios-de-meta/' },
  andromeda: { t: 'Andrómeda de Meta: qué cambió en cómo se reparten tus anuncios', u: '/blog/meta-ads/andromeda-de-meta/' },
  claude: { t: 'Claude vs ChatGPT para marketing: cuál usar para qué', u: '/blog/ia/claude-vs-chatgpt-para-marketing/' },
};

const SERVICIOS_BASE = [
  {
    slug: 'agencia-marketing-digital',
    name: 'Marketing digital',
    title: 'Agencia de marketing digital en Argentina',
    description: 'Agencia de marketing digital en Argentina: Meta, Google, creatividades y email con un solo equipo, medido contra las ventas reales de tu negocio.',
    h1: 'Agencia de marketing digital en Argentina',
    pill: 'Agencia',
    lead: 'Un equipo que maneja tus anuncios, tus creativos y tus emails, y que mide todo contra lo que entra a la caja, no contra lo que dice cada plataforma.',
    sections: [
      {
        h: 'Qué hacemos',
        p: [
          'Somos una agencia de marketing digital argentina. Manejamos la pauta en Meta, Google, TikTok y Mercado Libre, producimos los creativos con nuestro equipo, armamos los flujos de email y WhatsApp y revisamos la tienda cuando el problema está en la ficha o en el checkout y no en el anuncio.',
          'La diferencia con contratar cada cosa por separado es que alguien mira el negocio entero. Si Google trae ventas de gente que ya te conocía y Meta trae clientes nuevos, eso cambia cuánto le ponés a cada uno. Si el email recupera carritos, la pauta puede apuntar a otra cosa. Esas decisiones se toman mejor con todos los canales sobre la misma mesa.',
        ],
      },
      {
        h: 'Cómo trabajamos',
        p: [
          'Arrancamos con un diagnóstico gratis: miramos tus cuentas, tu tienda y tus números y te decimos qué cambiaríamos primero. Si seguimos, el primer mes es de orden: estructura de campañas, medición y un plan de creativos.',
          'Después el trabajo es semanal. Cada semana sale un lote de creativos nuevos, se apaga lo que se gastó y se mueve presupuesto hacia lo que vende. Te mandamos un reporte corto con lo que pasó y lo que vamos a tocar, sin cien gráficos que nadie lee.',
        ],
        list: [
          'Un equipo fijo que conoce tu cuenta, no un ejecutivo que rota cada tres meses.',
          'Decisiones tomadas con pedidos y ventas de tu sistema, no solo con el panel de anuncios.',
          'Creativos propios: fotos, video y UGC hechos por personas, con IA donde suma velocidad.',
        ],
      },
      {
        h: 'Qué mide Worker Brain en todo el negocio',
        p: [
          'Worker Brain es nuestro sistema de IA y viene incluido. Conecta hasta 9 canales, suma tus pedidos día por día y tiene 66 tipos de alerta que avisan cuando algo se desvía: un costo que sube, un creativo que se gasta, un día que vende menos de lo esperado.',
          'Para una agencia de marketing digital, lo más útil es la vista de conjunto. Brain calcula la rentabilidad real por producto, así sabés qué vale la pena pautar y qué no, y le dice al equipo qué mover. La decisión la toma una persona que conoce tu marca, pero la toma con los datos de toda la semana a mano y no con una captura de pantalla.',
        ],
      },
      {
        h: 'Para quién sí',
        list: [
          'Tiendas online que ya venden y quieren crecer sin perder el control del margen.',
          'Empresas B2B que consiguen clientes por internet y necesitan leads que el equipo comercial pueda cerrar.',
          'Marcas que hoy tienen tres proveedores distintos y nadie que mire el resultado completo.',
        ],
      },
      {
        h: 'Para quién no',
        list: [
          'Proyectos que todavía no tienen producto validado: primero conviene vender a mano y aprender.',
          'Quien busca solo publicaciones orgánicas para redes. No hacemos community management.',
          'Quien quiere ver resultados en una semana. Los cambios de estructura se leen en semanas, no en días.',
        ],
      },
    ],
    casos: ['elepants', 'blackhorn', 'valker'],
    blog: [ART.roas, ART.guia, ART.claude],
    faq: [
      { q: '¿Qué incluye el servicio de agencia de marketing digital?', a: 'Incluye la gestión de pauta en los canales que tengan sentido para tu negocio, la producción de creativos, los flujos de email y WhatsApp y Worker Brain para seguir los números. No todos los clientes usan todo: armamos el plan según dónde está la venta y qué canal tiene más para dar.' },
      { q: '¿Trabajan solo con ecommerce?', a: 'No. La mayor parte de nuestra cartera son tiendas online, pero también trabajamos con empresas B2B que consiguen clientes por internet. En esos casos medimos registros calificados, agendas o ventas cerradas en el sistema comercial, en lugar de pedidos. El método es el mismo: cada canal se juzga por lo que trae.' },
      { q: '¿Cuánto tiempo tarda en verse un cambio?', a: 'El orden de la cuenta y la medición se resuelven en el primer mes. Los resultados se leen mejor después de dos o tres meses, cuando ya hubo varios lotes de creativos y el presupuesto se movió hacia lo que vende. Te vamos contando semana a semana qué cambió y por qué.' },
      { q: '¿Cómo miden los resultados?', a: 'Con los pedidos o ventas de tu propio sistema, sumados día por día en Brain. El panel de anuncios sirve para optimizar, pero no es la fuente de verdad. Comparamos el período antes de Worker contra el mismo largo de tiempo con Worker, o interanual cuando hay una fecha fuerte en el medio.' },
      { q: '¿Tengo que dejar a mi equipo interno?', a: 'No. Muchas marcas tienen a alguien adentro que conoce el producto y la operación. Nosotros nos sumamos con la pauta, los creativos y la medición, y coordinamos con esa persona. Lo que pedimos es acceso a las cuentas y a los datos de ventas para poder medir bien.' },
      { q: '¿El diagnóstico tiene costo?', a: 'No. El diagnóstico es gratis y no te compromete a nada. Miramos tus cuentas de anuncios, tu tienda y tus números, y te devolvemos qué cambiaríamos primero y por qué. Si después querés que lo hagamos nosotros, armamos la propuesta con eso como punto de partida.' },
    ],
  },
  {
    slug: 'agencia-ecommerce',
    name: 'Ecommerce',
    title: 'Agencia de ecommerce para tiendas online',
    description: 'Agencia de ecommerce para tiendas en Tiendanube y Shopify: pauta, creativos, email con cupón y CRO, medidos con los pedidos reales de tu tienda.',
    h1: 'Agencia de ecommerce para tiendas online',
    pill: 'Ecommerce',
    lead: 'Para tiendas que ya venden y quieren más pedidos sin regalar el margen: pauta, creativos, email y la tienda misma, todo mirado desde el pedido.',
    sections: [
      {
        h: 'Qué hacemos en una tienda online',
        p: [
          'Una agencia de ecommerce no puede mirar solo los anuncios. Una tienda vende cuando el anuncio trae a la persona correcta, la ficha la convence, el checkout no la frena y, si se va, un email la trae de vuelta. Trabajamos sobre esas cuatro partes.',
          'En pauta, armamos Meta con catálogo y retargeting y Google con Shopping y búsqueda de marca separada. En la tienda, revisamos fichas, velocidad, ofertas y checkout. En email y WhatsApp, armamos los flujos automáticos que más pesan en una tienda: bienvenida, carrito abandonado, recompra y campañas por segmento.',
        ],
      },
      {
        h: 'Cómo trabajamos',
        p: [
          'Medimos todo con los pedidos de tu tienda, no con las conversiones que reporta cada plataforma. Si Meta se atribuye más ventas de las que la tienda registró ese día, manda la tienda.',
          'Cada fecha fuerte tiene su plan: Hot Sale, Día de la Madre, CyberMonday, Navidad. Preparamos los creativos con tiempo, ajustamos presupuesto día por día durante la fecha y la comparamos contra la misma fecha del año anterior para saber si de verdad creció.',
        ],
        list: [
          'Trabajamos con Tiendanube, Shopify y tiendas conectadas a un sistema de gestión.',
          'Email con cupón propio por flujo, así se ve cuántos pedidos salen de cada uno.',
          'Cambios en la tienda priorizados por lo que más pedidos puede mover, no por gusto.',
        ],
      },
      {
        h: 'Qué mide Worker Brain en tu tienda',
        p: [
          'Brain suma los pedidos de la tienda día por día y los pone al lado del gasto de cada canal. Así ves cuánto cuesta cada pedido de verdad y no el número optimista de la plataforma.',
          'También calcula la rentabilidad real por producto. Hay productos que venden mucho y dejan poco, y otros que conviene empujar aunque no sean los más vistos. Con eso se decide qué entra al catálogo de anuncios y qué se deja afuera. Las alertas avisan cuando un día vende menos de lo normal, cuando un producto sin stock sigue recibiendo pauta o cuando el costo por pedido se escapa.',
        ],
      },
      {
        h: 'Para quién sí',
        list: [
          'Tiendas que ya tienen ventas todos los meses y quieren crecer sobre esa base.',
          'Marcas propias de indumentaria, accesorios, hogar, audio o productos de nicho.',
          'Tiendas que venden en fechas fuertes y quieren llegar preparadas, no improvisar la semana anterior.',
        ],
      },
      {
        h: 'Para quién no',
        list: [
          'Tiendas sin ventas todavía: la pauta acelera lo que ya funciona, no lo reemplaza.',
          'Revendedores que compiten solo por precio contra el mismo producto en cien tiendas.',
          'Quien no puede darnos acceso a los pedidos de la tienda. Sin ese dato medimos a ciegas.',
        ],
      },
    ],
    casos: ['valker', 'blackhorn', 'elepants'],
    blog: [ART.guia, ART.roas, ART.admin],
    faq: [
      { q: '¿Con qué plataformas de tienda trabajan?', a: 'Trabajamos sobre todo con Tiendanube y Shopify, y también con tiendas que registran las ventas en un sistema de gestión como Odoo. Lo importante es poder leer los pedidos reales de la tienda día por día, porque con ese dato medimos cada canal y decidimos dónde poner el presupuesto.' },
      { q: '¿Se ocupan también del email marketing?', a: 'Sí. Armamos los flujos automáticos que más pesan en una tienda: bienvenida, carrito abandonado, recompra y campañas por segmento. Cuando se puede, cada flujo usa su propio cupón, así se ve en la tienda cuántos pedidos salieron de cada uno sin depender de lo que reporta la herramienta de email.' },
      { q: '¿Tocan el diseño de la tienda?', a: 'Proponemos y priorizamos cambios en fichas, ofertas, velocidad y checkout, empezando por lo que más pedidos puede mover. Muchas veces el anuncio funciona y la venta se pierde en la tienda. Si tenés un equipo o un proveedor que la mantiene, coordinamos con ellos para implementar los cambios.' },
      { q: '¿Cómo preparan una fecha como Hot Sale o Día de la Madre?', a: 'Con semanas de anticipación. Producimos los creativos antes, definimos qué productos y ofertas empujar según el margen y durante la fecha ajustamos presupuesto día por día. Después la comparamos contra la misma fecha del año anterior con los pedidos de la tienda, para saber si de verdad creció.' },
      { q: '¿Qué pasa si la plataforma de anuncios dice una cosa y la tienda otra?', a: 'Manda la tienda. Las plataformas atribuyen ventas con sus propios criterios y suelen contar de más. Usamos sus datos para optimizar campañas dentro de cada canal, pero las decisiones de presupuesto entre canales se toman con los pedidos reales que Brain suma desde la tienda todos los días.' },
    ],
  },
  {
    slug: 'agencia-tiendanube',
    name: 'Tiendanube',
    title: 'Agencia partner para tiendas en Tiendanube',
    description: 'Agencia partner para tiendas en Tiendanube: Meta, Google y email medidos con tus pedidos reales, gracias a una app propia conectada a Worker Brain.',
    h1: 'Agencia partner para tiendas en Tiendanube',
    pill: 'Tiendanube',
    lead: 'Trabajamos con marcas que venden en Tiendanube: manejamos la pauta, los creativos y el email, y medimos cada canal con los pedidos que registra tu tienda, gracias a una app propia que la conecta con Worker Brain.',
    sections: [
      {
        h: 'Qué hacemos en una tienda Tiendanube',
        p: [
          'Cuando alguien busca un partner para su tienda Tiendanube, casi siempre necesita lo mismo: que alguien se ocupe de traer ventas a una tienda que ya funciona. Ese es nuestro trabajo. No diseñamos tiendas desde cero ni vendemos plantillas. Nos sumamos cuando la tienda ya está andando y el desafío es crecer sin que el costo de cada pedido se coma el margen.',
          'En Meta armamos campañas con el catálogo de productos de la tienda, creativos nuevos por lote y retargeting para quien miró una ficha y no compró. En Google separamos la búsqueda de tu marca de la venta nueva y sumamos Shopping con el feed de productos. En email y WhatsApp dejamos andando los flujos que más pedidos mueven: bienvenida, carrito abandonado y recompra.',
        ],
      },
      {
        h: 'Una app propia en Tiendanube conectada a Worker Brain',
        p: [
          'Worker tiene una app propia en Tiendanube. La instalás en tu tienda y Worker Brain, nuestro sistema de IA, empieza a leer los pedidos todos los días: cuántos entraron, qué productos se vendieron y de qué canal vino cada venta.',
          'Eso resuelve el problema más común de las tiendas que pautan en varios lados. Meta, Google y la herramienta de email se atribuyen la misma venta, y si sumás lo que dice cada panel te da más pedidos de los que tuviste. Con la app, la atribución sale de la tienda: cada pedido se cuenta una sola vez y se asigna al canal que lo trajo. Con ese número se decide dónde poner el presupuesto.',
          'Brain además conecta hasta 9 canales, calcula la rentabilidad real por producto y tiene 66 tipos de alerta. Te avisa, por ejemplo, si un producto sin stock sigue recibiendo pauta o si un día vende bastante menos de lo normal.',
        ],
      },
      {
        h: 'Cómo trabajamos',
        p: [
          'Empezamos con un diagnóstico gratis de tus cuentas y tu tienda. Si seguimos, el primer mes instalamos la app, ordenamos las campañas y revisamos que el píxel de Meta y la etiqueta de Google registren bien las compras de Tiendanube. Sin una medición prolija, cualquier decisión posterior es una apuesta.',
          'Después el ritmo es semanal: un lote de creativos nuevos, presupuesto que se mueve hacia lo que vende y un reporte corto con lo que cambió. Para las fechas fuertes, como Hot Sale, Día de la Madre o CyberMonday, preparamos todo con semanas de anticipación y comparamos contra la misma fecha del año anterior.',
        ],
        list: [
          'Un cupón propio por flujo de email, para ver en la tienda cuántos pedidos salen de cada uno.',
          'Cambios en fichas, envíos y ofertas priorizados por cuántos pedidos pueden mover.',
          'Un equipo fijo que conoce tu catálogo y tu temporada.',
        ],
      },
      {
        h: 'Para quién sí',
        list: [
          'Marcas propias que venden en Tiendanube todos los meses y quieren crecer sobre esa base.',
          'Tiendas de indumentaria, marroquinería, accesorios u hogar con catálogo propio.',
          'Dueños que hoy no saben qué canal les trae los pedidos y quieren dejar de adivinar.',
        ],
      },
      {
        h: 'Para quién no',
        list: [
          'Tiendas que todavía no tuvieron ventas: la pauta acelera lo que ya funciona, no lo reemplaza.',
          'Quien busca solo el diseño o la migración de la tienda. Para eso conviene un estudio de diseño.',
          'Quien no quiere conectar la app ni compartir los pedidos. Sin ese dato medimos a ciegas.',
        ],
      },
    ],
    casos: ['blackhorn', 'valker'],
    blog: [ART.roas, ART.guia, ART.admin],
    faq: [
      { q: '¿Qué hace una agencia partner de tiendas Tiendanube?', a: 'Se ocupa de que una tienda que ya funciona venda más. En nuestro caso eso es pauta en Meta y Google, creativos, flujos de email y WhatsApp y mejoras en la tienda, todo medido con los pedidos reales que Worker Brain lee desde Tiendanube a través de nuestra app propia.' },
      { q: '¿Qué datos lee la app de Worker en mi tienda?', a: 'Lee los pedidos de la tienda día por día: cuántos entraron, qué productos incluyen y de qué canal vino cada uno. Con eso Brain arma la atribución y calcula el costo real de cada pedido. Es la base de los reportes que te mandamos y de las decisiones de presupuesto entre canales.' },
      { q: '¿Por qué los números de Meta no coinciden con los de Tiendanube?', a: 'Porque cada plataforma atribuye ventas con su propio criterio y su propia ventana de tiempo, y varias pueden adjudicarse el mismo pedido. Tiendanube registra cada compra una sola vez. Por eso usamos los paneles para optimizar dentro de cada canal y repartimos el presupuesto con los pedidos que Brain lee desde la tienda.' },
      { q: '¿Tengo que migrar o rediseñar mi tienda?', a: 'No. Trabajamos sobre la tienda que ya tenés. Si en el diagnóstico vemos algo en las fichas, los envíos o el checkout que frena ventas, te lo proponemos con una prioridad según cuántos pedidos puede mover, y lo implementamos con vos o con quien mantenga la tienda.' },
      { q: '¿Con qué tiendas Tiendanube trabajaron?', a: 'Entre otras, con Black Horn, una marca de marroquinería, y con Valker, de moda masculina. En las dos armamos Google Ads desde cero, pasamos Meta a video y sumamos flujos de email. Los resultados de cada caso están medidos con los pedidos de la tienda y los ves en esta misma página.' },
      { q: '¿El diagnóstico tiene costo?', a: 'No. Es gratis y no te compromete a nada. Miramos tus cuentas de anuncios, la medición de tu tienda Tiendanube y tus números, y te devolvemos qué cambiaríamos primero y por qué. Si después querés que lo hagamos nosotros, armamos la propuesta con eso como punto de partida.' },
    ],
  },
  {
    slug: 'agencia-meta-ads',
    name: 'Meta Ads',
    title: 'Agencia Meta Ads para ecommerce y B2B',
    description: 'Agencia de Meta Ads: campañas en Facebook e Instagram armadas por margen, creativos por lote y medición con ventas reales, no con el panel.',
    h1: 'Agencia de Meta Ads para ecommerce y B2B',
    pill: 'Meta Ads',
    lead: 'Campañas en Facebook e Instagram armadas por margen, no por clics, con creativos nuevos todas las semanas y el presupuesto moviéndose con los datos.',
    sections: [
      {
        h: 'Qué hacemos en Meta',
        p: [
          'Meta es el canal donde más se gana y más se pierde. Gestionamos la cuenta completa: estructura de campañas, catálogo, retargeting, públicos y presupuesto, con Advantage+ cuando conviene y campañas manuales cuando hace falta más control.',
          'Pero en Meta el creativo es la segmentación. Desde los cambios en cómo reparte los anuncios, el sistema decide a quién mostrar cada pieza según lo que dice la pieza. Por eso la mitad del trabajo es producir: lotes semanales de fotos, video y UGC, con distintos ángulos para hablarle a distintas personas.',
        ],
      },
      {
        h: 'Cómo trabajamos la cuenta',
        p: [
          'Primero ordenamos. Casi todas las cuentas que recibimos tienen el presupuesto repartido en demasiadas campañas y conjuntos, y ninguno junta datos suficientes para aprender. Concentramos la inversión en pocas campañas que puedan optimizar de verdad.',
          'Después rotamos. Los creativos que ganan reciben más presupuesto y los que se gastan se reemplazan por variantes nuevas del mismo ángulo. Y le damos a Meta la mejor señal posible: compras reales, conversaciones de WhatsApp o registros calificados, según qué necesite tu negocio.',
        ],
        list: [
          'Objetivo de campaña elegido por lo que querés cobrar, no por lo que es fácil de conseguir.',
          'Anuncios que abren WhatsApp con el mensaje escrito cuando la venta se cierra conversando.',
          'Ventas reales del sistema de gestión enviadas a Meta para que aprenda de lo cobrado.',
        ],
      },
      {
        h: 'Qué mide Worker Brain en Meta',
        p: [
          'Brain mira la cuenta de Meta todos los días. Avisa cuando un creativo se empieza a gastar, cuando el costo por compra o por conversación se escapa del rango normal o cuando un conjunto se queda sin entrega.',
          'Lo más importante es que cruza el gasto de Meta con lo que pasó en tu negocio: pedidos de la tienda, conversaciones iniciadas o ventas cobradas en tu sistema. Así el costo por venta que miramos es el real y no el que calcula Meta con su propia atribución, que suele contar de más.',
        ],
      },
      {
        h: 'Para quién sí',
        list: [
          'Tiendas online con catálogo, donde Meta puede mostrar el producto correcto a cada persona.',
          'Marcas que venden por WhatsApp, como joyería o productos de ticket alto que se consultan antes de comprar.',
          'Empresas B2B que consiguen clientes con formularios o agendas y necesitan filtrar la calidad del lead.',
        ],
      },
      {
        h: 'Para quién no',
        list: [
          'Quien no puede sumar creativos nuevos con frecuencia, ni propios ni nuestros.',
          'Productos que nadie busca resolver con una compra impulsiva y que tampoco se pueden explicar en un video corto.',
          'Cuentas que quieren probar Meta con un presupuesto tan chico que nunca junta datos para aprender.',
        ],
      },
    ],
    casos: ['simonetta', 'nakiki', 'stromberg'],
    blog: [ART.guia, ART.andromeda, ART.admin],
    faq: [
      { q: '¿Usan Advantage+ o campañas manuales?', a: 'Las dos, según la cuenta. Advantage+ funciona bien cuando hay catálogo, volumen de compras y creativos variados. Las campañas manuales sirven cuando hace falta controlar públicos, separar productos o probar algo puntual. La mayoría de las cuentas termina con una combinación de pocas campañas, cada una con un rol claro.' },
      { q: '¿Cuántos creativos necesita una cuenta de Meta?', a: 'Depende del presupuesto, pero la regla es sumar piezas nuevas todas las semanas. Un creativo se gasta cuando la misma gente lo vio demasiadas veces. Producimos lotes con distintos ángulos y formatos, rotamos los que ganan y reemplazamos los que se gastan con variantes del mismo ángulo.' },
      { q: '¿Pueden optimizar las campañas a ventas por WhatsApp?', a: 'Sí. Para negocios que venden conversando armamos anuncios que abren WhatsApp con un mensaje precargado sobre el producto, y optimizamos a conversaciones. Siempre aclaramos que una conversación no es una venta: medimos cuántas se inician y cuánto cuesta cada una, y el cierre depende de cómo se atiende.' },
      { q: '¿Qué pasa con la medición después de los cambios de privacidad?', a: 'Por eso no dependemos solo del píxel. Cuando se puede, conectamos las ventas reales del sistema de gestión con Meta para que la plataforma aprenda de lo que de verdad se cobró. Y medimos los resultados con los pedidos o ventas de tu sistema, sumados día por día en Brain.' },
      { q: '¿Hacen Meta Ads para empresas B2B?', a: 'Sí. En B2B el desafío es la calidad del lead. Filtramos desde el formulario o la agenda, le mandamos a Meta solo las conversiones que el equipo comercial puede trabajar y concentramos la inversión en los anuncios que traen esos contactos. El resultado se mide en clientes, no en formularios completos.' },
      { q: '¿Qué hacen con una cuenta desordenada?', a: 'Primero la ordenamos. Lo más común es encontrar el presupuesto repartido en muchas campañas y conjuntos que no juntan datos suficientes. Concentramos la inversión, apagamos lo que no vende y dejamos una estructura donde se entiende qué hace cada campaña. Ese orden suele ser el primer cambio que se nota.' },
    ],
  },
  {
    slug: 'agencia-google-ads',
    name: 'Google Ads',
    title: 'Agencia Google Ads: Search, Shopping y PMax',
    description: 'Agencia de Google Ads: Search, Shopping y Performance Max para llegar a quien ya busca lo que vendés, con la marca separada de la venta nueva.',
    h1: 'Agencia de Google Ads: Search, Shopping y Performance Max',
    pill: 'Google Ads',
    lead: 'Google es el canal de quien ya está buscando. El trabajo es llegar a esa búsqueda antes que la competencia y no pagar por ventas que igual iban a pasar.',
    sections: [
      {
        h: 'Qué hacemos en Google',
        p: [
          'Gestionamos campañas de búsqueda, Shopping y Performance Max, con el feed de productos cuidado y las búsquedas de marca y competencia en campañas propias. Cada tipo de campaña cumple un rol distinto y lo medimos por separado.',
          'La búsqueda de marca merece atención aparte. Quien busca tu nombre ya te conoce, y una campaña que mezcla esas búsquedas con las genéricas muestra un retorno que parece excelente pero en buena parte es venta que iba a llegar igual. Separarlas permite ver cuánto aporta Google de verdad en clientes nuevos.',
        ],
      },
      {
        h: 'Cómo trabajamos la cuenta',
        p: [
          'Si la cuenta viene con una Performance Max que se lleva todo el presupuesto y nadie sabe qué hace, la abrimos o la apagamos y rearmamos la cuenta. Performance Max puede funcionar, pero no como caja negra única.',
          'En Shopping, el feed es la campaña: títulos, categorías, imágenes y precios bien cargados deciden en qué búsquedas aparece cada producto. En búsqueda, revisamos los términos que de verdad disparan los anuncios y cortamos los que gastan sin vender. Y cuando la cuenta lo justifica, sumamos remarketing para quien visitó la tienda y se fue.',
        ],
        list: [
          'Marca, competencia y búsquedas genéricas en campañas separadas.',
          'Feed de productos revisado antes de subir presupuesto en Shopping.',
          'Términos de búsqueda revisados todas las semanas.',
        ],
      },
      {
        h: 'Qué mide Worker Brain en Google',
        p: [
          'Brain trae el gasto y los resultados de Google todos los días y los cruza con los pedidos reales de tu tienda. Así se ve qué parte de lo que Google dice haber vendido aparece de verdad en la caja.',
          'Las alertas avisan cuando una campaña se queda sin presupuesto en horas de venta, cuando el costo por clic se dispara por una puja de la competencia o cuando un producto con buen margen deja de mostrarse. El equipo decide qué hacer con cada aviso, pero no tiene que encontrarlo revisando a mano diez pestañas.',
        ],
      },
      {
        h: 'Para quién sí',
        list: [
          'Tiendas cuyo producto la gente busca por nombre o por categoría: un bolso de cuero, una campera, un parlante.',
          'Marcas que ya tienen búsquedas de su nombre y quieren separar esa venta de la venta nueva.',
          'Negocios que nunca hicieron Google Ads y tienen demanda que hoy se queda la competencia.',
        ],
      },
      {
        h: 'Para quién no',
        list: [
          'Productos tan nuevos que nadie los busca todavía: ahí conviene generar demanda primero con Meta.',
          'Quien quiere aparecer primero en todas las búsquedas a cualquier costo.',
          'Cuentas donde no se puede medir el pedido o el lead que viene de Google.',
        ],
      },
    ],
    casos: ['blackhorn', 'valker', 'stromberg'],
    blog: [ART.roas, ART.guia],
    faq: [
      { q: '¿Conviene usar Performance Max?', a: 'A veces. Performance Max puede funcionar bien con un buen feed y suficientes conversiones, pero como única campaña se vuelve una caja negra que mezcla marca, remarketing y venta nueva. Preferimos que conviva con campañas de búsqueda y Shopping que muestran con claridad qué está pasando, y la apagamos cuando no suma.' },
      { q: '¿Por qué separan la búsqueda de marca?', a: 'Porque quien busca tu nombre ya te conoce. Si esas búsquedas se mezclan con las genéricas, el retorno de la cuenta parece mejor de lo que es. Con la marca en su propia campaña se ve aparte lo que ya te buscaba y lo que es venta nueva, y se decide mejor cuánto invertir.' },
      { q: '¿Qué es el feed de productos y por qué importa?', a: 'Es el archivo con tus productos que Google usa para Shopping y Performance Max: títulos, precios, imágenes, categorías y stock. Google decide en qué búsquedas aparece cada producto leyendo ese feed, así que un título pobre o una categoría equivocada te deja afuera de búsquedas que podrías ganar.' },
      { q: '¿Google Ads sirve si nunca lo usé?', a: 'Si la gente busca lo que vendés, sí. Arrancamos con búsquedas de intención clara y Shopping con los productos de mejor margen, medimos con los pedidos de la tienda y ampliamos desde ahí. Lanzar Google desde cero también deja ver cuánta demanda había que se estaba quedando la competencia.' },
      { q: '¿Cómo se mide el retorno de Google Ads?', a: 'Miramos el ROAS que reporta Google para optimizar dentro de la cuenta, pero la decisión de cuánto invertir se toma con los pedidos reales de la tienda, sumados en Brain. Y siempre separando la marca, porque mezclada infla el número y esconde cuánto aporta Google en clientes nuevos.' },
    ],
  },
  {
    slug: 'agencia-marketing-ia',
    name: 'Marketing con IA',
    title: 'Agencia de marketing con IA y criterio humano',
    description: 'Agencia de marketing con IA: Worker Brain revisa tus números 24/7 y el equipo decide. IA para velocidad y variantes, personas para el criterio.',
    h1: 'Agencia de marketing con IA y criterio humano',
    pill: 'IA',
    lead: 'Usamos IA donde suma: mirar los números todo el día, avisar a tiempo y producir variantes rápido. Las ideas, el criterio y la última palabra son de personas.',
    sections: [
      {
        h: 'Qué hace la IA en nuestro trabajo',
        p: [
          'Muchas agencias dicen que usan IA. Nosotros podemos mostrar dónde. La usamos en tres lugares concretos: para revisar los datos de tus cuentas todo el tiempo, para avisar cuando algo cambia y para producir variantes de creativos más rápido de lo que se haría a mano.',
          'Y no la usamos para decidir sola qué hacer con tu presupuesto ni para escribir la estrategia de tu marca. Una IA puede ver que un anuncio subió de costo. Saber si conviene apagarlo, cambiarle el gancho o esperar a que pase la fecha requiere conocer tu negocio, y eso lo hace el equipo.',
        ],
      },
      {
        h: 'Worker Brain, el sistema que construimos',
        p: [
          'Worker Brain es nuestro sistema de IA. Lo desarrollamos para nuestros clientes y viene incluido en el servicio de agencia; también se puede contratar solo. Conecta hasta 9 canales, tiene 66 tipos de alerta y hace análisis 24/7.',
          'En la práctica, Brain junta en un solo lugar lo que antes estaba repartido entre el panel de Meta, el de Google, la tienda y la herramienta de email. Suma los pedidos día por día, calcula la rentabilidad real por producto y, cuando algo se desvía, le dice al equipo qué mirar y qué mover.',
        ],
      },
      {
        h: 'Qué mide Brain, canal por canal',
        list: [
          'Anuncios: gasto, costo por resultado y desgaste de cada creativo, cruzados con las ventas reales.',
          'Tienda y sistema de gestión: pedidos o ventas cobradas, sumados día por día.',
          'Producto: rentabilidad real por producto, para decidir qué pautar y qué no.',
          'Alertas: costos que se escapan, días que venden menos de lo normal, campañas que dejan de entregar.',
        ],
      },
      {
        h: 'IA en los creativos, con personas al mando',
        p: [
          'Nuestro equipo creativo hace fotos, videos y UGC. La IA entra para multiplicar: variantes de un ángulo que funciona, cambios de formato, versiones de un gancho. Así una cuenta puede sumar creativos nuevos todas las semanas sin bajar la calidad.',
          'Cada pieza la revisa una persona antes de salir. Lo que no queremos es una cuenta llena de anuncios genéricos que se parecen a los de todo el mundo, porque esos son los que Meta muestra peor.',
        ],
      },
      {
        h: 'Para quién sí',
        list: [
          'Marcas que quieren decisiones más rápidas sin perder el criterio de alguien que conoce el negocio.',
          'Equipos que hoy pierden horas armando reportes a mano con datos de cinco paneles distintos.',
          'Empresas con un sistema de gestión cuyas ventas reales hoy no llegan a las plataformas de anuncios.',
        ],
      },
      {
        h: 'Para quién no',
        list: [
          'Quien busca una herramienta que maneje la pauta sola, sin nadie mirando.',
          'Quien espera que la IA reemplace el producto, la oferta o la atención al cliente.',
        ],
      },
    ],
    casos: ['nakiki', 'stromberg', 'elepants'],
    blog: [ART.claude, ART.andromeda, ART.admin],
    faq: [
      { q: '¿Qué es Worker Brain?', a: 'Es el sistema de IA que construimos para nuestros clientes. Conecta hasta 9 canales, tiene 66 tipos de alerta y analiza los números las 24 horas. Avisa cuando algo se desvía, calcula la rentabilidad real por producto y le dice al equipo qué mover. Viene incluido en el servicio de agencia.' },
      { q: '¿La IA toma las decisiones sobre mi presupuesto?', a: 'No. Brain detecta y avisa, y el equipo decide. Una IA puede ver que un costo subió, pero saber si conviene apagar un anuncio, cambiar el creativo o esperar a que pase una fecha requiere conocer tu negocio. La última palabra sobre la cuenta siempre la tiene una persona.' },
      { q: '¿Los creativos están hechos con IA?', a: 'Los hace nuestro equipo creativo: fotos, videos y UGC. Usamos IA donde suma velocidad y variantes, por ejemplo para versiones de un gancho o cambios de formato de una pieza que funciona. Las ideas, el criterio y la revisión antes de publicar son de personas.' },
      { q: '¿Puedo contratar Worker Brain sin la agencia?', a: 'Sí. Brain viene incluido para los clientes de la agencia y también se puede contratar solo, para equipos que manejan su pauta internamente y quieren tener los números de todos los canales en un lugar, con alertas cuando algo se desvía. En el diagnóstico vemos qué opción te conviene más.' },
      { q: '¿Qué datos necesita Brain para funcionar?', a: 'Acceso de lectura a tus cuentas de anuncios y a los pedidos o ventas de tu tienda o sistema de gestión. Con eso suma las ventas día por día y las cruza con el gasto de cada canal. Cuantos más canales conectados, más completa es la foto, pero con anuncios y ventas ya alcanza para arrancar.' },
    ],
  },
];

// Mapeo pilar del blog -> landing de servicio (caja "Servicio relacionado" en cada articulo ES).
export const SERVICIOS = aplicarGeo(SERVICIOS_BASE);

export const PILLAR_TO_SERVICE = {
  'meta-ads': 'agencia-meta-ads',
  automatizacion: 'agencia-ecommerce',
  fechas: 'agencia-ecommerce',
  ia: 'agencia-marketing-ia',
  metricas: 'agencia-marketing-digital',
  b2b: 'agencia-marketing-digital',
  noticias: 'agencia-marketing-digital',
};

// Casos: cifras del resultado copiadas de la home; partida, moves y aprendimos salen del historial
// de cada cliente. Minimal y Pietra no tienen caso publicado (solo fotos): no tienen pagina.
export const CASOS = [
  {
    k: 'stromberg', name: 'Stromberg',
    sub: 'Parlantes y audio portátil. Le pusimos orden a Meta, sumamos creativos UGC por lote y separamos la marca en Google.',
    stat: ['×2', 'pedidos por día en septiembre, contra antes de Worker'],
    facts: [['Rubro', 'Ecommerce · Audio'], ['Canales', 'Meta · Google · Email'], ['Con Worker desde', 'Agosto 2026']],
    partida: [
      'Stromberg vende parlantes y equipos de audio portátil en su tienda de Shopify. Cuando arrancamos, en agosto de 2026, la marca ya invertía en Meta y en Google. Lo primero no fue tocar campañas: fue entender a quién le vende y con qué argumentos.',
      'Hicimos un análisis estratégico de la marca con 6 buyer personas, cada uno con su ángulo, y mapeamos 8 conceptos creativos para probar en pauta. En paralelo auditamos la tienda en lo técnico y en conversión (velocidad, home, ficha de producto, carrito, confianza y mobile), para que el tráfico pago llegara a una página preparada para vender.',
    ],
    moves: [
      ['Meta Ads', 'Reestructuramos la cuenta.', 'Ordenamos campañas y conjuntos para que el presupuesto se concentre en lo que vende y deje de repartirse en lo que no. Cada anuncio responde a uno de los conceptos del análisis, así se puede leer qué argumento vende y cuál no.'],
      ['Creatividades', 'Creativos UGC por lote.', 'Producimos los creativos por lotes y los rotamos: los que ganan reciben presupuesto y los que se gastan se reemplazan. A cada creador le damos un territorio narrativo y no un guion cerrado, por ejemplo el parlante en la previa de una salida. El video se siente propio y no un aviso leído.'],
      ['Copies', 'De la ficha a la escena.', 'Los textos pasaron de enumerar especificaciones a mostrar la escena de uso: dónde suena, con quién, qué cambia en la juntada. Los datos técnicos quedan para quien ya está por decidir.'],
      ['Creatividades', 'Estáticos de decisión.', 'En septiembre, el 86% de la inversión de Meta estaba en video y ninguno de los 30 anuncios activos mencionaba la garantía ni el precio en cuotas, dos argumentos que ya estaban en cada ficha del sitio. Sumamos estáticos pensados para quien ya conoce el producto y necesita un motivo para comprar.'],
      ['Google Ads', 'La marca, en su propia campaña.', 'En los 30 días del 29/08 al 27/09, la búsqueda «stromberg» sola explicaba el 53% de las conversiones de la cuenta. Le dimos un grupo de anuncios propio, la competencia pasó a una campaña aparte y en Performance Max excluimos la marca. Así se ve por separado lo que ya te buscaba y lo que es venta nueva.'],
      ['Email', 'Bienvenida y carrito en Klaviyo.', 'Armamos el flujo de bienvenida y el de carrito abandonado, de 3 mails cada uno, en voseo y con los argumentos que ya funcionaban en pauta: garantía oficial, cuotas y envío.'],
    ],
    aprendimos: [
      ['Los canales no se suman.', 'Lo que atribuyen Google y Meta, juntos, supera los pedidos reales de la tienda. Por eso este caso se mide con pedidos de Shopify y no sumando lo que reporta cada plataforma.'],
      ['Más presupuesto puede comprar repetición.', 'Antes de Black Friday, Meta recomendó subir fuerte la inversión de un conjunto. No lo hicimos: la frecuencia mostraba que más inversión iba a mostrarle el anuncio otra vez a la misma gente, no a compradores nuevos.'],
      ['Lo que ya vendió, se reusa.', 'En remarketing usamos piezas que ya habían vendido en frío, con el mismo posteo, para no perder los comentarios y las reacciones que juntaron.'],
      ['En email, la frecuencia pesa más que la urgencia.', 'En Cyber y Black, poner urgencia en el asunto no subió la apertura, y concentrar muchos mails en pocos días la bajó. Para diciembre quedó un mail la primera semana y hasta dos en las siguientes.'],
    ],
    baH: 'El doble de pedidos, todos los días.',
    baTop: ['Pedidos por día', 'promedio diario · Shopify'],
    bars: [['Antes de Worker', '21/07 al 17/08', '1,3'], ['Con Worker', 'septiembre 2026', '2,6']],
    note: ['Fuente: pedidos diarios de la tienda, sumados en Brain', 'Sin facturación ni ROAS de plataforma'],
    kpis: [['Pedidos por día', '×2', 'Septiembre contra el mes anterior a Worker.'], ['Costo por compra en Meta', '−56%', '21/07 al 17/08 contra septiembre.']],
    meth: [['Qué se cuenta', 'Pedidos de Shopify, sumados día por día en Brain.'], ['Antes', '21/07 al 17/08 de 2026, antes de que arrancara Worker.'], ['Después', 'Septiembre. Dejamos afuera la previa del Día de la Madre para no inflar la comparación.']],
    servicios: ['agencia-meta-ads', 'agencia-google-ads'],
  },
  {
    k: 'blackhorn', name: 'Black Horn',
    sub: 'Carteras, mochilas y bolsos de cuero. Lanzamos Google Ads desde cero, rearmamos Meta con UGC y video y sumamos los flujos de email.',
    stat: ['+117%', 'pedidos online en la temporada del Día de la Madre, contra 2025'],
    facts: [['Rubro', 'Marroquinería'], ['Canales', 'Meta · Google · Email'], ['Tienda', 'Tiendanube']],
    partida: [
      'Black Horn es una marca argentina que diseña carteras, bolsos, mochilas, materas y accesorios de cuero para el uso diario y los viajes. Vende en su tienda de Tiendanube y tiene productos que la gente ya reconoce, como la Matera Morgan y el portafolio Clarissa.',
      'La marca no tenía Google Ads. El email arrancó como una prueba en octubre de 2025 y quedó como servicio fijo. La fecha que más pesa en su año es el Día de la Madre, y por eso este caso se mide en esa temporada.',
    ],
    moves: [
      ['Google Ads', 'Google Ads, desde cero.', 'Lanzamos Google Ads para llegar a quien ya está buscando un bolso o una mochila de cuero.'],
      ['Meta Ads', 'Meta, con UGC y video.', 'Reestructuramos la cuenta y cambiamos las piezas: más UGC y más video, con el producto en uso. Además revisamos el historial de la cuenta para encontrar los videos que más vendieron desde el arranque y ya no estaban corriendo, como los unboxing de la Matera Morgan, y volver a pautarlos.'],
      ['Creatividades', 'El Día de la Madre, en tres piezas.', 'Partimos del documento de inspiración que armó la marca, «The Mother’s Edit», y lo bajamos a tres piezas: una serie de situaciones, un carrusel narrativo y un cierre de regalo con la Matera Morgan.'],
      ['WhatsApp', 'Mensajes sin descuento.', 'Para la misma fecha armamos dos mensajes, apertura y recordatorio, para que la vendedora los envíe a mano. Sin descuento: el ángulo fue la variedad de regalos y la urgencia del calendario.'],
      ['Email', 'Bienvenida, carrito y calendario.', 'Armamos los flujos automáticos: uno para quien se suscribe y otro para quien deja el carrito sin pagar. El beneficio de bienvenida es un regalo con la compra, no un porcentaje de descuento. Cada mes, además, sale un calendario de envíos con un concepto por semana: lanzamientos, regalos, viajes y fechas.'],
      ['Promos', 'Black Week sin bajar precios.', 'En Black Week el foco estuvo en el envío sin cargo y las cuotas, no en el descuento.'],
    ],
    aprendimos: [
      ['La bienvenida rinde.', 'En el mes previo al 13 de noviembre de 2026, el primer mail del flujo de bienvenida tuvo 62,8% de apertura y 15,5% de clics.'],
      ['El nombre en el asunto funciona.', 'De los últimos 10 envíos entre el 22/10 y el 27/11 de 2026, el único asunto con el nombre del contacto fue el que más vendió.'],
      ['El email vende con demora.', 'Las ventas que trae un envío entran entre 3 y 4 días después. Un mail no se evalúa el mismo día que sale.'],
      ['El catálogo necesita control.', 'Si el catálogo dinámico de Meta se optimiza solo por el costo de cada compra, empuja los productos más baratos. Antes de leer los resultados de Meta miramos qué parte de la inversión se lleva.'],
    ],
    baH: 'Más del doble de pedidos en la fecha más fuerte.',
    baTop: ['Pedidos online', 'temporada Día de la Madre · Tiendanube'],
    bars: [['Temporada 2025', '19/09 al 18/10', '180'], ['Temporada 2026', '19/09 al 18/10 · con Worker', '390']],
    note: ['Fuente: pedidos de Tiendanube, sumados en Brain', 'Sin facturación ni ROAS de plataforma'],
    kpis: [['Pedidos online', '+117%', 'Contra la misma temporada de 2025.'], ['Pedidos de diferencia', '+210', 'Más pedidos en la misma ventana de fechas.']],
    meth: [['Qué se cuenta', 'Pedidos de Tiendanube, sumados día por día en Brain.'], ['Antes', '19/09 al 18/10 de 2025.'], ['Después', '19/09 al 18/10 de 2026, la misma ventana del Día de la Madre.']],
    servicios: ['agencia-google-ads', 'agencia-ecommerce', 'agencia-tiendanube'],
  },
  {
    k: 'simonetta', name: 'Simonetta Orsini',
    sub: 'Alta joyería. Un anuncio para cada pieza, con el mensaje de WhatsApp ya escrito y creativos que rotan todo el tiempo.',
    stat: ['×6,6', 'consultas por WhatsApp desde Meta, contra el año anterior'],
    facts: [['Rubro', 'Alta joyería'], ['Canal', 'Meta'], ['Objetivo', 'Conversaciones por WhatsApp']],
    partida: [
      'Simonetta Orsini es una casa de alta joyería y relojería con cinco generaciones de historia familiar. Sus piezas no se compran con un clic en un carrito: la venta se cierra conversando. Por eso el objetivo de la pauta es que escriba la persona correcta, no que escriba mucha gente.',
      'Hay dos condiciones que ordenan todo el trabajo. La audiencia es chica y se cansa rápido de ver lo mismo. Y el lujo, en la Argentina, pide discreción: comunicar exclusividad sin ostentación. La inversión estaba repartida entre Google y Meta.',
    ],
    moves: [
      ['Meta Ads', 'Un anuncio por pieza.', 'Cada joya tiene su propio anuncio, así quien escribe ya sabe qué pieza quiere ver. Y no mezclamos dos piezas en un mismo anuncio: Meta combina textos y títulos por su cuenta, y un título pensado para un anillo no puede aparecer sobre la foto de un collar.'],
      ['WhatsApp', 'El mensaje, ya escrito.', 'El anuncio abre WhatsApp con un mensaje precargado sobre esa pieza. Empezar la charla cuesta un toque. Como los anuncios que abren WhatsApp no tienen una URL donde poner parámetros de seguimiento, ese mensaje distinto por pieza cumple ese rol: del lado del chat queda registrado qué joya despertó la consulta.'],
      ['Creatividades', 'Creativos que rotan.', 'Rotamos las piezas constantemente para que el anuncio no se gaste y el costo por conversación no suba. Con una audiencia chica rotamos también el texto, aunque la imagen sea nueva.'],
      ['Copies', 'Un solo registro.', 'Los textos pasaron a un español neutro y sobrio, sin mezclar voseo con tuteo, con el tono contenido que pide la marca.'],
      ['Inversión', 'Más peso en Meta.', 'Movimos presupuesto de Google a Meta, que es el canal que trae conversaciones reales por WhatsApp.'],
    ],
    aprendimos: [
      ['Un clic no es una conversación.', 'En julio de 2026, el 93% de lo que Google contaba como conversión eran clics al botón de WhatsApp del sitio. Desde entonces se reporta por separado: contactos iniciados en la web por un lado, conversaciones desde Meta por el otro.'],
      ['Segmentar angosto es una decisión.', 'En joyería de este nivel manda la calidad de la consulta, no el volumen. Preferimos pocas conversaciones con intención de compra antes que muchas sin ella.'],
      ['Las campañas no se reinician.', 'Con una audiencia chica, reiniciar una campaña borra lo que aprendió. Los cambios se hacen sobre lo que ya está corriendo.'],
    ],
    baH: '6,6 veces más conversaciones.',
    baTop: ['Conversaciones por WhatsApp', 'iniciadas desde anuncios de Meta'],
    bars: [['Año anterior', '', '18'], ['Este año', '19/09 al 18/10 de 2026', '118']],
    note: ['Fuente: conversaciones iniciadas desde Meta, sumadas en Brain', 'Una conversación no es una venta'],
    kpis: [['Conversaciones', '×6,6', 'Contra el mismo período del año anterior.'], ['Costo por conversación', '−70%', 'Mismo período de comparación.']],
    meth: null,
    servicios: ['agencia-meta-ads'],
  },
  {
    k: 'elepants', name: 'Elepants',
    sub: 'Indumentaria. Pasamos el peso de la inversión de Google a Meta y armamos un sistema de 8 ángulos creativos.',
    stat: ['+57%', 'pedidos de septiembre contra septiembre de 2025'],
    facts: [['Rubro', 'Indumentaria'], ['Canales', 'Meta · Google'], ['Con Worker desde', 'Abril 2026']],
    partida: [
      'Elepants es una marca argentina de indumentaria con más de 10 años en el mercado, conocida por sus pants. Arrancamos a trabajar juntos en abril de 2026.',
      'Históricamente, la mayor parte de la inversión iba a Google, porque la marca sentía que Meta le rendía menos. Y el equipo de Elepants produce sus propias piezas, con un criterio de diseño muy cuidado. Nuestro trabajo en creatividad no es diseñar: es decidir qué decir, cuándo y desde qué ángulo, y leer qué funcionó.',
    ],
    moves: [
      ['Inversión', 'De Google a Meta.', 'Pasamos el peso del presupuesto de Google a Meta. Google sigue en el plan, con menos participación.'],
      ['Creatividades', '8 ángulos creativos.', 'Armamos con la marca un banco de 8 ángulos para hablarle al cliente desde distintos lugares y ver cuál vende más, con un calendario trimestral de piezas. Ellos producen y nosotros definimos el ángulo de cada pieza y medimos cómo rinde.'],
      ['Fechas', 'Cyber Monday, pieza por pieza.', 'Para Cyber Monday bajamos 19 piezas en tres tamaños (1080x1350, 1080x1080 y 1080x1920) y guiones de video pensados sin persona a cámara: qué filmar y qué texto va en pantalla.'],
      ['Control', 'La oferta, visible en todos los formatos.', 'Antes de entregar cada tanda revisamos que el producto en oferta se vea en los tres formatos y no solo en el vertical. Si el cuadrado lo corta, se cambia la foto o se recompone el encuadre, nunca se recorta automático.'],
      ['Creatividades', 'Humor con reglas.', 'Probamos memes como ángulo, sin la estética de meme improvisado y sin personas ni marcas de terceros reconocibles en la pauta.'],
      ['Email y WhatsApp', 'Lo mismo, en cada canal.', 'El email adapta la pieza principal de cada fecha sin reescribirla. Para WhatsApp segmentamos la base: primero quienes ya compraron, y afuera los mayoristas.'],
    ],
    aprendimos: [
      ['Varios ganadores a la vez.', 'En el Día del Padre rindieron varios creativos al mismo tiempo, no uno solo. Pasada la fecha, los del evento se apagan y entran otros. Conviene tener varios ángulos en el aire en vez de apostar todo a una pieza.'],
      ['El ROAS de Meta no alcanza.', 'Lo que Meta se atribuye queda muy por encima de lo que muestra la tienda. Por eso medimos con pedidos reales, no con el retorno que reporta la plataforma.'],
    ],
    baH: 'Mismo mes, 57% más pedidos.',
    baTop: ['Pedidos de septiembre', 'mes completo · tienda online'],
    bars: [['Septiembre 2025', 'antes de Worker', '194'], ['Septiembre 2026', 'con Worker', '304']],
    note: ['Fuente: pedidos de la tienda, sumados en Brain', 'Sin facturación ni ROAS de plataforma'],
    kpis: [['Pedidos de septiembre', '+57%', 'Contra septiembre de 2025, antes de Worker.'], ['Hot Sale', '+28%', '582 → 746 pedidos, mayo contra mayo.']],
    meth: [['Qué se cuenta', 'Pedidos de la tienda, sumados día por día en Brain.'], ['Antes', 'Septiembre 2025, antes de que arrancara Worker en abril de 2026.'], ['Después', 'Septiembre 2026. El Hot Sale compara mayo contra mayo.']],
    servicios: ['agencia-meta-ads', 'agencia-ecommerce'],
  },
  {
    k: 'nakiki', name: 'Nakiki Tienda',
    sub: 'Venta mayorista de productos holísticos. Abrimos una campaña optimizada a compra y conectamos las ventas reales del sistema de gestión con Meta.',
    stat: ['×2,3', 'ventas cobradas que vienen de Meta, por mes'],
    facts: [['Rubro', 'Mayorista holístico'], ['Canal', 'Meta'], ['Ventas medidas en', 'Odoo']],
    partida: [
      'Nakiki vende al por mayor productos holísticos y de decoración: sahumerios, cristales, atrapasoles, giradores de viento. Le vende a revendedoras y a locales y distribuidores, que son su foco estratégico. La pauta le habla solo al canal mayorista.',
      'La venta casi nunca termina en la web. Se arma por WhatsApp con un presupuesto y se cobra en Odoo, el sistema de gestión. Para Meta, esa venta era invisible: la plataforma optimizaba sin saber qué anuncio había terminado en una venta cobrada.',
    ],
    moves: [
      ['Meta Ads', 'Una campaña optimizada a compra.', 'Abrimos una campaña de ventas que le pide a Meta compradores, no clics ni visitas, y que excluye a quienes ya compraron usando la lista de clientes de Odoo.'],
      ['Datos', 'Las ventas reales, conectadas.', 'Conectamos las ventas del sistema de gestión con Meta, así la plataforma aprende de lo que de verdad se cobró. En septiembre de 2026 cargamos 533 ventas de Odoo en una sola tanda, con el número de presupuesto como identificador para que una venta que pasó por la web y por WhatsApp no se cuente dos veces.'],
      ['Meta Ads', 'Los contactos, como métrica de las campañas de mensajes.', 'Las campañas de WhatsApp y de formularios se miden por lo que buscan: contactos. De junio a julio de 2026, los contactos totales pasaron de 2.339 a 3.181 (+36%): conversaciones de WhatsApp +30% y formularios +59%.'],
      ['Meta Ads', 'Nombres que se leen.', 'Ordenamos la nomenclatura de campañas y anuncios para que cualquiera entienda qué se está probando en cada uno.'],
      ['Google Ads', 'Búsquedas medidas con ventas.', 'En Google cruzamos cada palabra clave con las ventas de Odoo para decidir qué búsquedas siguen y cuáles no, y excluimos a los clientes actuales de la campaña de búsquedas genéricas.'],
    ],
    aprendimos: [
      ['La conversación más barata no es la que más vende.', 'Cruzando cada anuncio con las ventas de Odoo, la campaña con el menor costo por conversación de la cuenta casi no cerraba ventas. El presupuesto se decide con lo cobrado.'],
      ['El píxel ayuda a optimizar, no a decidir.', 'Meta atribuye personas: si reconoce a alguien que tocó un anuncio, se queda con la venta. Ese número sirve para que la plataforma aprenda. Para decidir inversión vale el cierre de Odoo.'],
      ['El ciclo de compra es largo.', 'En los 30 días al 5 de noviembre de 2026, una compra tardó en promedio 39,9 días y 3,7 interacciones en cerrarse. Una semana sin ventas no alcanza para apagar un anuncio.'],
    ],
    baH: 'Más del doble de ventas cobradas.',
    baTop: ['Ventas cobradas desde Meta', 'según Odoo, el sistema de gestión'],
    bars: [['Agosto 2026', 'primer mes con datos en Odoo', '40'], ['19/09 al 18/10', 'el período siguiente', '92']],
    note: ['Fuente: ventas de Odoo atribuidas a Meta', 'Ventas cobradas, no conversiones de plataforma'],
    kpis: [['Ventas cobradas', '×2,3', 'Ventas por mes que vienen de Meta.'], ['Costo por venta', '−35%', 'Mismo período de comparación.']],
    meth: [['Qué se cuenta', 'Ventas cobradas en Odoo que vienen de Meta.'], ['Antes', 'Agosto 2026, ya con Worker.'], ['Después', '19/09 al 18/10 de 2026.']],
    servicios: ['agencia-meta-ads', 'agencia-marketing-ia'],
  },
  {
    k: 'valker', name: 'Valker',
    sub: 'Moda masculina. Rehicimos Google Ads desde cero, pasamos Meta a video y sumamos automatizaciones de email con cupón.',
    stat: ['+89%', 'pedidos online por mes'],
    facts: [['Rubro', 'Moda masculina'], ['Canales', 'Meta · Google · Email'], ['Tienda', 'Tiendanube']],
    partida: [
      'Valker es una marca de moda masculina. La tienda online es una parte del negocio, que también vende en locales propios y por mayor. Empezamos en octubre de 2025.',
      'En la cuenta de Meta, lo que históricamente había vendido era el video. Los estáticos traían alguna venta pero cara, y los GIF ya se habían probado sin buen resultado. En Google corría una Performance Max armada antes de que llegáramos.',
      'Como la tienda online es solo una parte de las ventas, definimos medir el trabajo con los pedidos de Tiendanube: la cuenta de publicidad no explica lo que se vende en los locales.',
    ],
    moves: [
      ['Google Ads', 'Google, desde cero.', 'Apagamos la Performance Max que venía corriendo y armamos la cuenta de nuevo.'],
      ['Meta Ads', 'Meta, en video.', 'El video es lo que vende en esta cuenta, así que corrimos la inversión hacia video y dejamos la estática como apoyo.'],
      ['Email', 'Automatizaciones con cupón.', 'Bienvenida, carrito abandonado y cashback, cada una con su cupón. Cada flujo tiene su propio prefijo de código, así en la tienda se ve qué automatización trajo cada pedido. En septiembre de 2026, 55 de los 193 pedidos de la tienda (28,5%) se hicieron con uno de esos cupones. A diciembre de 2026 hay 7 flujos activos.'],
      ['Email', 'Asuntos cortos y con humor.', 'Los asuntos tienen 45 caracteres como máximo y un dato concreto. Cuando el producto lo permite, usamos memes, que a la marca le funcionan.'],
      ['Fechas', 'Un Cyber que dura toda la semana.', 'Para el Cyber Valker sacamos las piezas de cuenta regresiva (teaser, últimas 48 horas, último día), porque duran poco en pauta, y dejamos 5 estáticas y 3 carruseles que sirven toda la semana, con los tres beneficios juntos en cada pieza. El carrusel de más vendidos se armó con los pedidos de la tienda del mes anterior, no a ojo.'],
    ],
    aprendimos: [
      ['El descuento fuerte no es la palanca.', 'En enero de 2026, descuentos de 40%, 50% y 60% no levantaron la venta. Un plan que solo apuesta a bajar más el precio ya se probó.'],
      ['Se simplifica el diseño, no el volumen.', 'Cuando la carga de trabajo aprieta, la cantidad de mails del calendario se mantiene y lo que se simplifica es el diseño.'],
    ],
    baH: 'Casi el doble de pedidos en la tienda online.',
    baTop: ['Pedidos online', 'por mes · Tiendanube'],
    bars: [['Octubre 2025', 'primer mes con Worker', '101'], ['Con Worker', '', '191']],
    note: ['Fuente: pedidos de Tiendanube, sumados en Brain', 'Sin facturación ni ROAS de plataforma'],
    kpis: [['Costo por venta en Meta', '−28%', 'Cada venta desde Meta cuesta menos que al arrancar.'], ['ROAS de Google', '8,9 → 11,8', 'Con la cuenta de Google rearmada.']],
    meth: null,
    servicios: ['agencia-google-ads', 'agencia-ecommerce', 'agencia-tiendanube'],
  },
];
