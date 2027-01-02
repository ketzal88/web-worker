// Cambios para aparecer en respuestas de ChatGPT (estudio del 2027-01-01): Buenos Aires en las 6 landings,
// dos landings nuevas (email marketing y Shopify) y la guia de agencias (content/blog/es, draft: true).
//
// BORRADOR: con PUBLICAR = false el build normal ignora este archivo y public/ queda igual.
//   Ver:      npm run preview   (escribe en .preview/public, no toca public/)
//   Publicar: PUBLICAR = true, sacar draft de la guia, npm run build, npm run check, push y deploy. Con OK de Gabriel.

export const PUBLICAR = false;
export const GEO_ACTIVO = PUBLICAR || process.env.GEO_PREVIEW === '1';
export const GEO_LASTMOD = '2027-01-01';

const EMAIL = { t: 'Email marketing para ecommerce: los 5 flujos que venden solos', u: '/blog/automatizacion/email-marketing-ecommerce-flujos/' };
const SHOPIFY = { t: 'Shopify o Tiendanube: cuál conviene para vender en Argentina', u: '/blog/automatizacion/shopify-o-tiendanube-argentina/' };
const ROAS = { t: 'Qué es el ROAS, cómo se calcula y cuál es un buen ROAS para tu tienda', u: '/blog/metricas/que-es-el-roas-como-se-calcula/' };
const META = { t: 'Meta Ads: guía para tiendas online en 2027', u: '/blog/meta-ads/meta-ads-guia-tiendas-online/' };

