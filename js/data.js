/* =========================================================
   VÉRTICE — Conteúdos estruturados
   Serviços · Preços · Exemplos de sites · Paleta do brand kit
   Cada texto tem as três línguas: { pt, en, es }.
   ========================================================= */
(function () {
  var ICON = {
    web: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 8h18M8 21h8M12 18v3"/></svg>',
    brand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 5h7l9 15H13Z"/><path d="M18 3l.7 2.3L21 6l-2.3.7L18 9l-.7-2.3L15 6l2.3-.7Z"/></svg>',
    mgmt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 19V9M10 19V5M16 19v-7M22 19H2"/></svg>'
  };

  /* ---------------- Serviços ---------------- */
  var services = [
    {
      id: "web", icon: ICON.web, priceTab: "web",
      title: { pt: "Websites & Lojas Online", en: "Websites & Online Stores", es: "Webs y Tiendas Online" },
      desc: { pt: "Sites rápidos, bonitos e fáceis de gerir, pensados para transformar visitas em contactos, reservas e vendas.",
              en: "Fast, beautiful, easy-to-manage sites, built to turn visits into enquiries, bookings and sales.",
              es: "Webs rápidas, bonitas y fáciles de gestionar, pensadas para convertir visitas en contactos, reservas y ventas." },
      items: [
        { pt: ["Websites institucionais", "Presença credível: quem és, o que fazes e como te contactar."], en: ["Corporate websites", "A credible presence: who you are, what you do and how to reach you."], es: ["Webs corporativas", "Presencia creíble: quién eres, qué haces y cómo contactarte."] },
        { pt: ["Websites para empresas", "Páginas de serviços, SEO e formulários pensados para gerar pedidos."], en: ["Business websites", "Service pages, SEO and forms built to generate enquiries."], es: ["Webs para empresas", "Páginas de servicios, SEO y formularios pensados para generar contactos."] },
        { pt: ["Lojas online", "Catálogo, pagamentos e envios — vende 24 horas por dia."], en: ["Online stores", "Catalogue, payments and shipping — sell around the clock."], es: ["Tiendas online", "Catálogo, pagos y envíos: vende las 24 horas."] },
        { pt: ["Sistemas de marcação e reservas", "Agenda online para mesas, tratamentos ou consultas."], en: ["Booking systems", "Online scheduling for tables, treatments or appointments."], es: ["Sistemas de citas y reservas", "Agenda online para mesas, tratamientos o consultas."] },
        { pt: ["Landing pages", "Uma página, um objetivo: campanhas e lançamentos."], en: ["Landing pages", "One page, one goal: campaigns and launches."], es: ["Landing pages", "Una página, un objetivo: campañas y lanzamientos."] }
      ]
    },
    {
      id: "brand", icon: ICON.brand, priceTab: "brand",
      title: { pt: "Branding & Design", en: "Branding & Design", es: "Branding y Diseño" },
      desc: { pt: "Identidades com carácter e coerência, para que a tua marca seja reconhecida e lembrada em todo o lado.",
              en: "Identities with character and consistency, so your brand is recognised and remembered everywhere.",
              es: "Identidades con carácter y coherencia, para que tu marca se reconozca y se recuerde en todas partes." },
      items: [
        { pt: ["Criação de logótipo", "Um símbolo simples e memorável, em todas as versões."], en: ["Logo design", "A simple, memorable mark, in every version."], es: ["Diseño de logotipo", "Un símbolo sencillo y memorable, en todas sus versiones."] },
        { pt: ["Identidade visual", "Cores, tipografia e elementos gráficos coerentes."], en: ["Visual identity", "Consistent colours, type and graphic elements."], es: ["Identidad visual", "Colores, tipografía y elementos gráficos coherentes."] },
        { pt: ["Brand kit e manual de normas", "As regras da marca num documento claro, como o nosso."], en: ["Brand kit and guidelines", "Your brand rules in one clear document, like ours."], es: ["Brand kit y manual de marca", "Las reglas de tu marca en un documento claro, como el nuestro."] },
        { pt: ["Materiais gráficos", "Cartões, menus, flyers, sinalética e redes sociais."], en: ["Graphic materials", "Cards, menus, flyers, signage and social media."], es: ["Materiales gráficos", "Tarjetas, cartas, flyers, señalética y redes sociales."] }
      ]
    },
    {
      id: "mgmt", icon: ICON.mgmt, priceTab: "mgmt",
      title: { pt: "Gestão Digital", en: "Digital Management", es: "Gestión Digital" },
      desc: { pt: "Acompanhamento mensal para o teu site e as tuas redes estarem sempre atualizados, seguros e a trabalhar para ti.",
              en: "Monthly support so your site and social channels stay up to date, secure and working for you.",
              es: "Acompañamiento mensual para que tu web y tus redes estén siempre al día, seguras y trabajando para ti." },
      items: [
        { pt: ["Manutenção de websites", "Atualizações, cópias de segurança e monitorização."], en: ["Website maintenance", "Updates, backups and monitoring."], es: ["Mantenimiento web", "Actualizaciones, copias de seguridad y monitorización."] },
        { pt: ["Gestão de conteúdos", "Novos textos, fotos, produtos ou páginas — tratamos nós."], en: ["Content management", "New copy, photos, products or pages — we handle it."], es: ["Gestión de contenidos", "Nuevos textos, fotos, productos o páginas: nos encargamos."] },
        { pt: ["Gestão de redes sociais", "Planeamento, design e publicação de conteúdos."], en: ["Social media management", "Planning, design and publishing."], es: ["Gestión de redes sociales", "Planificación, diseño y publicación de contenidos."] },
        { pt: ["Campanhas e conteúdos digitais", "Peças e apoio para campanhas e promoções."], en: ["Campaigns and digital content", "Assets and support for campaigns and promotions."], es: ["Campañas y contenido digital", "Piezas y apoyo para campañas y promociones."] }
      ]
    }
  ];

  /* ---------------- Preços ----------------
     ⚠️ Valores sugeridos — rever antes do lançamento.
     price: número em euros, sem IVA. unit: "once" (pagamento único) ou "month". */
  var pricing = {
    web: [
      { id: "landing", price: 390, unit: "once",
        name: { pt: "Landing Page", en: "Landing Page", es: "Landing Page" },
        desc: { pt: "Uma página focada num objetivo: campanha, lançamento ou captar contactos.", en: "One page focused on one goal: a campaign, launch or lead capture.", es: "Una página centrada en un objetivo: campaña, lanzamiento o captar contactos." },
        feat: { pt: ["1 página com várias secções", "Design personalizado", "Formulário e WhatsApp", "Adaptada a telemóvel", "SEO base"], en: ["1 page with several sections", "Custom design", "Form and WhatsApp", "Mobile-ready", "Basic SEO"], es: ["1 página con varias secciones", "Diseño personalizado", "Formulario y WhatsApp", "Adaptada al móvil", "SEO básico"] } },
      { id: "essential", price: 690, unit: "once",
        name: { pt: "Website Essencial", en: "Essential Website", es: "Web Esencial" },
        desc: { pt: "O ponto de partida ideal para negócios locais e profissionais.", en: "The ideal starting point for local businesses and professionals.", es: "El punto de partida ideal para negocios locales y profesionales." },
        feat: { pt: ["Até 5 páginas", "Design personalizado", "Google Maps e redes sociais", "SEO base e velocidade", "Formação para editar"], en: ["Up to 5 pages", "Custom design", "Google Maps and social links", "Basic SEO and speed", "Editing training"], es: ["Hasta 5 páginas", "Diseño personalizado", "Google Maps y redes sociales", "SEO básico y velocidad", "Formación para editar"] } },
      { id: "pro", price: 1190, unit: "once", popular: true,
        name: { pt: "Website Profissional", en: "Professional Website", es: "Web Profesional" },
        desc: { pt: "Para negócios que querem crescer online e receber pedidos todos os dias.", en: "For businesses that want to grow online and get enquiries every day.", es: "Para negocios que quieren crecer online y recibir solicitudes cada día." },
        feat: { pt: ["Até 10 páginas", "Blogue ou notícias", "Sistema de reservas ou marcações", "SEO completo e Google Business", "3 línguas opcionais", "1 mês de manutenção grátis"], en: ["Up to 10 pages", "Blog or news", "Booking or appointment system", "Full SEO and Google Business", "Optional 3 languages", "1 month of free maintenance"], es: ["Hasta 10 páginas", "Blog o noticias", "Sistema de reservas o citas", "SEO completo y Google Business", "3 idiomas opcionales", "1 mes de mantenimiento gratis"] } },
      { id: "shop", price: 1490, unit: "once",
        name: { pt: "Loja Online", en: "Online Store", es: "Tienda Online" },
        desc: { pt: "Vende os teus produtos online, com pagamentos e envios integrados.", en: "Sell your products online with built-in payments and shipping.", es: "Vende tus productos online, con pagos y envíos integrados." },
        feat: { pt: ["Até 50 produtos carregados", "MB WAY, cartão e Multibanco", "Envios e faturação", "Gestão de stock", "Formação completa"], en: ["Up to 50 products uploaded", "MB WAY, card and Multibanco", "Shipping and invoicing", "Stock management", "Full training"], es: ["Hasta 50 productos cargados", "MB WAY, tarjeta y Multibanco", "Envíos y facturación", "Gestión de stock", "Formación completa"] } }
    ],
    brand: [
      { id: "logo", price: 290, unit: "once",
        name: { pt: "Logótipo", en: "Logo", es: "Logotipo" },
        desc: { pt: "Um logótipo profissional, pronto para usar em todo o lado.", en: "A professional logo, ready to use everywhere.", es: "Un logotipo profesional, listo para usar en todas partes." },
        feat: { pt: ["2 propostas de conceito", "2 rondas de revisão", "Versões principal, símbolo e monocromática", "Ficheiros para web e impressão"], en: ["2 concept proposals", "2 rounds of revisions", "Primary, symbol and mono versions", "Files for web and print"], es: ["2 propuestas de concepto", "2 rondas de revisión", "Versiones principal, símbolo y monocromática", "Archivos para web e impresión"] } },
      { id: "identity", price: 690, unit: "once", popular: true,
        name: { pt: "Identidade Visual", en: "Visual Identity", es: "Identidad Visual" },
        desc: { pt: "Logótipo, cores e tipografia a trabalhar em conjunto.", en: "Logo, colours and type working together.", es: "Logotipo, colores y tipografía trabajando juntos." },
        feat: { pt: ["Tudo do pacote Logótipo", "Paleta de cores e tipografia", "Cartão de visita", "Modelos para redes sociais", "Guia de marca resumido"], en: ["Everything in Logo", "Colour palette and typography", "Business card", "Social media templates", "Short brand guide"], es: ["Todo lo del paquete Logotipo", "Paleta de colores y tipografía", "Tarjeta de visita", "Plantillas para redes", "Guía de marca resumida"] } },
      { id: "kit", price: 1190, unit: "once",
        name: { pt: "Brand Kit Completo", en: "Complete Brand Kit", es: "Brand Kit Completo" },
        desc: { pt: "Uma marca pronta para crescer, ao nível do nosso próprio brand kit.", en: "A brand ready to grow, at the level of our own brand kit.", es: "Una marca lista para crecer, al nivel de nuestro propio brand kit." },
        feat: { pt: ["Tudo da Identidade Visual", "Manual de normas completo", "Mascote ou ilustração de marca", "Papelaria e sinalética", "Página de brand kit online"], en: ["Everything in Visual Identity", "Full brand guidelines", "Mascot or brand illustration", "Stationery and signage", "Online brand kit page"], es: ["Todo lo de Identidad Visual", "Manual de marca completo", "Mascota o ilustración de marca", "Papelería y señalética", "Página de brand kit online"] } }
    ],
    mgmt: [
      { id: "care", price: 39, unit: "month",
        name: { pt: "Manutenção", en: "Maintenance", es: "Mantenimiento" },
        desc: { pt: "O teu site seguro, atualizado e sempre online.", en: "Your site secure, up to date and always online.", es: "Tu web segura, actualizada y siempre online." },
        feat: { pt: ["Atualizações técnicas", "Cópias de segurança semanais", "Monitorização", "Até 1 h de alterações por mês"], en: ["Technical updates", "Weekly backups", "Monitoring", "Up to 1 h of changes per month"], es: ["Actualizaciones técnicas", "Copias de seguridad semanales", "Monitorización", "Hasta 1 h de cambios al mes"] } },
      { id: "carepro", price: 89, unit: "month", popular: true,
        name: { pt: "Gestão Pro", en: "Care Pro", es: "Gestión Pro" },
        desc: { pt: "Nós tratamos do site; tu tratas do negócio.", en: "We look after the site; you look after the business.", es: "Nosotros cuidamos la web; tú, el negocio." },
        feat: { pt: ["Tudo da Manutenção", "Até 4 h de alterações por mês", "Relatório mensal de visitas", "Otimização de SEO contínua", "Suporte prioritário"], en: ["Everything in Maintenance", "Up to 4 h of changes per month", "Monthly traffic report", "Ongoing SEO", "Priority support"], es: ["Todo lo de Mantenimiento", "Hasta 4 h de cambios al mes", "Informe mensual de visitas", "SEO continuo", "Soporte prioritario"] } },
      { id: "social", price: 190, unit: "month",
        name: { pt: "Redes Sociais", en: "Social Media", es: "Redes Sociales" },
        desc: { pt: "Presença consistente no Instagram e Facebook.", en: "A consistent presence on Instagram and Facebook.", es: "Presencia constante en Instagram y Facebook." },
        feat: { pt: ["8 publicações por mês", "Design alinhado com a marca", "Calendário editorial", "Textos e hashtags", "Relatório mensal"], en: ["8 posts per month", "On-brand design", "Content calendar", "Copy and hashtags", "Monthly report"], es: ["8 publicaciones al mes", "Diseño alineado con la marca", "Calendario editorial", "Textos y hashtags", "Informe mensual"] } }
    ]
  };

  /* ---------------- Exemplos de sites (marcas fictícias) ---------------- */
  var examples = [
    { id: "casa-oliva", cat: "food", url: "casaoliva.pt",
      theme: { bg: "#F4EEE3", ink: "#3A3A24", acc: "#6B6F3A", btn: "#fff", card: "#E7DECD", h: "'Cormorant Garamond', serif", art: "radial-gradient(circle at 65% 40%, #E9C98B 0 16%, transparent 17%), radial-gradient(circle at 40% 65%, #9AA36A 0 22%, transparent 23%), linear-gradient(160deg, #D9CDB6, #B9A98A)", rad: "2px", rad2: "50% 50% 0 0" },
      name: "Casa Oliva",
      type: { pt: "Restaurante", en: "Restaurant", es: "Restaurante" },
      kick: { pt: "Cozinha de estação", en: "Seasonal kitchen", es: "Cocina de temporada" },
      h: { pt: "Comida feita com tempo.", en: "Food made with time.", es: "Comida hecha con calma." },
      p: { pt: "Produtos locais, receitas de família e uma mesa à tua espera.", en: "Local produce, family recipes and a table waiting for you.", es: "Producto local, recetas de familia y una mesa esperándote." },
      btn: { pt: "Reservar mesa", en: "Book a table", es: "Reservar mesa" },
      style: { pt: "Clássico e acolhedor: serifa elegante, tons de azeite e pão.", en: "Classic and warm: elegant serif, olive-oil and bread tones.", es: "Clásico y acogedor: serifa elegante, tonos de aceite y pan." },
      pages: { pt: "Início · Ementa · Reservas · Eventos · Contacto", en: "Home · Menu · Bookings · Events · Contact", es: "Inicio · Carta · Reservas · Eventos · Contacto" },
      feat: { pt: "Reservas online, ementa editável, Google Maps", en: "Online booking, editable menu, Google Maps", es: "Reservas online, carta editable, Google Maps" } },
    { id: "lume", cat: "beauty", url: "lumestudio.pt",
      theme: { bg: "#F8EEEA", ink: "#4A3530", acc: "#B9856F", btn: "#fff", card: "#EFDCD3", h: "'Cormorant Garamond', serif", art: "radial-gradient(circle at 50% 45%, #F6E3D8 0 26%, transparent 27%), radial-gradient(circle at 50% 45%, #D9AE98 0 40%, transparent 41%), linear-gradient(180deg, #EBD2C6, #D7B3A2)", rad: "99px", rad2: "999px" },
      name: "Lume Studio",
      type: { pt: "Salão de beleza", en: "Beauty salon", es: "Salón de belleza" },
      kick: { pt: "Beleza & bem-estar", en: "Beauty & wellbeing", es: "Belleza y bienestar" },
      h: { pt: "Cuidar de ti, com calma.", en: "Caring for you, calmly.", es: "Cuidarte, con calma." },
      p: { pt: "Cabelo, unhas e estética num espaço pensado para relaxar.", en: "Hair, nails and skincare in a space designed to relax.", es: "Pelo, uñas y estética en un espacio pensado para relajarse." },
      btn: { pt: "Marcar online", en: "Book online", es: "Reservar online" },
      style: { pt: "Suave e sofisticado: tons nude, formas arredondadas.", en: "Soft and refined: nude tones, rounded shapes.", es: "Suave y sofisticado: tonos nude, formas redondeadas." },
      pages: { pt: "Início · Serviços · Preçário · Marcações · Galeria", en: "Home · Services · Price list · Booking · Gallery", es: "Inicio · Servicios · Tarifas · Citas · Galería" },
      feat: { pt: "Marcações 24h, lembretes por email, galeria", en: "24h booking, email reminders, gallery", es: "Citas 24h, recordatorios por email, galería" } },
    { id: "serena", cat: "health", url: "clinicaserena.pt",
      theme: { bg: "#F3F6F3", ink: "#22372E", acc: "#3E7A63", btn: "#fff", card: "#DFE9E3", h: "Inter, sans-serif", art: "linear-gradient(135deg, #CFE0D6 0 50%, transparent 50%), linear-gradient(315deg, #9CC2AE 0 35%, transparent 35%), #E6EFEA", rad: "10px", rad2: "16px" },
      name: "Clínica Serena",
      type: { pt: "Clínica", en: "Clinic", es: "Clínica" },
      kick: { pt: "Medicina dentária & fisioterapia", en: "Dentistry & physiotherapy", es: "Odontología y fisioterapia" },
      h: { pt: "Saúde próxima, com tempo para ouvir.", en: "Care that's close, with time to listen.", es: "Salud cercana, con tiempo para escuchar." },
      p: { pt: "Especialistas, horários alargados e marcação em dois passos.", en: "Specialists, extended hours and two-step booking.", es: "Especialistas, horario ampliado y cita en dos pasos." },
      btn: { pt: "Pedir consulta", en: "Book appointment", es: "Pedir cita" },
      style: { pt: "Limpo e de confiança: verde-sálvia, muito espaço em branco.", en: "Clean and trustworthy: sage green, lots of white space.", es: "Limpio y de confianza: verde salvia, mucho espacio en blanco." },
      pages: { pt: "Início · Especialidades · Equipa · Acordos · Marcações", en: "Home · Specialities · Team · Insurance · Booking", es: "Inicio · Especialidades · Equipo · Seguros · Citas" },
      feat: { pt: "Pedido de consulta, páginas por especialidade, FAQ", en: "Appointment requests, speciality pages, FAQ", es: "Solicitud de cita, páginas por especialidad, FAQ" } },
    { id: "atelier-norte", cat: "shop", url: "ateliernorte.pt",
      theme: { bg: "#EFEAE2", ink: "#1F1E1B", acc: "#1F1E1B", btn: "#EFEAE2", card: "#DCD3C6", h: "Inter, sans-serif", art: "radial-gradient(ellipse at 50% 70%, #8C6E52 0 22%, transparent 23%), radial-gradient(ellipse at 50% 40%, #B89574 0 18%, transparent 19%), linear-gradient(180deg, #D8CCBC, #C3B39F)", rad: "0", rad2: "0" },
      name: "Atelier Norte",
      type: { pt: "Loja online", en: "Online store", es: "Tienda online" },
      kick: { pt: "Cerâmica feita à mão", en: "Handmade ceramics", es: "Cerámica hecha a mano" },
      h: { pt: "Peças únicas, feitas no Norte.", en: "One-of-a-kind pieces, made in the North.", es: "Piezas únicas, hechas en el Norte." },
      p: { pt: "Coleções pequenas, envio para todo o país em 48 horas.", en: "Small collections, nationwide delivery in 48 hours.", es: "Colecciones pequeñas, envío a todo el país en 48 horas." },
      btn: { pt: "Ver coleção", en: "Shop the collection", es: "Ver colección" },
      style: { pt: "Editorial e minimalista: contraste forte, cantos retos.", en: "Editorial and minimal: strong contrast, sharp corners.", es: "Editorial y minimalista: contraste fuerte, esquinas rectas." },
      pages: { pt: "Loja · Coleções · Sobre · Envios · Carrinho", en: "Shop · Collections · About · Shipping · Cart", es: "Tienda · Colecciones · Nosotros · Envíos · Carrito" },
      feat: { pt: "Pagamentos MB WAY e cartão, stock, cupões", en: "MB WAY and card payments, stock, coupons", es: "Pagos MB WAY y tarjeta, stock, cupones" } },
    { id: "traco", cat: "pro", url: "estudiotraco.pt",
      theme: { bg: "#F5F4F0", ink: "#26282B", acc: "#2556E8", btn: "#fff", card: "#E4E3DE", h: "Inter, sans-serif", art: "linear-gradient(90deg, transparent 49.5%, #26282B 49.5% 50.5%, transparent 50.5%), linear-gradient(0deg, transparent 59.5%, #26282B 59.5% 60.5%, transparent 60.5%), linear-gradient(160deg, #DEDCD5, #BDBAB1)", rad: "6px", rad2: "4px" },
      name: "Estúdio Traço",
      type: { pt: "Arquitetura", en: "Architecture", es: "Arquitectura" },
      kick: { pt: "Arquitetura & interiores", en: "Architecture & interiors", es: "Arquitectura e interiores" },
      h: { pt: "Espaços que contam histórias.", en: "Spaces that tell stories.", es: "Espacios que cuentan historias." },
      p: { pt: "Projetos residenciais e comerciais, do esboço à obra.", en: "Residential and commercial projects, from sketch to site.", es: "Proyectos residenciales y comerciales, del boceto a la obra." },
      btn: { pt: "Ver projetos", en: "See projects", es: "Ver proyectos" },
      style: { pt: "Rigoroso e moderno: grelha marcada, um acento azul.", en: "Precise and modern: strong grid, one blue accent.", es: "Riguroso y moderno: retícula marcada, un acento azul." },
      pages: { pt: "Início · Projetos · Serviços · Estúdio · Contacto", en: "Home · Projects · Services · Studio · Contact", es: "Inicio · Proyectos · Servicios · Estudio · Contacto" },
      feat: { pt: "Portefólio filtrável, casos de estudo, formulário", en: "Filterable portfolio, case studies, form", es: "Portafolio filtrable, casos de estudio, formulario" } },
    { id: "fermento", cat: "food", url: "fermento.pt",
      theme: { bg: "#FBF3E4", ink: "#4B2E1A", acc: "#C0662B", btn: "#fff", card: "#F1E0C4", h: "'Cormorant Garamond', serif", art: "radial-gradient(ellipse at 50% 55%, #C88A4E 0 30%, transparent 31%), radial-gradient(ellipse at 50% 50%, #E8C08A 0 40%, transparent 41%), #F1DFC2", rad: "12px", rad2: "40% 40% 12px 12px" },
      name: "Fermento",
      type: { pt: "Padaria artesanal", en: "Artisan bakery", es: "Panadería artesanal" },
      kick: { pt: "Padaria de bairro", en: "Neighbourhood bakery", es: "Panadería de barrio" },
      h: { pt: "Pão de fermentação lenta.", en: "Slow-fermented bread.", es: "Pan de fermentación lenta." },
      p: { pt: "Encomenda até às 18h e levanta fresco na manhã seguinte.", en: "Order by 6 pm and pick it up fresh next morning.", es: "Encarga antes de las 18 h y recógelo recién hecho al día siguiente." },
      btn: { pt: "Encomendar", en: "Order now", es: "Encargar" },
      style: { pt: "Quente e artesanal: tons de côdea, laranja tostado.", en: "Warm and artisanal: crust tones, toasted orange.", es: "Cálido y artesanal: tonos de corteza, naranja tostado." },
      pages: { pt: "Início · Pão & Pastelaria · Encomendas · Horário", en: "Home · Bread & Pastry · Orders · Opening hours", es: "Inicio · Pan y Bollería · Encargos · Horario" },
      feat: { pt: "Encomendas online, levantamento em loja, avisos", en: "Online orders, in-store pickup, notifications", es: "Encargos online, recogida en tienda, avisos" } }
  ];

  /* ---------------- Paleta (brand kit) ---------------- */
  var palette = [
    { hex: "#2E3224", name: { pt: "Azeitona", en: "Olive", es: "Oliva" }, use: { pt: "Logótipo e títulos", en: "Logo and headlines", es: "Logotipo y titulares" } },
    { hex: "#565C45", name: { pt: "Folha", en: "Leaf", es: "Hoja" }, use: { pt: "Detalhes e ícones", en: "Details and icons", es: "Detalles e iconos" } },
    { hex: "#F3EDE4", name: { pt: "Creme", en: "Cream", es: "Crema" }, use: { pt: "Fundo principal", en: "Main background", es: "Fondo principal" } },
    { hex: "#E8DED1", name: { pt: "Areia", en: "Sand", es: "Arena" }, use: { pt: "Secções e cartões", en: "Sections and cards", es: "Secciones y tarjetas" } },
    { hex: "#FBF8F3", name: { pt: "Porcelana", en: "Porcelain", es: "Porcelana" }, use: { pt: "Superfícies", en: "Surfaces", es: "Superficies" } },
    { hex: "#1E1D1A", name: { pt: "Ecrã", en: "Screen", es: "Pantalla" }, use: { pt: "Rosto do VTX", en: "VTX's face", es: "Cara de VTX" } },
    { hex: "#2556E8", name: { pt: "Azul Ação", en: "Action Blue", es: "Azul Acción" }, use: { pt: "Botões e links", en: "Buttons and links", es: "Botones y enlaces" } }
  ];

  window.VERTICE_DATA = { services: services, pricing: pricing, examples: examples, palette: palette };
})();
