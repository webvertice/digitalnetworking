/* =========================================================
   VÉRTICE — Artigos do blogue
   Para publicar um artigo novo, copiar um bloco e colocá-lo no topo.
   cat: "ai" | "tech" | "mkt" | "web"
   body: lista de blocos ["p", texto] · ["h", título] · ["ul", [itens]]
   ========================================================= */
window.VERTICE_POSTS = [
  {
    slug: "ia-pequenos-negocios", cat: "ai", date: "2026-12-09", min: 4,
    pt: {
      title: "Como usar a IA num pequeno negócio, sem complicar",
      excerpt: "Cinco usos práticos da inteligência artificial que poupam horas por semana, mesmo sem conhecimentos técnicos.",
      body: [
        ["p", "A inteligência artificial deixou de ser assunto só para grandes empresas. Hoje, um restaurante, um salão ou uma loja podem usá-la para ganhar tempo em tarefas repetitivas — desde que saibam por onde começar."],
        ["h", "Cinco usos que funcionam já"],
        ["ul", ["Escrever rascunhos de publicações para as redes sociais.", "Responder mais depressa a perguntas frequentes de clientes.", "Resumir emails longos ou documentos de fornecedores.", "Criar descrições de produtos para a loja online.", "Traduzir conteúdos do site para outros idiomas."]],
        ["h", "O cuidado a ter"],
        ["p", "A IA é uma ajuda, não um substituto. Revê sempre o que ela escreve, não partilhes dados pessoais de clientes e garante que o tom continua a ser o da tua marca."],
        ["p", "Começa por uma tarefa só, mede o tempo que poupas e alarga a partir daí."]
      ]
    },
    en: {
      title: "How to use AI in a small business without overcomplicating it",
      excerpt: "Five practical uses of artificial intelligence that save hours every week, no technical skills required.",
      body: [
        ["p", "Artificial intelligence is no longer just for big companies. Today a restaurant, a salon or a shop can use it to save time on repetitive tasks — as long as they know where to start."],
        ["h", "Five uses that work right now"],
        ["ul", ["Drafting social media posts.", "Answering frequent customer questions faster.", "Summarising long emails or supplier documents.", "Writing product descriptions for your online store.", "Translating website content into other languages."]],
        ["h", "What to watch out for"],
        ["p", "AI is a helper, not a replacement. Always review what it writes, never share customers' personal data, and make sure the tone still sounds like your brand."],
        ["p", "Start with a single task, measure the time you save and build from there."]
      ]
    },
    es: {
      title: "Cómo usar la IA en un pequeño negocio, sin complicarse",
      excerpt: "Cinco usos prácticos de la inteligencia artificial que ahorran horas cada semana, sin conocimientos técnicos.",
      body: [
        ["p", "La inteligencia artificial ya no es solo cosa de grandes empresas. Hoy un restaurante, un salón o una tienda pueden usarla para ahorrar tiempo en tareas repetitivas, siempre que sepan por dónde empezar."],
        ["h", "Cinco usos que ya funcionan"],
        ["ul", ["Redactar borradores de publicaciones para redes sociales.", "Responder más rápido a las preguntas frecuentes de clientes.", "Resumir emails largos o documentos de proveedores.", "Crear descripciones de productos para la tienda online.", "Traducir los contenidos de la web a otros idiomas."]],
        ["h", "Lo que hay que vigilar"],
        ["p", "La IA es una ayuda, no un sustituto. Revisa siempre lo que escribe, no compartas datos personales de clientes y asegúrate de que el tono sigue siendo el de tu marca."],
        ["p", "Empieza por una sola tarea, mide el tiempo que ahorras y amplía a partir de ahí."]
      ]
    }
  },
  {
    slug: "sinais-site-perde-clientes", cat: "web", date: "2026-12-05", min: 3,
    pt: {
      title: "5 sinais de que o teu site está a perder clientes",
      excerpt: "Se o teu site tem algum destes problemas, há visitantes a ir embora antes de te contactarem.",
      body: [
        ["p", "Um site pode parecer bem à primeira vista e, mesmo assim, afastar clientes todos os dias. Estes são os sinais mais comuns que encontramos."],
        ["ul", ["Demora mais de 3 segundos a abrir no telemóvel.", "O contacto ou o botão de reserva não está visível logo no início.", "Os textos falam da empresa, mas não do que o cliente ganha.", "Fotografias escuras, desfocadas ou de banco de imagens genéricas.", "Informação desatualizada: horários, preços ou promoções antigas."]],
        ["h", "O que fazer"],
        ["p", "Abre o teu site no telemóvel como se fosses um cliente e tenta marcar, comprar ou pedir informação. Se demorar mais de três toques, há margem para melhorar."]
      ]
    },
    en: {
      title: "5 signs your website is losing you customers",
      excerpt: "If your site has any of these problems, visitors are leaving before they get in touch.",
      body: [
        ["p", "A site can look fine at first glance and still turn customers away every day. These are the most common signs we come across."],
        ["ul", ["It takes more than 3 seconds to load on mobile.", "Contact details or the booking button aren't visible straight away.", "The copy talks about the company, not about what the customer gets.", "Dark, blurry or generic stock photos.", "Out-of-date information: opening hours, prices or old promotions."]],
        ["h", "What to do"],
        ["p", "Open your site on your phone as if you were a customer and try to book, buy or ask a question. If it takes more than three taps, there's room to improve."]
      ]
    },
    es: {
      title: "5 señales de que tu web está perdiendo clientes",
      excerpt: "Si tu web tiene alguno de estos problemas, hay visitantes que se van antes de contactarte.",
      body: [
        ["p", "Una web puede parecer correcta a primera vista y, aun así, alejar clientes cada día. Estas son las señales más habituales que encontramos."],
        ["ul", ["Tarda más de 3 segundos en abrir en el móvil.", "El contacto o el botón de reserva no se ven nada más entrar.", "Los textos hablan de la empresa, no de lo que gana el cliente.", "Fotos oscuras, borrosas o de banco de imágenes genéricas.", "Información desactualizada: horarios, precios o promociones antiguas."]],
        ["h", "Qué hacer"],
        ["p", "Abre tu web en el móvil como si fueras un cliente e intenta reservar, comprar o pedir información. Si te lleva más de tres toques, hay margen de mejora."]
      ]
    }
  },
  {
    slug: "seo-local-google", cat: "mkt", date: "2026-12-02", min: 4,
    pt: {
      title: "SEO local: como aparecer quando te procuram no Google",
      excerpt: "Os passos essenciais para o teu negócio surgir nas pesquisas da tua zona e no Google Maps.",
      body: [
        ["p", "Quando alguém pesquisa “restaurante perto de mim” ou “cabeleireiro em Braga”, o Google mostra primeiro os negócios locais mais relevantes. Estar nessa lista vale mais do que muita publicidade."],
        ["h", "Os essenciais"],
        ["ul", ["Criar e completar o Perfil de Empresa no Google, com fotos e horário.", "Usar o mesmo nome, morada e telefone em todo o lado.", "Pedir avaliações a clientes satisfeitos e responder a todas.", "Ter no site uma página por serviço e por localidade, se fizer sentido.", "Garantir que o site é rápido e funciona bem no telemóvel."]],
        ["p", "O SEO local é um trabalho contínuo, mas os primeiros resultados aparecem muitas vezes em poucas semanas."]
      ]
    },
    en: {
      title: "Local SEO: how to show up when people search for you on Google",
      excerpt: "The essential steps to get your business into local searches and Google Maps.",
      body: [
        ["p", "When someone searches for “restaurant near me” or “hairdresser in Porto”, Google shows the most relevant local businesses first. Being on that list is worth more than a lot of advertising."],
        ["h", "The essentials"],
        ["ul", ["Create and complete your Google Business Profile, with photos and opening hours.", "Use the same name, address and phone number everywhere.", "Ask happy customers for reviews and reply to every one.", "Have one page per service and per location on your site, where it makes sense.", "Make sure your site is fast and works well on mobile."]],
        ["p", "Local SEO is ongoing work, but the first results often show up within a few weeks."]
      ]
    },
    es: {
      title: "SEO local: cómo aparecer cuando te buscan en Google",
      excerpt: "Los pasos esenciales para que tu negocio salga en las búsquedas de tu zona y en Google Maps.",
      body: [
        ["p", "Cuando alguien busca “restaurante cerca de mí” o “peluquería en Valencia”, Google muestra primero los negocios locales más relevantes. Estar en esa lista vale más que mucha publicidad."],
        ["h", "Lo esencial"],
        ["ul", ["Crear y completar el Perfil de Empresa en Google, con fotos y horario.", "Usar el mismo nombre, dirección y teléfono en todas partes.", "Pedir reseñas a clientes satisfechos y responderlas todas.", "Tener en la web una página por servicio y por localidad, si tiene sentido.", "Asegurarte de que la web es rápida y funciona bien en el móvil."]],
        ["p", "El SEO local es un trabajo continuo, pero los primeros resultados suelen llegar en pocas semanas."]
      ]
    }
  },
  {
    slug: "seguranca-basica-site", cat: "tech", date: "2026-11-27", min: 3,
    pt: {
      title: "Segurança do site: o mínimo que qualquer negócio deve garantir",
      excerpt: "Uma lista curta e prática para proteger o teu site, os teus dados e a confiança dos teus clientes.",
      body: [
        ["p", "Não é preciso ser especialista em informática para ter um site seguro. Há medidas simples que evitam a maioria dos problemas."],
        ["ul", ["Certificado SSL ativo (o cadeado e o “https” no endereço).", "Plataforma, temas e plugins sempre atualizados.", "Palavras-passe fortes e autenticação em dois passos.", "Cópias de segurança automáticas, guardadas fora do servidor.", "Formulários com proteção contra spam."]],
        ["h", "E se algo correr mal?"],
        ["p", "Com cópias de segurança recentes, um site afetado volta a estar online em pouco tempo. É por isso que incluímos backups em todos os planos de manutenção."]
      ]
    },
    en: {
      title: "Website security: the minimum every business should have in place",
      excerpt: "A short, practical checklist to protect your site, your data and your customers' trust.",
      body: [
        ["p", "You don't need to be an IT expert to have a secure website. A few simple measures prevent most problems."],
        ["ul", ["An active SSL certificate (the padlock and “https” in the address).", "Platform, themes and plugins always up to date.", "Strong passwords and two-factor authentication.", "Automatic backups stored off the server.", "Spam protection on forms."]],
        ["h", "What if something goes wrong?"],
        ["p", "With recent backups, an affected site can be back online quickly. That's why backups are included in every maintenance plan."]
      ]
    },
    es: {
      title: "Seguridad web: lo mínimo que cualquier negocio debe tener",
      excerpt: "Una lista corta y práctica para proteger tu web, tus datos y la confianza de tus clientes.",
      body: [
        ["p", "No hace falta ser experto en informática para tener una web segura. Hay medidas sencillas que evitan la mayoría de los problemas."],
        ["ul", ["Certificado SSL activo (el candado y el “https” en la dirección).", "Plataforma, temas y plugins siempre actualizados.", "Contraseñas fuertes y verificación en dos pasos.", "Copias de seguridad automáticas guardadas fuera del servidor.", "Formularios con protección antispam."]],
        ["h", "¿Y si algo sale mal?"],
        ["p", "Con copias de seguridad recientes, una web afectada vuelve a estar online en poco tiempo. Por eso incluimos backups en todos los planes de mantenimiento."]
      ]
    }
  }
];