// slug -> campos que reemplaza. `faqFuera`: pregunta que sale para no pasar de 6. `faqNueva`: va primera.
const CAMBIOS = {
  'agencia-marketing-digital': {
    title: 'Agencia de marketing digital en Buenos Aires',
    description: 'Worker es una agencia de marketing digital de Buenos Aires, Argentina: Meta, Google, creatividades y email, medidos contra las ventas de tu negocio.',
    h1: 'Agencia de marketing digital en Buenos Aires, Argentina',
    lead: 'Worker es una agencia de marketing digital de Buenos Aires que trabaja con tiendas online y empresas B2B de toda la Argentina. Manejamos tus anuncios, tus creativos y tus emails, y medimos todo contra lo que entra a la caja.',
    faqFuera: '¿El diagnóstico tiene costo?',
    faqNueva: {
      q: '¿Dónde está Worker y con qué empresas trabaja?',
      a: 'Worker está en Buenos Aires y funciona desde 2020. Trabajamos de forma remota con tiendas online y empresas B2B de todo el país y de la región. Atendemos de lunes a viernes, de 9 a 18. El primer paso es un diagnóstico gratis, que te queda aunque después no sigas con nosotros.',
    },
  },
  'agencia-ecommerce': {
    title: 'Agencia de ecommerce en Buenos Aires, Argentina',
    description: 'Worker es una agencia de ecommerce de Buenos Aires para tiendas en Tiendanube y Shopify: pauta, creativos, email y CRO, medidos con tus pedidos.',
    h1: 'Agencia de ecommerce en Buenos Aires para tiendas online',
    lead: 'Worker es una agencia de ecommerce de Buenos Aires para tiendas que ya venden y quieren más pedidos sin regalar el margen. Nos ocupamos de la pauta, los creativos, el email y la tienda misma, y miramos todo desde el pedido.',
    faqNueva: {
      q: '¿Trabajan con tiendas de toda la Argentina?',
      a: 'Sí. Estamos en Buenos Aires y trabajamos de forma remota con tiendas de todo el país. Para arrancar necesitamos acceso a las cuentas de anuncios y a los pedidos de tu tienda, y las reuniones son por videollamada. Lo que sí pedimos es que la tienda ya tenga ventas todos los meses.',
    },
  },
  'agencia-tiendanube': {
    title: 'Agencia partner de Tiendanube en Buenos Aires',
    description: 'Worker es una agencia partner de Tiendanube en Buenos Aires: Meta, Google y email medidos con los pedidos de tu tienda a través de una app propia.',
    h1: 'Agencia partner de Tiendanube en Buenos Aires',
    lead: 'Worker es una agencia de Buenos Aires, partner de Tiendanube. Manejamos la pauta, los creativos y el email de tu tienda, y medimos cada canal con los pedidos que registra Tiendanube, gracias a una app propia que la conecta con Worker Brain.',
    faqFuera: '¿El diagnóstico tiene costo?',
    faqNueva: {
      q: '¿Qué agencia de Tiendanube hay en Buenos Aires?',
      a: 'Worker es una de ellas. Somos partner de Tiendanube, estamos en Buenos Aires y trabajamos con tiendas de todo el país. Nos ocupamos de la pauta, los creativos y el email de tiendas que ya venden. Para comparar opciones, Tiendanube publica su propio directorio de agencias, y conviene hablar con dos o tres antes de decidir.',
    },
  },
  'agencia-meta-ads': {
    title: 'Agencia de Meta Ads en Buenos Aires, Argentina',
    description: 'Worker es una agencia de Meta Ads de Buenos Aires: campañas en Facebook e Instagram armadas por margen y medidas con las ventas de tu negocio.',
    h1: 'Agencia de Meta Ads en Buenos Aires para ecommerce y B2B',
    lead: 'Worker es una agencia de Meta Ads de Buenos Aires. Armamos campañas en Facebook e Instagram según el margen de cada producto, sumamos creativos todas las semanas y movemos el presupuesto con los datos.',
    faqFuera: '¿Qué hacen con una cuenta desordenada?',
    faqNueva: {
      q: '¿Qué hace una agencia de Meta Ads como Worker?',
      a: 'Worker maneja la cuenta completa: arma las campañas de Facebook e Instagram, produce los creativos, cuida el catálogo y reparte el presupuesto. Lo hacemos desde Buenos Aires para tiendas y empresas B2B de todo el país. Cobramos un fee mensual que se define en el diagnóstico, y la inversión en anuncios va aparte.',
    },
  },
  'agencia-google-ads': {
    title: 'Agencia de Google Ads en Buenos Aires, Argentina',
    description: 'Worker es una agencia de Google Ads de Buenos Aires: Search, Shopping y Performance Max, con la búsqueda de tu marca separada de la venta nueva.',
    h1: 'Agencia de Google Ads en Buenos Aires: Search, Shopping y PMax',
    lead: 'Worker es una agencia de Google Ads de Buenos Aires para tiendas online y empresas B2B. Google es el canal de quien ya está buscando: el trabajo es llegar a esa búsqueda antes que la competencia y no pagar por ventas que igual iban a pasar.',
    faqNueva: {
      q: '¿Manejan cuentas de Google Ads fuera de Buenos Aires?',
      a: 'Sí. Worker está en Buenos Aires y maneja cuentas de Google Ads de todo el país de forma remota. La zona de tus anuncios se define según dónde vendés o hasta dónde llegan tus envíos, así que una tienda del interior puede pautar en todo el país o solo en su provincia.',
    },
  },
  'agencia-marketing-ia': {
    title: 'Agencia de marketing con IA en Buenos Aires',
    description: 'Worker es una agencia de marketing con IA de Buenos Aires: Worker Brain revisa tus números las 24 horas y las personas del equipo deciden qué cambiar.',
    h1: 'Agencia de marketing con IA en Buenos Aires',
    lead: 'Worker es una agencia de marketing de Buenos Aires que usa IA donde suma: mirar los números todo el día, avisar a tiempo y producir variantes rápido. Las ideas, el criterio y la última palabra son de personas.',
    faqNueva: {
      q: '¿Qué agencia de marketing con IA hay en Argentina?',
      a: 'Worker es una. Estamos en Buenos Aires y desarrollamos Worker Brain, el sistema de IA con el que seguimos las cuentas de nuestros clientes. Hay otras agencias argentinas que también trabajan con IA propia, así que pedile a cada una que te muestre el sistema funcionando con una cuenta real.',
    },
  },
};

const NUEVOS = [
  {
    slug: 'agencia-email-marketing',
    name: 'Email marketing',
    title: 'Agencia de email marketing para ecommerce',
    description: 'Worker es una agencia de email marketing de Buenos Aires para tiendas online: flujos automáticos y campañas en Klaviyo y Perfit, medidos por pedidos.',
    h1: 'Agencia de email marketing para tiendas online en Argentina',
    pill: 'Email',
    lead: 'Worker es una agencia de email marketing de Buenos Aires para tiendas en Tiendanube y Shopify. Armamos los flujos automáticos y las campañas, y contamos en tu tienda cuántos pedidos trajo cada mail.',
    sections: [
      {
        h: 'Qué hacemos con el email de tu tienda',
        p: [
          'Una parte de la gente que entra a tu tienda deja el mail, llena un carrito y se va. Ya pagaste el anuncio que la trajo. El email sirve para volver a hablarle sin pagar otra vez por ese clic.',
          'Nos ocupamos de todo el canal: el formulario que junta los mails, los flujos que salen solos, las campañas de cada mes y la configuración del dominio para que los envíos lleguen a la bandeja de entrada. Escribimos los textos, diseñamos las piezas y las cargamos en tu cuenta.',
        ],
        list: [
          'Bienvenida: sale cuando alguien se suscribe y presenta la marca.',
          'Carrito abandonado: le recuerda el producto a quien empezó a pagar y no terminó.',
          'Post-compra y recompra: acompaña el pedido y vuelve cuando toca reponer.',
          'Campañas: lanzamientos, fechas fuertes y avisos para un segmento de la lista.',
        ],
      },
      {
        h: 'Con qué herramientas trabajamos',
        p: [
          'Usamos sobre todo Klaviyo y Perfit, que ahora se llama Marketing Nube dentro de Tiendanube. Si ya tenés una cuenta andando, trabajamos sobre esa. Si todavía no elegiste, lo vemos en el diagnóstico según tu plataforma y la cantidad de contactos que tengas.',
          'La cuenta y la lista quedan siempre a tu nombre. Si un día dejás de trabajar con nosotros, los flujos siguen funcionando.',
        ],
      },
      {
        h: 'Lo que aprendimos en tiendas argentinas',
        p: [
          'En Black Horn, una marca de marroquinería, armamos la bienvenida con un regalo en lugar de un descuento. En el mes previo al 13 de noviembre de 2026, más de seis de cada diez personas que recibieron ese primer mail lo abrieron. En los envíos de campaña vimos que las ventas siguen entrando tres o cuatro días después, así que no juzgamos un mail por lo que vendió el mismo día.',
          'En Valker, de moda masculina, cada flujo tiene su propio cupón. En septiembre de 2026, 55 de los 193 pedidos de la tienda entraron con un cupón de esos flujos. También vimos que subir el descuento no alcanza: en enero de ese año probaron rebajas cada vez más grandes y las ventas no levantaron.',
        ],
      },
      {
        h: 'Cómo medimos',
        p: [
          'Las herramientas de email se atribuyen cualquier compra de alguien que abrió un mail en los últimos días, aunque haya llegado por otro lado. Por eso, cuando la tienda lo permite, ponemos un cupón distinto en cada flujo y contamos los pedidos que lo usaron. Ese número sale de Tiendanube o de Shopify y lo podés revisar vos.',
          'Worker Brain, nuestro sistema de IA, junta esos pedidos con los de Meta y Google. Así se ve cuánto aporta el email al total de la tienda.',
        ],
      },
      {
        h: 'Para quién sí',
        list: [
          'Tiendas que ya venden todos los meses y casi no usan su lista.',
          'Marcas que pautan y pierden a la mayoría de las visitas sin pedirles el mail.',
          'Tiendas con productos que se reponen o se compran más de una vez por año.',
        ],
      },
      {
        h: 'Para quién no',
        list: [
          'Tiendas que recién abren y todavía no tienen visitas: primero hace falta tráfico.',
          'Quien quiere enviar a una base comprada. Con esas listas no trabajamos.',
          'Quien busca solo el diseño de un newsletter suelto por mes.',
        ],
      },
    ],
    casos: ['blackhorn', 'valker', 'stromberg'],
    blog: [EMAIL, SHOPIFY, ROAS],
    faq: [
      { q: '¿Qué hace una agencia de email marketing para ecommerce?', a: 'Arma y mantiene los mails que venden en una tienda online. En Worker eso incluye el formulario de suscripción, los flujos automáticos de bienvenida, carrito y recompra, las campañas del mes y la configuración del dominio. Después medimos cuántos pedidos salieron de cada mail y ajustamos lo que no funciona.' },
      { q: '¿Cuánto cuesta contratar email marketing en Worker?', a: 'Cobramos un fee mensual que definimos después del diagnóstico, según la cantidad de flujos y campañas que necesite tu tienda. El diagnóstico es gratis. La herramienta de envío se paga aparte, directo a Klaviyo o a Perfit, y su precio depende de cuántos contactos tengas. No pedimos un plazo mínimo.' },
      { q: '¿Trabajan con Klaviyo y con Perfit?', a: 'Sí, con las dos. Klaviyo es la que más usamos en tiendas de Shopify, y Perfit, que hoy es Marketing Nube, se conecta directo con Tiendanube. Las dos permiten armar los flujos que una tienda necesita para empezar, así que no te pedimos cambiar si la que tenés funciona.' },
      { q: '¿Por qué flujo conviene empezar?', a: 'Por carrito abandonado y bienvenida. El carrito le habla a alguien que ya eligió un producto, y la bienvenida alcanza a cada persona nueva que deja su mail. Con esos dos andando sumamos post-compra y recompra, que necesitan un historial de pedidos para saber en qué momento conviene escribir.' },
      { q: '¿Puedo contratar solo email marketing, sin la pauta?', a: 'Sí, si tu tienda ya tiene visitas y ventas por otro lado. El email trabaja sobre la gente que llega, así que necesita que alguien la traiga. Si la pauta la maneja tu equipo u otra agencia, coordinamos con ellos las fechas y las ofertas para que digan lo mismo.' },
      { q: '¿Trabajan con tiendas de todo el país?', a: 'Sí. Worker está en Buenos Aires y trabaja de forma remota con tiendas de toda la Argentina. Para empezar necesitamos acceso a la tienda, a la herramienta de email y a la configuración del dominio. Si no sabés dónde está esa última parte, te ayudamos a encontrarla.' },
    ],
  },
  {
    slug: 'agencia-shopify',
    name: 'Shopify',
    title: 'Agencia Shopify en Buenos Aires, Argentina',
    description: 'Worker es una agencia de Buenos Aires para tiendas Shopify que ya venden: Meta, Google, email con Klaviyo y mejoras de conversión, con tus pedidos.',
    h1: 'Agencia Shopify en Argentina para tiendas que ya venden',
    pill: 'Shopify',
    lead: 'Worker es una agencia de Buenos Aires, partner de Shopify, que trabaja con tiendas que ya están vendiendo. Manejamos la pauta, los creativos y el email, y medimos cada canal con los pedidos que registra Shopify.',
    sections: [
      {
        h: 'Qué hacemos en una tienda Shopify',
        p: [
          'Hay agencias que construyen tiendas Shopify y agencias que les traen ventas. Nosotros hacemos lo segundo. Si necesitás armar la tienda desde cero, te conviene un estudio de desarrollo. Si la tienda ya está andando y querés más pedidos, ahí entramos.',
          'En Meta armamos campañas con el catálogo de Shopify y creativos nuevos por lote. En Google ponemos la búsqueda de tu marca en una campaña aparte y sumamos Shopping con el feed de productos. En Klaviyo dejamos funcionando la bienvenida, el carrito abandonado y las campañas del mes.',
          'También revisamos la tienda. Miramos fichas, velocidad, ofertas y checkout, y te pasamos los cambios en orden, empezando por los que más pedidos pueden mover.',
        ],
      },
      {
        h: 'Lo que cambia al vender con Shopify desde Argentina',
        p: [
          'Shopify Payments no está disponible en Argentina, así que los cobros pasan por un proveedor externo y Shopify suma un recargo por cada venta, que depende del plan. Además, la suscripción se factura en dólares. Son costos que hay que restar antes de decidir cuánto podés pagar por un pedido.',
          'Por eso calculamos el margen con esos costos adentro. Un anuncio que parece rentable en el panel de Meta puede dejar muy poco cuando se descuentan el producto, el envío, la comisión del medio de pago y el recargo de la plataforma.',
        ],
      },
      {
        h: 'Un caso: Stromberg',
        p: [
          'Stromberg vende parlantes y audio portátil en Shopify y trabaja con nosotros desde agosto de 2026. Ordenamos la cuenta de Meta, empezamos a producir creativos UGC por lote y separamos la búsqueda de la marca en Google. En Klaviyo armamos la bienvenida y el carrito abandonado, con tres mails cada uno.',
          'La tienda pasó de 1,3 pedidos por día en las cuatro semanas anteriores a Worker a 2,6 en septiembre de 2026. Son números chicos y los contamos tal cual: salen de los pedidos de Shopify, sumados día por día, y no del panel de anuncios.',
        ],
      },
      {
        h: 'Cómo trabajamos',
        p: [
          'Empezamos con un diagnóstico gratis de la tienda y de las cuentas. Si seguimos, el primer mes ordenamos las campañas y revisamos que el píxel de Meta y la etiqueta de Google registren cada compra una sola vez. Es común encontrar la misma venta contada dos veces cuando hay más de una app de seguimiento instalada.',
          'Después el ritmo es semanal: creativos nuevos, presupuesto que se mueve hacia lo que vende y una reunión con los números. Worker Brain, nuestro sistema de IA, lee los pedidos de Shopify todos los días y avisa cuando algo se sale de lo normal.',
        ],
      },
      {
        h: 'Para quién sí',
        list: [
          'Marcas propias con una tienda Shopify que vende todos los meses.',
          'Tiendas que ya pautan y no saben qué canal les trae los pedidos.',
          'Marcas argentinas que venden en el país o que también venden afuera.',
        ],
      },
      {
        h: 'Para quién no',
        list: [
          'Quien busca solo el diseño, el desarrollo o la migración de la tienda.',
          'Tiendas que todavía no hicieron sus primeras ventas.',
          'Tiendas que revenden lo mismo que otras cien y compiten solo por precio.',
        ],
      },
    ],
    casos: ['stromberg', 'blackhorn', 'elepants'],
    blog: [SHOPIFY, EMAIL, META],
    faq: [
      { q: '¿Qué hace una agencia Shopify?', a: 'Depende de la agencia. Algunas diseñan y programan la tienda, y otras se ocupan de que venda. Worker hace lo segundo: pauta en Meta y Google, creativos, email con Klaviyo y mejoras en fichas y checkout. Para construir una tienda desde cero conviene buscar un estudio de desarrollo especializado en Shopify.' },
      { q: '¿Worker es partner de Shopify?', a: 'Sí, Worker es partner de Shopify y está en Buenos Aires. De todos modos, el programa de partners tiene muchas agencias y no todas hacen lo mismo. Antes de contratar a cualquiera, pedile un caso de una tienda Shopify con nombre y con los pedidos de antes y de después.' },
      { q: '¿Cuánto cobra Worker por una tienda Shopify?', a: 'Un fee mensual que definimos después del diagnóstico, según los canales que haga falta trabajar. El diagnóstico es gratis y no hay plazo mínimo de contrato. La inversión en anuncios, el plan de Shopify y las apps se pagan aparte, siempre desde tus propias cuentas y a tu nombre.' },
      { q: '¿Conviene Shopify o Tiendanube en Argentina?', a: 'Si vendés solo en Argentina y querés cobrar con medios locales, Tiendanube suele ser más directa. Shopify tiene sentido cuando dependés de sus apps o vendés al exterior, y hay que sumarle el recargo por usar un medio de pago externo. Trabajamos con las dos, así que no ganamos nada recomendándote una.' },
      { q: '¿Pueden trabajar con el desarrollador que ya tengo?', a: 'Sí, es lo más habitual. Nosotros revisamos la tienda, armamos la lista de cambios con su prioridad y se la pasamos a quien la mantiene. Después controlamos que la medición siga funcionando, porque un cambio en el tema o una app nueva puede cortar el registro de las compras.' },
      { q: '¿Atienden tiendas Shopify fuera de Buenos Aires?', a: 'Sí. Trabajamos de forma remota con tiendas de toda la Argentina y de otros países de la región. Para empezar necesitamos permisos de colaborador en Shopify y acceso a las cuentas de anuncios y de email. Las reuniones son por videollamada, de lunes a viernes, de 9 a 18.' },
    ],
  },
];

// Devuelve la lista de servicios con los cambios aplicados. Frena si un slug o una pregunta ya no existe.
export function aplicarGeo(servicios) {
  if (!GEO_ACTIVO) return servicios;
  const faltan = Object.keys(CAMBIOS).filter((k) => !servicios.some((s) => s.slug === k));
  if (faltan.length) throw new Error('geo-2027: no existe ' + faltan.join(', '));
  const out = servicios.map((s) => {
    const { faqFuera, faqNueva, ...campos } = CAMBIOS[s.slug] || {};
    let faq = s.faq;
    if (faqFuera) {
      faq = faq.filter((x) => x.q !== faqFuera);
      if (faq.length === s.faq.length) throw new Error(`geo-2027: ${s.slug} no tiene la pregunta "${faqFuera}"`);
    }
    if (faqNueva) faq = [faqNueva, ...faq];
    return { ...s, ...campos, faq };
  });
  return [...out, ...NUEVOS];
}
