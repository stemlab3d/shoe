export const locales = ['en', 'es', 'pt', 'fr', 'ar', 'de', 'ru', 'it'] as const;
export type Locale = (typeof locales)[number];

export const languages: Record<Locale, { name: string; dir: 'ltr' | 'rtl' }> = {
  en: { name: 'English', dir: 'ltr' },
  es: { name: 'Español', dir: 'ltr' },
  pt: { name: 'Português', dir: 'ltr' },
  fr: { name: 'Français', dir: 'ltr' },
  ar: { name: 'العربية', dir: 'rtl' },
  de: { name: 'Deutsch', dir: 'ltr' },
  ru: { name: 'Русский', dir: 'ltr' },
  it: { name: 'Italiano', dir: 'ltr' },
};

const sourcingCopy = {
  en: {
    catalogueStatus:
      'Supplier catalogue in preparation · Demonstration records are clearly labelled.',
    demoCatalogue: 'View the demonstration catalogue',
    procurementGuide: 'Footwear sourcing guides',
    editorialImageNote:
      'Illustrative footwear photography; not a supplier offer or manufacturing evidence.',
    sourcingHeading: 'Women’s footwear sourcing in Huidong.',
    sourcingIntro:
      'Prepare your next footwear project with practical guidance on suppliers, OEM and ODM development, sampling and procurement. Approved supplier records will be added as their information is confirmed.',
    sourcingChecklistTitle: 'Start with a clear sourcing brief.',
    sourcingChecklistIntro:
      'Define your market, product requirements and quantities before comparing suppliers. These steps help structure a procurement conversation; capabilities and terms vary by business.',
    guidesIntro:
      'Practical editorial guides to footwear sourcing, supplier assessment and sample development. They provide general preparation advice, not individual supplier verification.',
  },
  es: {
    catalogueStatus:
      'Catálogo de proveedores en preparación · Los registros de demostración están identificados.',
    demoCatalogue: 'Ver el catálogo de demostración',
    procurementGuide: 'Guías de abastecimiento de calzado',
    editorialImageNote:
      'Fotografía ilustrativa de calzado; no es una oferta ni una prueba de capacidad de fabricación.',
    sourcingHeading: 'Abastecimiento de calzado femenino en Huidong.',
    sourcingIntro:
      'Prepara tu próximo proyecto con orientación práctica sobre proveedores, desarrollo OEM y ODM, muestras y compras. Añadiremos proveedores aprobados cuando se confirme su información.',
    sourcingChecklistTitle: 'Empieza con un brief de compra claro.',
    sourcingChecklistIntro:
      'Define el mercado, los requisitos del producto y las cantidades antes de comparar proveedores. Estos pasos ayudan a organizar la consulta; las capacidades y condiciones varían según la empresa.',
    guidesIntro:
      'Guías editoriales sobre abastecimiento de calzado, evaluación de proveedores y desarrollo de muestras. Ofrecen orientación general, no verificación de proveedores individuales.',
  },
  pt: {
    catalogueStatus:
      'Catálogo de fornecedores em preparação · Registros de demonstração estão identificados.',
    demoCatalogue: 'Ver o catálogo de demonstração',
    procurementGuide: 'Guias de fornecimento de calçados',
    editorialImageNote:
      'Fotografia ilustrativa de calçados; não é uma oferta nem comprovação de capacidade produtiva.',
    sourcingHeading: 'Fornecimento de calçados femininos em Huidong.',
    sourcingIntro:
      'Prepare seu próximo projeto com orientações sobre fornecedores, desenvolvimento OEM e ODM, amostras e compras. Fornecedores aprovados serão incluídos após a confirmação das informações.',
    sourcingChecklistTitle: 'Comece com um briefing de compra claro.',
    sourcingChecklistIntro:
      'Defina o mercado, os requisitos do produto e as quantidades antes de comparar fornecedores. Estas etapas organizam a conversa; capacidades e condições variam por empresa.',
    guidesIntro:
      'Guias editoriais sobre fornecimento de calçados, avaliação de fornecedores e desenvolvimento de amostras. São orientações gerais, não verificação individual de fornecedores.',
  },
  fr: {
    catalogueStatus:
      'Catalogue fournisseurs en préparation · Les exemples de démonstration sont identifiés.',
    demoCatalogue: 'Voir le catalogue de démonstration',
    procurementGuide: 'Guides d’approvisionnement en chaussures',
    editorialImageNote:
      'Photographie illustrative de chaussures ; ni offre fournisseur ni preuve de capacité de fabrication.',
    sourcingHeading: 'S’approvisionner en chaussures pour femmes à Huidong.',
    sourcingIntro:
      'Préparez votre projet avec des conseils sur les fournisseurs, le développement OEM et ODM, les échantillons et les achats. Les fournisseurs approuvés seront ajoutés après confirmation de leurs informations.',
    sourcingChecklistTitle: 'Commencez par un cahier des charges clair.',
    sourcingChecklistIntro:
      'Définissez le marché, les exigences produit et les quantités avant de comparer les fournisseurs. Ces étapes structurent les échanges ; capacités et conditions varient selon l’entreprise.',
    guidesIntro:
      'Guides éditoriaux sur l’approvisionnement, l’évaluation des fournisseurs et les échantillons. Ils fournissent des conseils généraux, sans vérifier un fournisseur particulier.',
  },
  de: {
    catalogueStatus:
      'Lieferantenkatalog in Vorbereitung · Demonstrationsdatensätze sind gekennzeichnet.',
    demoCatalogue: 'Demonstrationskatalog ansehen',
    procurementGuide: 'Leitfäden zur Schuhbeschaffung',
    editorialImageNote:
      'Illustrative Schuhfotografie; kein Lieferangebot und kein Nachweis einer Fertigungskapazität.',
    sourcingHeading: 'Damenschuhe aus Huidong beschaffen.',
    sourcingIntro:
      'Bereiten Sie Ihr Projekt mit Hinweisen zu Lieferanten, OEM- und ODM-Entwicklung, Mustern und Beschaffung vor. Freigegebene Lieferanten werden nach Bestätigung ihrer Angaben ergänzt.',
    sourcingChecklistTitle: 'Mit einem klaren Beschaffungsbriefing beginnen.',
    sourcingChecklistIntro:
      'Definieren Sie Zielmarkt, Produktanforderungen und Mengen, bevor Sie Lieferanten vergleichen. Diese Schritte strukturieren das Gespräch; Leistungen und Bedingungen sind unternehmensabhängig.',
    guidesIntro:
      'Redaktionelle Leitfäden zu Schuhbeschaffung, Lieferantenprüfung und Musterentwicklung. Sie bieten allgemeine Hinweise, keine Verifizierung einzelner Lieferanten.',
  },
  ar: {
    catalogueStatus: 'كتالوج الموردين قيد الإعداد · سجلات العرض التوضيحي مميزة بوضوح.',
    demoCatalogue: 'عرض الكتالوج التوضيحي',
    procurementGuide: 'أدلة توريد الأحذية',
    editorialImageNote: 'صور أحذية توضيحية؛ ليست عرض توريد أو دليلاً على القدرة التصنيعية.',
    sourcingHeading: 'توريد الأحذية النسائية من هويدونغ.',
    sourcingIntro:
      'حضّر مشروعك بإرشادات عملية حول الموردين وتطوير OEM وODM والعينات والمشتريات. ستُضاف سجلات الموردين المعتمد نشرها بعد تأكيد معلوماتهم.',
    sourcingChecklistTitle: 'ابدأ بموجز شراء واضح.',
    sourcingChecklistIntro:
      'حدّد السوق ومتطلبات المنتج والكميات قبل مقارنة الموردين. تساعد هذه الخطوات في تنظيم النقاش؛ وتختلف القدرات والشروط بين الشركات.',
    guidesIntro:
      'أدلة تحريرية حول توريد الأحذية وتقييم الموردين وتطوير العينات. تقدم إرشادات عامة وليست تحققاً من مورد بعينه.',
  },
  ru: {
    catalogueStatus: 'Каталог поставщиков готовится · Демонстрационные записи отмечены.',
    demoCatalogue: 'Посмотреть демонстрационный каталог',
    procurementGuide: 'Руководства по закупке обуви',
    editorialImageNote:
      'Иллюстративные фотографии обуви; не предложение поставщика и не подтверждение производственных возможностей.',
    sourcingHeading: 'Закупка женской обуви в Хуэйдуне.',
    sourcingIntro:
      'Подготовьте проект с помощью рекомендаций по поставщикам, OEM и ODM, образцам и закупкам. Одобренные записи поставщиков будут добавлены после подтверждения сведений.',
    sourcingChecklistTitle: 'Начните с чёткого закупочного задания.',
    sourcingChecklistIntro:
      'Определите рынок, требования к товару и объём до сравнения поставщиков. Эти шаги помогут организовать обсуждение; возможности и условия зависят от компании.',
    guidesIntro:
      'Редакционные руководства по закупке обуви, оценке поставщиков и разработке образцов. Это общие рекомендации, а не проверка конкретного поставщика.',
  },
  it: {
    catalogueStatus: 'Catalogo fornitori in preparazione · I dati dimostrativi sono identificati.',
    demoCatalogue: 'Visualizza il catalogo dimostrativo',
    procurementGuide: 'Guide all’approvvigionamento di calzature',
    editorialImageNote:
      'Fotografie illustrative di calzature; non costituiscono un’offerta né una prova di capacità produttiva.',
    sourcingHeading: 'Approvvigionamento di calzature da donna a Huidong.',
    sourcingIntro:
      'Prepara il tuo progetto con indicazioni su fornitori, sviluppo OEM e ODM, campioni e acquisti. I fornitori approvati saranno aggiunti dopo la conferma delle informazioni.',
    sourcingChecklistTitle: 'Inizia con un brief di acquisto chiaro.',
    sourcingChecklistIntro:
      'Definisci mercato, requisiti del prodotto e quantità prima di confrontare i fornitori. Questi passaggi strutturano il dialogo; capacità e condizioni variano per azienda.',
    guidesIntro:
      'Guide editoriali su approvvigionamento, valutazione dei fornitori e sviluppo dei campioni. Offrono indicazioni generali, non verifiche di singoli fornitori.',
  },
};

const en = {
  ...sourcingCopy.en,
  home: 'Home',
  about: 'About Huidong',
  manufacturers: 'Manufacturers',
  products: 'Products',
  brands: 'Brands',
  oem: 'OEM / ODM',
  news: 'Journal',
  contact: 'Contact',
  exploreProducts: 'Explore the collection',
  findManufacturers: 'Find a manufacturer',
  sendInquiry: 'Send an inquiry',
  viewAll: 'View all',
  viewDetails: 'View details',
  viewCompany: 'Meet the manufacturer',
  search: 'Search',
  searchPlaceholder: 'Search styles, models or manufacturers',
  allCategories: 'All categories',
  allManufacturers: 'All manufacturers',
  allBrands: 'All brands',
  allServices: 'All services',
  clearFilters: 'Clear filters',
  noResults: 'No matches yet',
  noResultsHelp: 'Try another search or clear a filter to explore more styles.',
  loadMore: 'Show more',
  results: 'results',
  featured: 'Featured',
  newArrival: 'New arrival',
  seasonal: 'Seasonal edit',
  previewNotice: 'Preview catalogue · Products and manufacturers are illustrative examples.',
  eyebrow: 'HUIDONG, CHINA · WOMEN’S FOOTWEAR',
  heroTitle: 'Thoughtfully made. Globally connected.',
  heroDescription:
    'Discover women’s footwear, explore manufacturing partners and start your next collection in Huidong.',
  heroCaption: 'A fresh perspective on footwear sourcing',
  collectionTitle: 'A collection of possibilities.',
  collectionDescription:
    'From everyday essentials to distinctive silhouettes. Find a starting point for your next collection.',
  manufacturersTitle: 'Meet the makers.',
  manufacturersDescription:
    'Explore the businesses behind the footwear, with clear links between each product and its supplier.',
  craftTitle: 'From first sketch to the finishing touch.',
  craftDescription:
    'Connect with footwear businesses to discuss design, sampling and production. Capabilities and terms are confirmed with each supplier.',
  craftLink: 'Discover Huidong',
  serviceDesign: 'Design & development',
  serviceSampling: 'Sample development',
  serviceProduction: 'OEM & ODM production',
  serviceQuality: 'Quality requirements',
  oemTitle: 'Your idea. The next step.',
  oemDescription:
    'Share your design direction, quantities and market needs. Start a conversation about the right manufacturing partnership.',
  newsTitle: 'Stories & perspectives.',
  footerDescription:
    'A shared window into Huidong women’s footwear. Discover products, explore makers and connect through procurement inquiries.',
  footerNote: 'A sourcing catalogue. No online checkout or automatic quotation.',
  privacy: 'Privacy policy',
  cookies: 'Cookie information',
  copyright: 'Huidong Shoes Global. All rights reserved.',
  back: 'Back',
  category: 'Category',
  model: 'Model',
  manufacturer: 'Manufacturer',
  brand: 'Brand',
  colors: 'Colours',
  sizes: 'Sizes',
  material: 'Material',
  cooperation: 'Cooperation',
  relatedProducts: 'More to explore',
  productInquiry: 'Inquire about this style',
  manufacturerInquiry: 'Contact this manufacturer',
  illustrativeNotice:
    'Illustrative sample. Images and specifications demonstrate the catalogue; they are not a supplier offer or evidence of manufacturing capability.',
  aboutTitle: 'A place for footwear. A connection to the world.',
  aboutIntro:
    'Discover Huidong through its women’s footwear businesses, product ideas and manufacturing connections.',
  aboutBody:
    'This industry portal brings products, brands and manufacturers into one searchable catalogue. Buyers can explore styles and discuss development, sampling or supply directly through an inquiry. Each business must confirm its own capabilities, product details and commercial terms before publication or quotation.',
  manufacturersIntro:
    'Explore manufacturing partners by product category and cooperation type. Confirm project requirements with the individual supplier.',
  productsIntro:
    'Explore silhouettes, materials and ideas for your next collection. Filter by category, manufacturer or brand.',
  brandsIntro:
    'Explore brand identities and their associated manufacturers. Brand ownership and display rights must be confirmed before public launch.',
  oemIntro:
    'A practical starting point for private-label, custom-design and wholesale conversations. Requirements and availability vary by manufacturer.',
  oemStep1: 'Share your direction',
  oemStep1Body: 'Tell us about your market, inspiration, product type and estimated quantities.',
  oemStep2: 'Discuss the details',
  oemStep2Body: 'Confirm materials, sizing, packaging and project requirements with the supplier.',
  oemStep3: 'Review a sample',
  oemStep3Body:
    'Agree on sample costs and timing, then review the sample before any production commitment.',
  oemStep4: 'Confirm your next step',
  oemStep4Body:
    'The manufacturer confirms its quotation, lead time and commercial terms directly with you.',
  newsIntro:
    'Footwear perspectives, sourcing guides and ideas from the catalogue. Demonstration articles are labelled as editorial examples.',
  englishFallback:
    'This article is currently available in English. Navigation remains in your selected language.',
  contactTitle: 'Let’s start a conversation.',
  contactIntro:
    'Tell us what you are looking for. Include a style, supplier or project requirement to help route your inquiry.',
  fullName: 'Full name',
  company: 'Company name',
  email: 'Business email',
  country: 'Country / region',
  whatsapp: 'WhatsApp (with country code)',
  inquiryType: 'Inquiry type',
  quantity: 'Estimated quantity',
  message: 'Your message',
  consent:
    'I agree to the processing of my information for this inquiry as described in the privacy policy.',
  submit: 'Send inquiry',
  sending: 'Sending…',
  successTitle: 'Your inquiry has been received.',
  successMessage:
    'Keep your reference number for follow-up. This confirms receipt, not a quotation or order.',
  errorMessage:
    'We could not confirm whether your inquiry was delivered. Your entries are preserved. Please check later before trying again.',
  unconfiguredMessage: 'The inquiry service is temporarily unavailable. Please try again later.',
  requiredError: 'Please complete the required fields.',
  emailError: 'Please enter a valid email address.',
  consentError: 'Please confirm the privacy consent before submitting.',
  general: 'General inquiry',
  productType: 'Product inquiry',
  wholesale: 'Wholesale',
  other: 'Other',
  selectedProduct: 'Selected product',
  selectedManufacturer: 'Selected manufacturer',
  remove: 'Remove',
  privacyTitle: 'Privacy policy',
  privacyIntro:
    'This preview describes the intended inquiry service. The operating entity, privacy contact and retention period must be configured before public launch.',
  privacyData:
    'When you submit an inquiry, the service processes the contact details, company, country, requirements and product or manufacturer references you provide. Do not submit sensitive personal information.',
  privacyUse:
    'Information is used to receive, route and respond to your inquiry and to protect the service from abuse. An inquiry does not subscribe you to marketing.',
  privacySharing:
    'Inquiry notifications are delivered through the configured email provider to the operating team. Sharing with a relevant manufacturer requires an appropriate basis and your permission where required. Information is not broadcast to unrelated suppliers.',
  privacyRetention:
    'Inquiries may remain in the operational email system for the retention period set by the operator. That period and the deletion process must be published before the service launches.',
  privacyRights:
    'You may request access, correction or deletion, and withdraw consent where consent is the processing basis. Applicable rights depend on the relevant law.',
  privacyContact:
    'Use the published operator privacy contact when the service launches. This preview does not provide a live privacy contact or a completed legal notice.',
  cookiesTitle: 'Cookies & local preferences',
  cookiesBody:
    'This site does not enable optional analytics or advertising tracking. The page URL determines the language. When inquiry security verification is configured, Cloudflare Turnstile is loaded and processes necessary device and network signals according to its rules.',
  menu: 'Menu',
  close: 'Close',
  language: 'Language',
  skipContent: 'Skip to content',
  share: 'Share',
  copyLink: 'Copy link',
  copied: 'Link copied',
  readArticle: 'Read story',
  source: 'Source',
  updateInfo: 'Submit a content update',
  contactAvailability:
    'Official operator contact details will be published when the service is configured.',
  sandals: 'Sandals',
  highHeels: 'High heels',
  pumps: 'Pumps',
  flats: 'Flats',
  boots: 'Boots',
  wedges: 'Wedges',
  slippers: 'Slippers',
  others: 'Other footwear',
  productStory: 'The details make the difference.',
  productStoryBody:
    'Explore this illustrative design, then discuss materials, sizing and customisation with your selected supplier. Final specifications require supplier confirmation.',
  supplierStory: 'A closer look at the maker.',
  supplierStoryBody:
    'This demonstration profile shows how a manufacturer can present its product focus and cooperation options. It is not a verified business listing.',
  brandStory: 'A distinct point of view.',
  brandStoryBody:
    'This illustrative brand profile demonstrates collection storytelling and links to the associated supplier. It does not claim trademark ownership or authorisation.',
  notFound: 'This page has stepped away.',
  notFoundBody: 'The page could not be found. Explore the collection or return to the homepage.',
  backHome: 'Back to home',
  formHint:
    'Fields marked with an asterisk are required. This form requests contact; it does not place an order.',
  consentSharing:
    'I permit the operating team to share this inquiry with the selected relevant manufacturer.',
  securityCheck: 'Please complete the security check.',
} as const;

export type TranslationKey = keyof typeof en;
type Dictionary = Record<TranslationKey, string>;

const es: Dictionary = {
  ...sourcingCopy.es,
  home: 'Inicio',
  about: 'Sobre Huidong',
  manufacturers: 'Fabricantes',
  products: 'Productos',
  brands: 'Marcas',
  oem: 'OEM / ODM',
  news: 'Revista',
  contact: 'Contacto',
  exploreProducts: 'Explorar la colección',
  findManufacturers: 'Encontrar un fabricante',
  sendInquiry: 'Enviar una consulta',
  viewAll: 'Ver todo',
  viewDetails: 'Ver detalles',
  viewCompany: 'Conocer al fabricante',
  search: 'Buscar',
  searchPlaceholder: 'Buscar estilos, modelos o fabricantes',
  allCategories: 'Todas las categorías',
  allManufacturers: 'Todos los fabricantes',
  allBrands: 'Todas las marcas',
  allServices: 'Todos los servicios',
  clearFilters: 'Borrar filtros',
  noResults: 'Sin coincidencias',
  noResultsHelp: 'Prueba otra búsqueda o elimina un filtro para descubrir más estilos.',
  loadMore: 'Mostrar más',
  results: 'resultados',
  featured: 'Destacado',
  newArrival: 'Novedad',
  seasonal: 'Selección de temporada',
  previewNotice:
    'Catálogo de demostración · Los productos y fabricantes son ejemplos ilustrativos.',
  eyebrow: 'HUIDONG, CHINA · CALZADO FEMENINO',
  heroTitle: 'Diseño cuidado. Conexiones globales.',
  heroDescription:
    'Descubre calzado femenino, explora socios de fabricación y comienza tu próxima colección en Huidong.',
  heroCaption: 'Una nueva perspectiva para encontrar calzado',
  collectionTitle: 'Una colección de posibilidades.',
  collectionDescription:
    'Desde básicos cotidianos hasta siluetas singulares. Encuentra el punto de partida de tu próxima colección.',
  manufacturersTitle: 'Conoce a quienes lo crean.',
  manufacturersDescription:
    'Explora las empresas detrás del calzado y la relación clara entre cada producto y su proveedor.',
  craftTitle: 'Del primer boceto al último detalle.',
  craftDescription:
    'Contacta con empresas de calzado para hablar de diseño, muestras y producción. Cada proveedor confirma sus capacidades y condiciones.',
  craftLink: 'Descubrir Huidong',
  serviceDesign: 'Diseño y desarrollo',
  serviceSampling: 'Desarrollo de muestras',
  serviceProduction: 'Producción OEM y ODM',
  serviceQuality: 'Requisitos de calidad',
  oemTitle: 'Tu idea. El siguiente paso.',
  oemDescription:
    'Comparte tu propuesta de diseño, cantidades y mercado. Inicia una conversación sobre la colaboración adecuada.',
  newsTitle: 'Historias y perspectivas.',
  footerDescription:
    'Una ventana al calzado femenino de Huidong. Descubre productos, conoce fabricantes y establece contacto mediante consultas de compra.',
  footerNote: 'Un catálogo de abastecimiento. Sin pagos en línea ni presupuestos automáticos.',
  privacy: 'Política de privacidad',
  cookies: 'Información sobre cookies',
  copyright: 'Huidong Shoes Global. Todos los derechos reservados.',
  back: 'Volver',
  category: 'Categoría',
  model: 'Modelo',
  manufacturer: 'Fabricante',
  brand: 'Marca',
  colors: 'Colores',
  sizes: 'Tallas',
  material: 'Material',
  cooperation: 'Colaboración',
  relatedProducts: 'Más por descubrir',
  productInquiry: 'Consultar sobre este modelo',
  manufacturerInquiry: 'Contactar con este fabricante',
  illustrativeNotice:
    'Ejemplo ilustrativo. Las imágenes y especificaciones muestran el catálogo; no constituyen una oferta ni una prueba de capacidad de fabricación.',
  aboutTitle: 'Un lugar para el calzado. Una conexión con el mundo.',
  aboutIntro:
    'Descubre Huidong a través de sus empresas de calzado femenino, ideas de producto y conexiones industriales.',
  aboutBody:
    'Este portal reúne productos, marcas y fabricantes en un catálogo consultable. Los compradores pueden explorar estilos y consultar sobre desarrollo, muestras o suministro. Cada empresa debe confirmar sus capacidades, información de producto y condiciones comerciales antes de publicarlas o cotizar.',
  manufacturersIntro:
    'Explora socios de fabricación por categoría y tipo de colaboración. Confirma los requisitos del proyecto con cada proveedor.',
  productsIntro:
    'Explora siluetas, materiales e ideas para tu próxima colección. Filtra por categoría, fabricante o marca.',
  brandsIntro:
    'Descubre identidades de marca y sus fabricantes asociados. La titularidad y los derechos de publicación deben confirmarse antes del lanzamiento.',
  oemIntro:
    'Un punto de partida para hablar de marca privada, diseño a medida y venta al por mayor. Los requisitos y la disponibilidad varían según el fabricante.',
  oemStep1: 'Comparte tu idea',
  oemStep1Body: 'Cuéntanos tu mercado, inspiración, tipo de producto y cantidades estimadas.',
  oemStep2: 'Define los detalles',
  oemStep2Body: 'Confirma materiales, tallas, embalaje y requisitos con el proveedor.',
  oemStep3: 'Revisa una muestra',
  oemStep3Body:
    'Acuerda el coste y los plazos de la muestra y revísala antes de comprometer la producción.',
  oemStep4: 'Confirma el siguiente paso',
  oemStep4Body:
    'El fabricante confirma contigo el presupuesto, los plazos y las condiciones comerciales.',
  newsIntro:
    'Perspectivas sobre calzado, guías de compra e ideas del catálogo. Los artículos de demostración se identifican como ejemplos editoriales.',
  englishFallback:
    'Este artículo está disponible por ahora en inglés. La navegación mantiene el idioma seleccionado.',
  contactTitle: 'Iniciemos una conversación.',
  contactIntro:
    'Cuéntanos qué buscas. Incluye un modelo, proveedor o requisito para orientar tu consulta.',
  fullName: 'Nombre completo',
  company: 'Nombre de la empresa',
  email: 'Correo profesional',
  country: 'País / región',
  whatsapp: 'WhatsApp (con prefijo internacional)',
  inquiryType: 'Tipo de consulta',
  quantity: 'Cantidad estimada',
  message: 'Tu mensaje',
  consent: 'Acepto el tratamiento de mis datos para esta consulta según la política de privacidad.',
  submit: 'Enviar consulta',
  sending: 'Enviando…',
  successTitle: 'Hemos recibido tu consulta.',
  successMessage:
    'Conserva el número de referencia. Este mensaje confirma la recepción, no un presupuesto ni un pedido.',
  errorMessage:
    'No podemos confirmar si tu consulta se ha entregado. Tus datos siguen en el formulario. Comprueba su estado más tarde antes de volver a intentarlo.',
  unconfiguredMessage:
    'El servicio de consultas no está disponible temporalmente. Inténtalo de nuevo más tarde.',
  requiredError: 'Completa los campos obligatorios.',
  emailError: 'Introduce un correo electrónico válido.',
  consentError: 'Confirma el consentimiento de privacidad antes de enviar.',
  general: 'Consulta general',
  productType: 'Consulta de producto',
  wholesale: 'Venta al por mayor',
  other: 'Otro',
  selectedProduct: 'Producto seleccionado',
  selectedManufacturer: 'Fabricante seleccionado',
  remove: 'Eliminar',
  privacyTitle: 'Política de privacidad',
  privacyIntro:
    'Esta demostración describe el servicio de consultas previsto. Antes del lanzamiento deben configurarse la entidad operadora, el contacto de privacidad y el plazo de conservación.',
  privacyData:
    'Al enviar una consulta se tratan los datos de contacto, empresa, país, requisitos y referencias de producto o fabricante que proporcionas. No incluyas datos personales sensibles.',
  privacyUse:
    'Los datos se utilizan para recibir, dirigir y responder a tu consulta y proteger el servicio frente a abusos. Enviar una consulta no te suscribe a publicidad.',
  privacySharing:
    'El proveedor de correo configurado entrega las consultas al equipo operador. Compartirlas con un fabricante pertinente requiere una base adecuada y tu permiso cuando corresponda. No se distribuyen a proveedores ajenos.',
  privacyRetention:
    'Las consultas pueden permanecer en el sistema de correo durante el plazo establecido por el operador. Dicho plazo y el procedimiento de eliminación deben publicarse antes del lanzamiento.',
  privacyRights:
    'Puedes solicitar acceso, rectificación o eliminación, y retirar el consentimiento cuando sea la base del tratamiento. Los derechos aplicables dependen de la legislación pertinente.',
  privacyContact:
    'Utiliza el contacto de privacidad del operador cuando se publique. Esta demostración no ofrece un contacto operativo ni un aviso legal definitivo.',
  cookiesTitle: 'Cookies y preferencias locales',
  cookiesBody:
    'Este sitio no activa analítica opcional ni seguimiento publicitario. La URL de la página determina el idioma. Cuando se configura la verificación de seguridad de las consultas, se carga Cloudflare Turnstile, que trata las señales necesarias del dispositivo y de la red conforme a sus reglas.',
  menu: 'Menú',
  close: 'Cerrar',
  language: 'Idioma',
  skipContent: 'Ir al contenido',
  share: 'Compartir',
  copyLink: 'Copiar enlace',
  copied: 'Enlace copiado',
  readArticle: 'Leer artículo',
  source: 'Fuente',
  updateInfo: 'Proponer una actualización',
  contactAvailability:
    'Los datos oficiales del operador se publicarán cuando el servicio esté configurado.',
  sandals: 'Sandalias',
  highHeels: 'Tacones altos',
  pumps: 'Zapatos de salón',
  flats: 'Zapatos planos',
  boots: 'Botas',
  wedges: 'Cuñas',
  slippers: 'Zapatillas',
  others: 'Otro calzado',
  productStory: 'Los detalles marcan la diferencia.',
  productStoryBody:
    'Explora este diseño ilustrativo y consulta materiales, tallas y personalización con el proveedor elegido. Las especificaciones finales requieren su confirmación.',
  supplierStory: 'Conoce mejor al fabricante.',
  supplierStoryBody:
    'Este perfil de demostración muestra cómo presentar especialidades y opciones de colaboración. No es una empresa verificada.',
  brandStory: 'Un punto de vista propio.',
  brandStoryBody:
    'Este perfil ilustrativo presenta una colección y sus vínculos con un proveedor. No afirma titularidad de marca ni autorización.',
  notFound: 'Esta página no está disponible.',
  notFoundBody: 'No encontramos la página. Explora la colección o vuelve al inicio.',
  backHome: 'Volver al inicio',
  formHint:
    'Los campos con asterisco son obligatorios. Este formulario solicita contacto; no realiza un pedido.',
  consentSharing:
    'Autorizo al equipo operador a compartir esta consulta con el fabricante pertinente seleccionado.',
  securityCheck: 'Completa la comprobación de seguridad.',
};

const pt: Dictionary = {
  ...sourcingCopy.pt,
  home: 'Início',
  about: 'Sobre Huidong',
  manufacturers: 'Fabricantes',
  products: 'Produtos',
  brands: 'Marcas',
  oem: 'OEM / ODM',
  news: 'Revista',
  contact: 'Contato',
  exploreProducts: 'Explorar a coleção',
  findManufacturers: 'Encontrar um fabricante',
  sendInquiry: 'Enviar uma consulta',
  viewAll: 'Ver todos',
  viewDetails: 'Ver detalhes',
  viewCompany: 'Conheça o fabricante',
  search: 'Buscar',
  searchPlaceholder: 'Buscar estilos, modelos ou fabricantes',
  allCategories: 'Todas as categorias',
  allManufacturers: 'Todos os fabricantes',
  allBrands: 'Todas as marcas',
  allServices: 'Todos os serviços',
  clearFilters: 'Limpar filtros',
  noResults: 'Nenhum resultado',
  noResultsHelp: 'Tente outra busca ou remova um filtro para explorar mais estilos.',
  loadMore: 'Mostrar mais',
  results: 'resultados',
  featured: 'Destaque',
  newArrival: 'Novidade',
  seasonal: 'Seleção da temporada',
  previewNotice: 'Catálogo de demonstração · Produtos e fabricantes são exemplos ilustrativos.',
  eyebrow: 'HUIDONG, CHINA · CALÇADOS FEMININOS',
  heroTitle: 'Cuidado em cada detalhe. Conexões globais.',
  heroDescription:
    'Descubra calçados femininos, explore parceiros de fabricação e comece sua próxima coleção em Huidong.',
  heroCaption: 'Um novo olhar sobre a busca por calçados',
  collectionTitle: 'Uma coleção de possibilidades.',
  collectionDescription:
    'Dos essenciais do dia a dia às silhuetas marcantes. Encontre o ponto de partida da sua próxima coleção.',
  manufacturersTitle: 'Conheça quem faz.',
  manufacturersDescription:
    'Explore as empresas por trás dos calçados, com vínculos claros entre cada produto e seu fornecedor.',
  craftTitle: 'Do primeiro esboço ao acabamento.',
  craftDescription:
    'Converse com empresas de calçados sobre design, amostras e produção. Cada fornecedor confirma suas capacidades e condições.',
  craftLink: 'Descobrir Huidong',
  serviceDesign: 'Design e desenvolvimento',
  serviceSampling: 'Desenvolvimento de amostras',
  serviceProduction: 'Produção OEM e ODM',
  serviceQuality: 'Requisitos de qualidade',
  oemTitle: 'Sua ideia. O próximo passo.',
  oemDescription:
    'Compartilhe a proposta de design, quantidades e necessidades do mercado. Inicie uma conversa sobre a parceria ideal.',
  newsTitle: 'Histórias e perspectivas.',
  footerDescription:
    'Uma janela para os calçados femininos de Huidong. Descubra produtos, conheça fabricantes e conecte-se por consultas de compra.',
  footerNote: 'Um catálogo de fornecedores. Sem checkout ou orçamento automático.',
  privacy: 'Política de privacidade',
  cookies: 'Informações sobre cookies',
  copyright: 'Huidong Shoes Global. Todos os direitos reservados.',
  back: 'Voltar',
  category: 'Categoria',
  model: 'Modelo',
  manufacturer: 'Fabricante',
  brand: 'Marca',
  colors: 'Cores',
  sizes: 'Tamanhos',
  material: 'Material',
  cooperation: 'Cooperação',
  relatedProducts: 'Mais para explorar',
  productInquiry: 'Consultar sobre este modelo',
  manufacturerInquiry: 'Contatar este fabricante',
  illustrativeNotice:
    'Exemplo ilustrativo. Imagens e especificações demonstram o catálogo; não são uma oferta nem comprovação de capacidade de fabricação.',
  aboutTitle: 'Um lugar para os calçados. Uma conexão com o mundo.',
  aboutIntro:
    'Conheça Huidong por meio de suas empresas de calçados femininos, ideias de produtos e conexões de fabricação.',
  aboutBody:
    'Este portal reúne produtos, marcas e fabricantes em um catálogo pesquisável. Compradores podem explorar estilos e consultar sobre desenvolvimento, amostras ou fornecimento. Cada empresa deve confirmar suas capacidades, informações de produto e condições comerciais antes de publicá-las ou apresentar uma cotação.',
  manufacturersIntro:
    'Explore parceiros de fabricação por categoria e tipo de cooperação. Confirme os requisitos do projeto com cada fornecedor.',
  productsIntro:
    'Explore silhuetas, materiais e ideias para sua próxima coleção. Filtre por categoria, fabricante ou marca.',
  brandsIntro:
    'Explore identidades de marca e seus fabricantes associados. A titularidade e os direitos de exibição devem ser confirmados antes do lançamento.',
  oemIntro:
    'Um ponto de partida para conversas sobre marca própria, design personalizado e atacado. Requisitos e disponibilidade variam por fabricante.',
  oemStep1: 'Compartilhe sua direção',
  oemStep1Body: 'Conte sobre seu mercado, inspiração, tipo de produto e quantidades estimadas.',
  oemStep2: 'Defina os detalhes',
  oemStep2Body: 'Confirme materiais, tamanhos, embalagem e requisitos com o fornecedor.',
  oemStep3: 'Avalie uma amostra',
  oemStep3Body:
    'Combine custos e prazos da amostra e avalie-a antes de assumir um compromisso de produção.',
  oemStep4: 'Confirme o próximo passo',
  oemStep4Body:
    'O fabricante confirma diretamente com você a cotação, o prazo e as condições comerciais.',
  newsIntro:
    'Perspectivas sobre calçados, guias de compras e ideias do catálogo. Artigos de demonstração são identificados como exemplos editoriais.',
  englishFallback:
    'Este artigo está disponível em inglês no momento. A navegação mantém o idioma selecionado.',
  contactTitle: 'Vamos iniciar uma conversa.',
  contactIntro:
    'Conte o que você procura. Inclua um modelo, fornecedor ou requisito para orientar sua consulta.',
  fullName: 'Nome completo',
  company: 'Nome da empresa',
  email: 'E-mail profissional',
  country: 'País / região',
  whatsapp: 'WhatsApp (com código do país)',
  inquiryType: 'Tipo de consulta',
  quantity: 'Quantidade estimada',
  message: 'Sua mensagem',
  consent:
    'Concordo com o tratamento dos meus dados para esta consulta conforme a política de privacidade.',
  submit: 'Enviar consulta',
  sending: 'Enviando…',
  successTitle: 'Sua consulta foi recebida.',
  successMessage:
    'Guarde o número de referência. Esta mensagem confirma o recebimento, não uma cotação ou pedido.',
  errorMessage:
    'Não foi possível confirmar se sua consulta foi entregue. Os dados permanecem no formulário. Verifique a situação mais tarde antes de tentar novamente.',
  unconfiguredMessage:
    'O serviço de consultas está temporariamente indisponível. Tente novamente mais tarde.',
  requiredError: 'Preencha os campos obrigatórios.',
  emailError: 'Informe um endereço de e-mail válido.',
  consentError: 'Confirme o consentimento de privacidade antes de enviar.',
  general: 'Consulta geral',
  productType: 'Consulta de produto',
  wholesale: 'Atacado',
  other: 'Outro',
  selectedProduct: 'Produto selecionado',
  selectedManufacturer: 'Fabricante selecionado',
  remove: 'Remover',
  privacyTitle: 'Política de privacidade',
  privacyIntro:
    'Esta demonstração descreve o serviço de consultas previsto. A entidade operadora, o contato de privacidade e o prazo de retenção devem ser configurados antes do lançamento.',
  privacyData:
    'Ao enviar uma consulta, o serviço trata os dados de contato, empresa, país, requisitos e referências de produto ou fabricante fornecidos. Não envie dados pessoais sensíveis.',
  privacyUse:
    'As informações são usadas para receber, encaminhar e responder à consulta e proteger o serviço contra abusos. Uma consulta não gera inscrição em marketing.',
  privacySharing:
    'As notificações são entregues pelo provedor de e-mail configurado à equipe operadora. O compartilhamento com um fabricante pertinente exige fundamento adequado e sua permissão quando necessária. Os dados não são distribuídos a fornecedores não relacionados.',
  privacyRetention:
    'As consultas podem permanecer no sistema de e-mail pelo prazo definido pelo operador. Esse prazo e o processo de exclusão devem ser publicados antes do lançamento.',
  privacyRights:
    'Você pode solicitar acesso, correção ou exclusão e retirar o consentimento quando ele for a base do tratamento. Os direitos aplicáveis dependem da legislação pertinente.',
  privacyContact:
    'Utilize o contato de privacidade do operador quando o serviço for lançado. Esta demonstração não oferece contato ativo nem aviso legal definitivo.',
  cookiesTitle: 'Cookies e preferências locais',
  cookiesBody:
    'Este site não ativa análises opcionais nem rastreamento publicitário. O idioma é determinado pela URL da página. Quando a verificação de segurança das consultas é configurada, o Cloudflare Turnstile é carregado e trata os sinais necessários do dispositivo e da rede conforme suas regras.',
  menu: 'Menu',
  close: 'Fechar',
  language: 'Idioma',
  skipContent: 'Ir para o conteúdo',
  share: 'Compartilhar',
  copyLink: 'Copiar link',
  copied: 'Link copiado',
  readArticle: 'Ler artigo',
  source: 'Fonte',
  updateInfo: 'Enviar atualização de conteúdo',
  contactAvailability:
    'Os contatos oficiais do operador serão publicados quando o serviço estiver configurado.',
  sandals: 'Sandálias',
  highHeels: 'Saltos altos',
  pumps: 'Scarpins',
  flats: 'Sapatos baixos',
  boots: 'Botas',
  wedges: 'Anabelas',
  slippers: 'Chinelos',
  others: 'Outros calçados',
  productStory: 'Os detalhes fazem a diferença.',
  productStoryBody:
    'Explore este design ilustrativo e converse sobre materiais, tamanhos e personalização com o fornecedor escolhido. As especificações finais exigem confirmação do fornecedor.',
  supplierStory: 'Um olhar mais próximo de quem faz.',
  supplierStoryBody:
    'Este perfil de demonstração mostra como apresentar especialidades e opções de cooperação. Não é uma empresa verificada.',
  brandStory: 'Um ponto de vista próprio.',
  brandStoryBody:
    'Este perfil ilustrativo apresenta uma coleção e seus vínculos com um fornecedor. Não afirma titularidade de marca ou autorização.',
  notFound: 'Esta página não está disponível.',
  notFoundBody: 'Não encontramos a página. Explore a coleção ou volte ao início.',
  backHome: 'Voltar ao início',
  formHint:
    'Campos com asterisco são obrigatórios. Este formulário solicita contato; não realiza um pedido.',
  consentSharing:
    'Autorizo a equipe operadora a compartilhar esta consulta com o fabricante pertinente selecionado.',
  securityCheck: 'Conclua a verificação de segurança.',
};

const fr: Dictionary = {
  ...sourcingCopy.fr,
  home: 'Accueil',
  about: 'À propos de Huidong',
  manufacturers: 'Fabricants',
  products: 'Produits',
  brands: 'Marques',
  oem: 'OEM / ODM',
  news: 'Journal',
  contact: 'Contact',
  exploreProducts: 'Explorer la collection',
  findManufacturers: 'Trouver un fabricant',
  sendInquiry: 'Envoyer une demande',
  viewAll: 'Tout voir',
  viewDetails: 'Voir les détails',
  viewCompany: 'Découvrir le fabricant',
  search: 'Rechercher',
  searchPlaceholder: 'Rechercher des styles, modèles ou fabricants',
  allCategories: 'Toutes les catégories',
  allManufacturers: 'Tous les fabricants',
  allBrands: 'Toutes les marques',
  allServices: 'Tous les services',
  clearFilters: 'Effacer les filtres',
  noResults: 'Aucun résultat',
  noResultsHelp: 'Essayez une autre recherche ou retirez un filtre pour découvrir plus de modèles.',
  loadMore: 'Afficher plus',
  results: 'résultats',
  featured: 'À découvrir',
  newArrival: 'Nouveauté',
  seasonal: 'Sélection de saison',
  previewNotice:
    'Catalogue de démonstration · Produits et fabricants présentés à titre illustratif.',
  eyebrow: 'HUIDONG, CHINE · CHAUSSURES POUR FEMMES',
  heroTitle: 'Le soin du détail. Des liens sans frontières.',
  heroDescription:
    'Découvrez des chaussures pour femmes, explorez les partenaires de fabrication et imaginez votre prochaine collection à Huidong.',
  heroCaption: 'Un nouveau regard sur votre sourcing chaussure',
  collectionTitle: 'Une collection de possibilités.',
  collectionDescription:
    'Des essentiels du quotidien aux silhouettes singulières. Trouvez le point de départ de votre prochaine collection.',
  manufacturersTitle: 'Rencontrez les fabricants.',
  manufacturersDescription:
    'Découvrez les entreprises derrière les chaussures, avec un lien clair entre chaque produit et son fournisseur.',
  craftTitle: 'De la première esquisse à la finition.',
  craftDescription:
    'Échangez avec des entreprises de la chaussure sur le design, les échantillons et la production. Chaque fournisseur confirme ses capacités et ses conditions.',
  craftLink: 'Découvrir Huidong',
  serviceDesign: 'Design et développement',
  serviceSampling: 'Développement des échantillons',
  serviceProduction: 'Production OEM et ODM',
  serviceQuality: 'Exigences de qualité',
  oemTitle: 'Votre idée. La prochaine étape.',
  oemDescription:
    'Partagez votre direction créative, vos quantités et vos marchés. Engagez la discussion sur le partenariat adapté.',
  newsTitle: 'Histoires et perspectives.',
  footerDescription:
    'Une fenêtre sur la chaussure féminine de Huidong. Découvrez des produits, explorez les fabricants et échangez par demande de renseignements.',
  footerNote: 'Un catalogue de sourcing. Sans paiement en ligne ni devis automatique.',
  privacy: 'Politique de confidentialité',
  cookies: 'Informations sur les cookies',
  copyright: 'Huidong Shoes Global. Tous droits réservés.',
  back: 'Retour',
  category: 'Catégorie',
  model: 'Modèle',
  manufacturer: 'Fabricant',
  brand: 'Marque',
  colors: 'Couleurs',
  sizes: 'Pointures',
  material: 'Matière',
  cooperation: 'Collaboration',
  relatedProducts: 'À découvrir également',
  productInquiry: 'Se renseigner sur ce modèle',
  manufacturerInquiry: 'Contacter ce fabricant',
  illustrativeNotice:
    'Exemple illustratif. Les images et caractéristiques présentent le catalogue ; elles ne constituent ni une offre ni une preuve de capacité de fabrication.',
  aboutTitle: 'Un lieu pour la chaussure. Un lien avec le monde.',
  aboutIntro:
    'Découvrez Huidong à travers ses entreprises de chaussures pour femmes, ses idées de produits et ses relations industrielles.',
  aboutBody:
    'Ce portail réunit produits, marques et fabricants dans un catalogue consultable. Les acheteurs peuvent explorer les modèles et se renseigner sur le développement, les échantillons ou la fourniture. Chaque entreprise doit confirmer ses capacités, les caractéristiques des produits et les conditions commerciales avant toute publication ou offre.',
  manufacturersIntro:
    'Explorez les partenaires par catégorie et mode de collaboration. Confirmez les exigences du projet avec chaque fournisseur.',
  productsIntro:
    'Explorez silhouettes, matières et idées pour votre prochaine collection. Filtrez par catégorie, fabricant ou marque.',
  brandsIntro:
    'Découvrez les univers des marques et leurs fabricants associés. La propriété des marques et les droits de présentation doivent être confirmés avant le lancement.',
  oemIntro:
    'Un point de départ pour discuter marque propre, création sur mesure et vente en gros. Les exigences et disponibilités varient selon le fabricant.',
  oemStep1: 'Partagez votre direction',
  oemStep1Body:
    'Présentez votre marché, vos inspirations, le type de produit et les quantités estimées.',
  oemStep2: 'Précisez les détails',
  oemStep2Body: 'Confirmez matières, pointures, emballage et exigences avec le fournisseur.',
  oemStep3: 'Examinez un échantillon',
  oemStep3Body:
    'Convenez des coûts et délais de l’échantillon, puis examinez-le avant tout engagement de production.',
  oemStep4: 'Confirmez la prochaine étape',
  oemStep4Body:
    'Le fabricant confirme directement avec vous son devis, les délais et les conditions commerciales.',
  newsIntro:
    'Regards sur la chaussure, conseils d’achat et idées du catalogue. Les articles de démonstration sont signalés comme exemples éditoriaux.',
  englishFallback:
    'Cet article est actuellement disponible en anglais. La navigation reste dans la langue choisie.',
  contactTitle: 'Engageons la conversation.',
  contactIntro:
    'Dites-nous ce que vous recherchez. Indiquez un modèle, un fournisseur ou une exigence pour orienter votre demande.',
  fullName: 'Nom complet',
  company: 'Nom de l’entreprise',
  email: 'E-mail professionnel',
  country: 'Pays / région',
  whatsapp: 'WhatsApp (avec indicatif pays)',
  inquiryType: 'Type de demande',
  quantity: 'Quantité estimée',
  message: 'Votre message',
  consent:
    'J’accepte le traitement de mes informations pour cette demande conformément à la politique de confidentialité.',
  submit: 'Envoyer la demande',
  sending: 'Envoi en cours…',
  successTitle: 'Votre demande a été reçue.',
  successMessage:
    'Conservez le numéro de référence. Ce message confirme la réception, pas un devis ni une commande.',
  errorMessage:
    'Nous ne pouvons pas confirmer si votre demande a été transmise. Vos saisies sont conservées. Vérifiez son état ultérieurement avant de réessayer.',
  unconfiguredMessage:
    'Le service de demandes est temporairement indisponible. Veuillez réessayer plus tard.',
  requiredError: 'Veuillez remplir les champs obligatoires.',
  emailError: 'Veuillez saisir une adresse e-mail valide.',
  consentError: 'Veuillez confirmer votre consentement avant l’envoi.',
  general: 'Demande générale',
  productType: 'Demande sur un produit',
  wholesale: 'Vente en gros',
  other: 'Autre',
  selectedProduct: 'Produit sélectionné',
  selectedManufacturer: 'Fabricant sélectionné',
  remove: 'Retirer',
  privacyTitle: 'Politique de confidentialité',
  privacyIntro:
    'Cette démonstration décrit le service prévu. L’identité de l’exploitant, le contact confidentialité et la durée de conservation doivent être définis avant le lancement public.',
  privacyData:
    'Lors d’une demande, le service traite les coordonnées, l’entreprise, le pays, les besoins et les références de produit ou de fabricant fournis. Ne transmettez pas de données personnelles sensibles.',
  privacyUse:
    'Ces informations servent à recevoir, orienter et traiter votre demande et à protéger le service contre les abus. Une demande ne vous inscrit pas à des communications commerciales.',
  privacySharing:
    'Les notifications sont envoyées à l’équipe exploitante par le prestataire de messagerie configuré. Le partage avec un fabricant concerné nécessite une base appropriée et votre accord si requis. Les informations ne sont pas diffusées à des fournisseurs sans rapport.',
  privacyRetention:
    'Les demandes peuvent rester dans la messagerie pendant la durée fixée par l’exploitant. Cette durée et la procédure de suppression doivent être publiées avant le lancement.',
  privacyRights:
    'Vous pouvez demander l’accès, la rectification ou l’effacement et retirer votre consentement lorsque celui-ci fonde le traitement. Les droits applicables dépendent de la législation concernée.',
  privacyContact:
    'Utilisez le contact confidentialité de l’exploitant lorsqu’il sera publié. Cette démonstration ne fournit pas de contact opérationnel ni de mentions légales définitives.',
  cookiesTitle: 'Cookies et préférences locales',
  cookiesBody:
    'Ce site n’active pas d’analyse facultative ni de suivi publicitaire. La langue est déterminée par l’URL de la page. Lorsque la vérification de sécurité des demandes est configurée, Cloudflare Turnstile est chargé et traite les signaux nécessaires de l’appareil et du réseau selon ses règles.',
  menu: 'Menu',
  close: 'Fermer',
  language: 'Langue',
  skipContent: 'Aller au contenu',
  share: 'Partager',
  copyLink: 'Copier le lien',
  copied: 'Lien copié',
  readArticle: 'Lire l’article',
  source: 'Source',
  updateInfo: 'Proposer une mise à jour',
  contactAvailability:
    'Les coordonnées officielles de l’exploitant seront publiées lorsque le service sera configuré.',
  sandals: 'Sandales',
  highHeels: 'Talons hauts',
  pumps: 'Escarpins',
  flats: 'Chaussures plates',
  boots: 'Bottes',
  wedges: 'Compensées',
  slippers: 'Chaussons',
  others: 'Autres chaussures',
  productStory: 'Les détails font la différence.',
  productStoryBody:
    'Explorez ce modèle illustratif, puis discutez matières, pointures et personnalisation avec le fournisseur choisi. Les caractéristiques finales nécessitent sa confirmation.',
  supplierStory: 'Au plus près du fabricant.',
  supplierStoryBody:
    'Ce profil de démonstration illustre la présentation des spécialités et des possibilités de collaboration d’un fabricant. Il ne s’agit pas d’une entreprise vérifiée.',
  brandStory: 'Un point de vue singulier.',
  brandStoryBody:
    'Ce profil illustratif présente une collection et ses liens avec un fournisseur. Il ne revendique ni propriété de marque ni autorisation.',
  notFound: 'Cette page n’est plus ici.',
  notFoundBody: 'La page est introuvable. Explorez la collection ou revenez à l’accueil.',
  backHome: 'Retour à l’accueil',
  formHint:
    'Les champs marqués d’un astérisque sont obligatoires. Ce formulaire demande une prise de contact, pas une commande.',
  consentSharing:
    'J’autorise l’équipe exploitante à partager cette demande avec le fabricant concerné sélectionné.',
  securityCheck: 'Veuillez effectuer la vérification de sécurité.',
};

const de: Dictionary = {
  ...sourcingCopy.de,
  home: 'Startseite',
  about: 'Über Huidong',
  manufacturers: 'Hersteller',
  products: 'Produkte',
  brands: 'Marken',
  oem: 'OEM / ODM',
  news: 'Journal',
  contact: 'Kontakt',
  exploreProducts: 'Kollektion entdecken',
  findManufacturers: 'Hersteller finden',
  sendInquiry: 'Anfrage senden',
  viewAll: 'Alle ansehen',
  viewDetails: 'Details ansehen',
  viewCompany: 'Hersteller kennenlernen',
  search: 'Suchen',
  searchPlaceholder: 'Stile, Modelle oder Hersteller suchen',
  allCategories: 'Alle Kategorien',
  allManufacturers: 'Alle Hersteller',
  allBrands: 'Alle Marken',
  allServices: 'Alle Leistungen',
  clearFilters: 'Filter zurücksetzen',
  noResults: 'Keine Treffer',
  noResultsHelp: 'Versuchen Sie eine andere Suche oder entfernen Sie einen Filter.',
  loadMore: 'Mehr anzeigen',
  results: 'Ergebnisse',
  featured: 'Ausgewählt',
  newArrival: 'Neu eingetroffen',
  seasonal: 'Saisonauswahl',
  previewNotice: 'Demokatalog · Produkte und Hersteller sind illustrative Beispiele.',
  eyebrow: 'HUIDONG, CHINA · DAMENSCHUHE',
  heroTitle: 'Mit Sorgfalt gestaltet. Weltweit verbunden.',
  heroDescription:
    'Entdecken Sie Damenschuhe und Fertigungspartner. Beginnen Sie Ihre nächste Kollektion in Huidong.',
  heroCaption: 'Eine neue Perspektive auf die Schuhbeschaffung',
  collectionTitle: 'Eine Kollektion voller Möglichkeiten.',
  collectionDescription:
    'Von Alltagsbegleitern bis zu markanten Silhouetten. Finden Sie den Ausgangspunkt Ihrer nächsten Kollektion.',
  manufacturersTitle: 'Lernen Sie die Hersteller kennen.',
  manufacturersDescription:
    'Entdecken Sie die Unternehmen hinter den Schuhen, mit klarer Zuordnung jedes Produkts zu seinem Lieferanten.',
  craftTitle: 'Von der ersten Skizze bis zum letzten Detail.',
  craftDescription:
    'Sprechen Sie mit Schuhunternehmen über Design, Muster und Produktion. Fähigkeiten und Konditionen bestätigt jeder Lieferant selbst.',
  craftLink: 'Huidong entdecken',
  serviceDesign: 'Design und Entwicklung',
  serviceSampling: 'Musterentwicklung',
  serviceProduction: 'OEM- und ODM-Produktion',
  serviceQuality: 'Qualitätsanforderungen',
  oemTitle: 'Ihre Idee. Der nächste Schritt.',
  oemDescription:
    'Teilen Sie Designrichtung, Mengen und Marktanforderungen. Beginnen Sie ein Gespräch über die passende Fertigungspartnerschaft.',
  newsTitle: 'Geschichten und Perspektiven.',
  footerDescription:
    'Ein gemeinsames Schaufenster für Damenschuhe aus Huidong. Entdecken Sie Produkte und Hersteller und nehmen Sie über Beschaffungsanfragen Kontakt auf.',
  footerNote: 'Ein Beschaffungskatalog. Kein Onlinekauf und keine automatische Preiszusage.',
  privacy: 'Datenschutzerklärung',
  cookies: 'Cookie-Informationen',
  copyright: 'Huidong Shoes Global. Alle Rechte vorbehalten.',
  back: 'Zurück',
  category: 'Kategorie',
  model: 'Modell',
  manufacturer: 'Hersteller',
  brand: 'Marke',
  colors: 'Farben',
  sizes: 'Größen',
  material: 'Material',
  cooperation: 'Zusammenarbeit',
  relatedProducts: 'Weitere Entdeckungen',
  productInquiry: 'Dieses Modell anfragen',
  manufacturerInquiry: 'Diesen Hersteller kontaktieren',
  illustrativeNotice:
    'Illustratives Beispiel. Bilder und Angaben zeigen die Katalogfunktion; sie sind weder Lieferangebot noch Nachweis von Fertigungskapazitäten.',
  aboutTitle: 'Ein Ort für Schuhe. Eine Verbindung zur Welt.',
  aboutIntro:
    'Entdecken Sie Huidong durch seine Damenschuhunternehmen, Produktideen und Fertigungsbeziehungen.',
  aboutBody:
    'Dieses Branchenportal vereint Produkte, Marken und Hersteller in einem durchsuchbaren Katalog. Einkäufer können Modelle entdecken und Entwicklung, Muster oder Belieferung anfragen. Jedes Unternehmen muss seine Fähigkeiten, Produktangaben und Geschäftsbedingungen vor Veröffentlichung oder Angebot selbst bestätigen.',
  manufacturersIntro:
    'Entdecken Sie Fertigungspartner nach Produktkategorie und Kooperationsart. Klären Sie Projektanforderungen mit dem jeweiligen Lieferanten.',
  productsIntro:
    'Entdecken Sie Silhouetten, Materialien und Ideen für Ihre nächste Kollektion. Filtern Sie nach Kategorie, Hersteller oder Marke.',
  brandsIntro:
    'Entdecken Sie Markenprofile und zugehörige Hersteller. Markeninhaberschaft und Darstellungsrechte müssen vor dem Start bestätigt werden.',
  oemIntro:
    'Ein Ausgangspunkt für Eigenmarken, individuelle Designs und Großhandelsgespräche. Anforderungen und Verfügbarkeit unterscheiden sich je nach Hersteller.',
  oemStep1: 'Teilen Sie Ihre Idee',
  oemStep1Body: 'Beschreiben Sie Markt, Inspiration, Produktart und geschätzte Mengen.',
  oemStep2: 'Besprechen Sie die Details',
  oemStep2Body:
    'Stimmen Sie Materialien, Größen, Verpackung und Anforderungen mit dem Lieferanten ab.',
  oemStep3: 'Prüfen Sie ein Muster',
  oemStep3Body:
    'Vereinbaren Sie Musterkosten und Termine und prüfen Sie das Muster vor einer Produktionszusage.',
  oemStep4: 'Bestätigen Sie den nächsten Schritt',
  oemStep4Body:
    'Der Hersteller bestätigt Angebot, Lieferzeit und Geschäftsbedingungen direkt mit Ihnen.',
  newsIntro:
    'Perspektiven zur Schuhbranche, Beschaffungsleitfäden und Katalogideen. Demoartikel sind als redaktionelle Beispiele gekennzeichnet.',
  englishFallback:
    'Dieser Artikel ist derzeit auf Englisch verfügbar. Die Navigation bleibt in Ihrer gewählten Sprache.',
  contactTitle: 'Lassen Sie uns ins Gespräch kommen.',
  contactIntro:
    'Beschreiben Sie, wonach Sie suchen. Ein Modell, Lieferant oder Projektbedarf hilft bei der Zuordnung Ihrer Anfrage.',
  fullName: 'Vollständiger Name',
  company: 'Unternehmen',
  email: 'Geschäftliche E-Mail',
  country: 'Land / Region',
  whatsapp: 'WhatsApp (mit Ländervorwahl)',
  inquiryType: 'Art der Anfrage',
  quantity: 'Geschätzte Menge',
  message: 'Ihre Nachricht',
  consent:
    'Ich stimme der Verarbeitung meiner Angaben für diese Anfrage gemäß der Datenschutzerklärung zu.',
  submit: 'Anfrage senden',
  sending: 'Wird gesendet…',
  successTitle: 'Ihre Anfrage ist eingegangen.',
  successMessage:
    'Bewahren Sie die Referenznummer auf. Dies bestätigt den Eingang, nicht ein Angebot oder eine Bestellung.',
  errorMessage:
    'Wir können nicht bestätigen, ob Ihre Anfrage zugestellt wurde. Ihre Eingaben bleiben erhalten. Prüfen Sie den Status später, bevor Sie es erneut versuchen.',
  unconfiguredMessage:
    'Der Anfragedienst ist vorübergehend nicht verfügbar. Bitte versuchen Sie es später erneut.',
  requiredError: 'Bitte füllen Sie die Pflichtfelder aus.',
  emailError: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
  consentError: 'Bitte bestätigen Sie vor dem Senden die Datenschutzeinwilligung.',
  general: 'Allgemeine Anfrage',
  productType: 'Produktanfrage',
  wholesale: 'Großhandel',
  other: 'Sonstiges',
  selectedProduct: 'Ausgewähltes Produkt',
  selectedManufacturer: 'Ausgewählter Hersteller',
  remove: 'Entfernen',
  privacyTitle: 'Datenschutzerklärung',
  privacyIntro:
    'Diese Vorschau beschreibt den vorgesehenen Anfragedienst. Betreiber, Datenschutzkontakt und Aufbewahrungsfrist müssen vor dem öffentlichen Start festgelegt werden.',
  privacyData:
    'Bei einer Anfrage verarbeitet der Dienst Ihre Kontaktangaben, Unternehmen, Land, Anforderungen und Produkt- oder Herstellerreferenzen. Bitte senden Sie keine sensiblen personenbezogenen Daten.',
  privacyUse:
    'Die Angaben dienen dem Empfang, der Zuordnung und Beantwortung Ihrer Anfrage sowie dem Schutz vor Missbrauch. Eine Anfrage meldet Sie nicht zu Werbung an.',
  privacySharing:
    'Benachrichtigungen werden über den eingerichteten E-Mail-Anbieter an das Betreiberteam übermittelt. Eine Weitergabe an einen passenden Hersteller erfordert eine geeignete Grundlage und gegebenenfalls Ihre Zustimmung. Daten werden nicht an unbeteiligte Lieferanten verteilt.',
  privacyRetention:
    'Anfragen können für die vom Betreiber festgelegte Frist im E-Mail-System verbleiben. Frist und Löschverfahren müssen vor dem Start veröffentlicht werden.',
  privacyRights:
    'Sie können Auskunft, Berichtigung oder Löschung verlangen und eine Einwilligung widerrufen, sofern die Verarbeitung darauf beruht. Ihre Rechte richten sich nach dem anwendbaren Recht.',
  privacyContact:
    'Nutzen Sie nach dem Start den veröffentlichten Datenschutzkontakt des Betreibers. Diese Vorschau enthält weder einen aktiven Kontakt noch eine abschließende rechtliche Erklärung.',
  cookiesTitle: 'Cookies und lokale Einstellungen',
  cookiesBody:
    'Diese Website aktiviert keine optionale Analyse und kein Werbetracking. Die Sprache wird durch die Seiten-URL bestimmt. Wenn die Sicherheitsprüfung für Anfragen eingerichtet ist, wird Cloudflare Turnstile geladen und verarbeitet notwendige Geräte- und Netzwerksignale gemäß seinen Regeln.',
  menu: 'Menü',
  close: 'Schließen',
  language: 'Sprache',
  skipContent: 'Zum Inhalt springen',
  share: 'Teilen',
  copyLink: 'Link kopieren',
  copied: 'Link kopiert',
  readArticle: 'Beitrag lesen',
  source: 'Quelle',
  updateInfo: 'Inhaltsänderung vorschlagen',
  contactAvailability:
    'Die offiziellen Kontaktdaten des Betreibers werden nach Einrichtung des Dienstes veröffentlicht.',
  sandals: 'Sandalen',
  highHeels: 'High Heels',
  pumps: 'Pumps',
  flats: 'Flache Schuhe',
  boots: 'Stiefel',
  wedges: 'Keilschuhe',
  slippers: 'Hausschuhe',
  others: 'Weitere Schuhe',
  productStory: 'Details machen den Unterschied.',
  productStoryBody:
    'Entdecken Sie dieses illustrative Design und besprechen Sie Materialien, Größen und Anpassungen mit Ihrem Lieferanten. Endgültige Angaben müssen vom Lieferanten bestätigt werden.',
  supplierStory: 'Ein näherer Blick auf den Hersteller.',
  supplierStoryBody:
    'Dieses Demoprofil zeigt, wie ein Hersteller Produktschwerpunkte und Kooperationsmöglichkeiten darstellen kann. Es ist kein verifizierter Unternehmenseintrag.',
  brandStory: 'Eine eigene Perspektive.',
  brandStoryBody:
    'Dieses illustrative Markenprofil zeigt eine Kollektion und ihre Lieferantenbezüge. Es beansprucht weder Markeninhaberschaft noch Genehmigung.',
  notFound: 'Diese Seite ist nicht hier.',
  notFoundBody:
    'Die Seite wurde nicht gefunden. Entdecken Sie die Kollektion oder kehren Sie zur Startseite zurück.',
  backHome: 'Zur Startseite',
  formHint:
    'Mit Stern markierte Felder sind Pflichtfelder. Dieses Formular stellt eine Kontaktanfrage und keine Bestellung dar.',
  consentSharing:
    'Ich gestatte dem Betreiberteam, diese Anfrage an den ausgewählten passenden Hersteller weiterzugeben.',
  securityCheck: 'Bitte schließen Sie die Sicherheitsprüfung ab.',
};

const ar: Dictionary = {
  ...sourcingCopy.ar,
  home: 'الرئيسية',
  about: 'عن هويدونغ',
  manufacturers: 'المصنّعون',
  products: 'المنتجات',
  brands: 'العلامات التجارية',
  oem: 'OEM / ODM',
  news: 'المجلة',
  contact: 'اتصل بنا',
  exploreProducts: 'اكتشف التشكيلة',
  findManufacturers: 'ابحث عن مصنّع',
  sendInquiry: 'أرسل استفسارًا',
  viewAll: 'عرض الكل',
  viewDetails: 'عرض التفاصيل',
  viewCompany: 'تعرّف على المصنّع',
  search: 'بحث',
  searchPlaceholder: 'ابحث عن التصاميم أو الموديلات أو المصنّعين',
  allCategories: 'جميع الفئات',
  allManufacturers: 'جميع المصنّعين',
  allBrands: 'جميع العلامات',
  allServices: 'جميع الخدمات',
  clearFilters: 'مسح عوامل التصفية',
  noResults: 'لا توجد نتائج مطابقة',
  noResultsHelp: 'جرّب بحثًا آخر أو أزل أحد عوامل التصفية لاستكشاف المزيد.',
  loadMore: 'عرض المزيد',
  results: 'نتائج',
  featured: 'مختارات',
  newArrival: 'وصل حديثًا',
  seasonal: 'تشكيلة موسمية',
  previewNotice: 'كتالوج تجريبي · المنتجات والمصنّعون أمثلة توضيحية.',
  eyebrow: 'هويدونغ، الصين · أحذية نسائية',
  heroTitle: 'صُنع بعناية. وتواصل مع العالم.',
  heroDescription: 'اكتشف الأحذية النسائية وشركاء التصنيع وابدأ تشكيلتك القادمة في هويدونغ.',
  heroCaption: 'رؤية جديدة لتوريد الأحذية',
  collectionTitle: 'تشكيلة من الإمكانات.',
  collectionDescription:
    'من الأساسيات اليومية إلى التصاميم المميّزة. اعثر على نقطة البداية لتشكيلتك القادمة.',
  manufacturersTitle: 'تعرّف على صانعي الأحذية.',
  manufacturersDescription: 'اكتشف الشركات وراء الأحذية، مع توضيح العلاقة بين كل منتج ومورّده.',
  craftTitle: 'من الرسم الأول إلى اللمسة الأخيرة.',
  craftDescription:
    'تواصل مع شركات الأحذية لمناقشة التصميم والعينات والإنتاج. يؤكد كل مورّد قدراته وشروطه بشكل مستقل.',
  craftLink: 'اكتشف هويدونغ',
  serviceDesign: 'التصميم والتطوير',
  serviceSampling: 'تطوير العينات',
  serviceProduction: 'التصنيع وفق نموذجَي OEM وODM',
  serviceQuality: 'متطلبات الجودة',
  oemTitle: 'فكرتك. والخطوة التالية.',
  oemDescription:
    'شارك توجّه التصميم والكميات واحتياجات السوق. ابدأ حوارًا حول شراكة التصنيع المناسبة.',
  newsTitle: 'قصص ووجهات نظر.',
  footerDescription:
    'نافذة مشتركة على الأحذية النسائية في هويدونغ. اكتشف المنتجات والمصنّعين وتواصل عبر استفسارات الشراء.',
  footerNote: 'كتالوج للتوريد. لا شراء إلكتروني ولا عروض أسعار آلية.',
  privacy: 'سياسة الخصوصية',
  cookies: 'معلومات ملفات الارتباط',
  copyright: 'Huidong Shoes Global. جميع الحقوق محفوظة.',
  back: 'رجوع',
  category: 'الفئة',
  model: 'الموديل',
  manufacturer: 'المصنّع',
  brand: 'العلامة التجارية',
  colors: 'الألوان',
  sizes: 'المقاسات',
  material: 'الخامة',
  cooperation: 'التعاون',
  relatedProducts: 'المزيد للاستكشاف',
  productInquiry: 'استفسر عن هذا الموديل',
  manufacturerInquiry: 'تواصل مع هذا المصنّع',
  illustrativeNotice:
    'مثال توضيحي. تعرض الصور والمواصفات طريقة عمل الكتالوج؛ وليست عرضًا من مورّد أو دليلًا على القدرة التصنيعية.',
  aboutTitle: 'موطن للأحذية. وصلة بالعالم.',
  aboutIntro: 'اكتشف هويدونغ من خلال شركات الأحذية النسائية وأفكار المنتجات وشبكات التصنيع.',
  aboutBody:
    'تجمع هذه البوابة المنتجات والعلامات والمصنّعين في كتالوج قابل للبحث. يستطيع المشترون استكشاف التصاميم والاستفسار عن التطوير أو العينات أو التوريد. يجب على كل شركة تأكيد قدراتها وبيانات منتجاتها وشروطها التجارية قبل النشر أو تقديم عرض سعر.',
  manufacturersIntro:
    'استكشف شركاء التصنيع حسب فئة المنتج ونوع التعاون. أكّد متطلبات المشروع مع كل مورّد.',
  productsIntro:
    'اكتشف التصاميم والخامات والأفكار لتشكيلتك القادمة. صفِّ النتائج حسب الفئة أو المصنّع أو العلامة.',
  brandsIntro:
    'اكتشف هويات العلامات والمصنّعين المرتبطين بها. يجب تأكيد ملكية العلامات وحقوق عرضها قبل الإطلاق العام.',
  oemIntro:
    'نقطة بداية لمناقشة العلامات الخاصة والتصميم حسب الطلب والتوريد بالجملة. تختلف المتطلبات والتوافر حسب المصنّع.',
  oemStep1: 'شارك توجّهك',
  oemStep1Body: 'أخبرنا عن السوق والإلهام ونوع المنتج والكميات التقديرية.',
  oemStep2: 'ناقش التفاصيل',
  oemStep2Body: 'أكّد الخامات والمقاسات والتغليف ومتطلبات المشروع مع المورّد.',
  oemStep3: 'راجع عيّنة',
  oemStep3Body: 'اتفق على تكلفة العيّنة وموعدها، ثم راجعها قبل الالتزام بالإنتاج.',
  oemStep4: 'أكّد الخطوة التالية',
  oemStep4Body: 'يؤكد المصنّع معك مباشرة عرض السعر ومدة التنفيذ والشروط التجارية.',
  newsIntro:
    'رؤى حول الأحذية وأدلة شراء وأفكار من الكتالوج. تُوسم المقالات التجريبية بأنها أمثلة تحريرية.',
  englishFallback: 'هذا المقال متاح حاليًا بالإنجليزية. تبقى عناصر التصفح باللغة التي اخترتها.',
  contactTitle: 'لنبدأ الحوار.',
  contactIntro:
    'أخبرنا عمّا تبحث عنه. أضف موديلًا أو مورّدًا أو متطلبات مشروع للمساعدة في توجيه استفسارك.',
  fullName: 'الاسم الكامل',
  company: 'اسم الشركة',
  email: 'البريد الإلكتروني للعمل',
  country: 'الدولة / المنطقة',
  whatsapp: 'واتساب مع رمز الدولة',
  inquiryType: 'نوع الاستفسار',
  quantity: 'الكمية التقديرية',
  message: 'رسالتك',
  consent: 'أوافق على معالجة معلوماتي لهذا الاستفسار وفق سياسة الخصوصية.',
  submit: 'إرسال الاستفسار',
  sending: 'جارٍ الإرسال…',
  successTitle: 'تم استلام استفسارك.',
  successMessage: 'احتفظ بالرقم المرجعي للمتابعة. هذا تأكيد استلام وليس عرض سعر أو طلب شراء.',
  errorMessage:
    'لا يمكننا تأكيد ما إذا كان استفسارك قد وصل. بقيت بياناتك في النموذج. يرجى التحقق لاحقًا قبل إعادة المحاولة.',
  unconfiguredMessage: 'خدمة الاستفسارات غير متاحة مؤقتًا. يرجى المحاولة لاحقًا.',
  requiredError: 'يرجى إكمال الحقول المطلوبة.',
  emailError: 'يرجى إدخال بريد إلكتروني صحيح.',
  consentError: 'يرجى تأكيد الموافقة على الخصوصية قبل الإرسال.',
  general: 'استفسار عام',
  productType: 'استفسار عن منتج',
  wholesale: 'بيع بالجملة',
  other: 'أخرى',
  selectedProduct: 'المنتج المختار',
  selectedManufacturer: 'المصنّع المختار',
  remove: 'إزالة',
  privacyTitle: 'سياسة الخصوصية',
  privacyIntro:
    'تصف هذه المعاينة خدمة الاستفسارات المقترحة. يجب تحديد الجهة المشغّلة ووسيلة التواصل للخصوصية وفترة الاحتفاظ قبل الإطلاق العام.',
  privacyData:
    'عند تقديم استفسار، تعالج الخدمة بيانات الاتصال والشركة والدولة والمتطلبات ومراجع المنتجات أو المصنّعين التي تقدمها. لا ترسل بيانات شخصية حساسة.',
  privacyUse:
    'تُستخدم المعلومات لاستلام استفسارك وتوجيهه والرد عليه وحماية الخدمة من إساءة الاستخدام. لا يؤدي الاستفسار إلى الاشتراك في التسويق.',
  privacySharing:
    'يُرسل مزوّد البريد المهيّأ إشعارات الاستفسار إلى فريق التشغيل. تتطلب مشاركة المعلومات مع المصنّع المعني أساسًا مناسبًا وإذنك حيث يلزم. لا تُوزّع المعلومات على مورّدين غير معنيين.',
  privacyRetention:
    'قد تبقى الاستفسارات في نظام البريد طوال الفترة التي يحددها المشغّل. يجب نشر هذه الفترة وإجراءات الحذف قبل إطلاق الخدمة.',
  privacyRights:
    'يمكنك طلب الوصول أو التصحيح أو الحذف وسحب الموافقة إذا كانت أساس المعالجة. تعتمد الحقوق المطبقة على القانون ذي الصلة.',
  privacyContact:
    'استخدم وسيلة التواصل الخاصة بالخصوصية عند نشرها مع إطلاق الخدمة. لا توفر هذه المعاينة جهة اتصال فعّالة أو إشعارًا قانونيًا نهائيًا.',
  cookiesTitle: 'ملفات الارتباط والتفضيلات المحلية',
  cookiesBody:
    'لا يفعّل هذا الموقع التحليلات الاختيارية أو التتبع الإعلاني. يحدد رابط الصفحة اللغة. عند تهيئة التحقق الأمني للاستفسارات، يتم تحميل Cloudflare Turnstile لمعالجة إشارات الجهاز والشبكة الضرورية وفق قواعده.',
  menu: 'القائمة',
  close: 'إغلاق',
  language: 'اللغة',
  skipContent: 'انتقل إلى المحتوى',
  share: 'مشاركة',
  copyLink: 'نسخ الرابط',
  copied: 'تم نسخ الرابط',
  readArticle: 'قراءة المقال',
  source: 'المصدر',
  updateInfo: 'إرسال تحديث للمحتوى',
  contactAvailability: 'ستُنشر بيانات التواصل الرسمية للجهة المشغّلة بعد تهيئة الخدمة.',
  sandals: 'صنادل',
  highHeels: 'أحذية بكعب عالٍ',
  pumps: 'أحذية رسمية نسائية',
  flats: 'أحذية مسطّحة',
  boots: 'أحذية طويلة',
  wedges: 'أحذية بكعب إسفيني',
  slippers: 'أحذية منزلية',
  others: 'أحذية أخرى',
  productStory: 'التفاصيل تصنع الفارق.',
  productStoryBody:
    'استكشف هذا التصميم التوضيحي، ثم ناقش الخامات والمقاسات والتخصيص مع المورّد المختار. تتطلب المواصفات النهائية تأكيد المورّد.',
  supplierStory: 'نظرة أقرب إلى المصنّع.',
  supplierStoryBody:
    'يوضح هذا الملف التجريبي كيفية عرض تخصصات المصنّع وخيارات التعاون. وهو ليس إدراجًا لشركة تم التحقق منها.',
  brandStory: 'وجهة نظر مميّزة.',
  brandStoryBody:
    'يعرض ملف العلامة التوضيحي قصة التشكيلة وروابطها بمورّد. ولا يدّعي ملكية علامة تجارية أو الحصول على ترخيص.',
  notFound: 'هذه الصفحة غير موجودة.',
  notFoundBody: 'تعذّر العثور على الصفحة. استكشف التشكيلة أو عُد إلى الرئيسية.',
  backHome: 'العودة إلى الرئيسية',
  formHint: 'الحقول المعلّمة بنجمة مطلوبة. يطلب هذا النموذج التواصل ولا ينشئ طلب شراء.',
  consentSharing: 'أسمح لفريق التشغيل بمشاركة هذا الاستفسار مع المصنّع المعني الذي تم اختياره.',
  securityCheck: 'يرجى إكمال التحقق الأمني.',
};

const ru: Dictionary = {
  ...sourcingCopy.ru,
  home: 'Главная',
  about: 'О Хуэйдуне',
  manufacturers: 'Производители',
  products: 'Продукция',
  brands: 'Бренды',
  oem: 'OEM / ODM',
  news: 'Журнал',
  contact: 'Контакты',
  exploreProducts: 'Смотреть коллекцию',
  findManufacturers: 'Найти производителя',
  sendInquiry: 'Отправить запрос',
  viewAll: 'Смотреть всё',
  viewDetails: 'Подробнее',
  viewCompany: 'Познакомиться с производителем',
  search: 'Поиск',
  searchPlaceholder: 'Поиск фасонов, моделей или производителей',
  allCategories: 'Все категории',
  allManufacturers: 'Все производители',
  allBrands: 'Все бренды',
  allServices: 'Все услуги',
  clearFilters: 'Сбросить фильтры',
  noResults: 'Совпадений нет',
  noResultsHelp: 'Измените запрос или уберите фильтр, чтобы увидеть больше моделей.',
  loadMore: 'Показать ещё',
  results: 'результатов',
  featured: 'Выбор редакции',
  newArrival: 'Новинка',
  seasonal: 'Сезонная подборка',
  previewNotice:
    'Демонстрационный каталог · Продукты и производители приведены в качестве примеров.',
  eyebrow: 'ХУЭЙДУН, КИТАЙ · ЖЕНСКАЯ ОБУВЬ',
  heroTitle: 'Внимание к деталям. Связи по всему миру.',
  heroDescription:
    'Откройте для себя женскую обувь и производственных партнёров. Начните следующую коллекцию в Хуэйдуне.',
  heroCaption: 'Новый взгляд на поиск поставщиков обуви',
  collectionTitle: 'Коллекция возможностей.',
  collectionDescription:
    'От повседневных моделей до выразительных силуэтов. Найдите отправную точку для новой коллекции.',
  manufacturersTitle: 'Знакомство с создателями.',
  manufacturersDescription:
    'Изучите компании, стоящие за обувью: каждый товар связан со своим поставщиком.',
  craftTitle: 'От первого эскиза до последнего штриха.',
  craftDescription:
    'Обсудите дизайн, образцы и производство с обувными компаниями. Возможности и условия подтверждаются каждым поставщиком отдельно.',
  craftLink: 'Открыть Хуэйдун',
  serviceDesign: 'Дизайн и разработка',
  serviceSampling: 'Разработка образцов',
  serviceProduction: 'Производство OEM и ODM',
  serviceQuality: 'Требования к качеству',
  oemTitle: 'Ваша идея. Следующий шаг.',
  oemDescription:
    'Расскажите о дизайне, объёмах и требованиях рынка. Начните обсуждение подходящего производственного партнёрства.',
  newsTitle: 'Истории и мнения.',
  footerDescription:
    'Общий взгляд на женскую обувь Хуэйдуна. Изучайте продукцию, знакомьтесь с производителями и отправляйте закупочные запросы.',
  footerNote: 'Каталог для закупок. Без онлайн-оплаты и автоматических ценовых предложений.',
  privacy: 'Политика конфиденциальности',
  cookies: 'Информация о cookie',
  copyright: 'Huidong Shoes Global. Все права защищены.',
  back: 'Назад',
  category: 'Категория',
  model: 'Модель',
  manufacturer: 'Производитель',
  brand: 'Бренд',
  colors: 'Цвета',
  sizes: 'Размеры',
  material: 'Материал',
  cooperation: 'Сотрудничество',
  relatedProducts: 'Другие модели',
  productInquiry: 'Запросить эту модель',
  manufacturerInquiry: 'Связаться с производителем',
  illustrativeNotice:
    'Иллюстративный пример. Фотографии и характеристики показывают работу каталога и не являются предложением поставщика или подтверждением производственных возможностей.',
  aboutTitle: 'Место для обуви. Связь с миром.',
  aboutIntro:
    'Откройте Хуэйдун через компании женской обуви, идеи продукции и производственные связи.',
  aboutBody:
    'Этот отраслевой портал объединяет продукцию, бренды и производителей в каталоге с поиском. Покупатели могут изучать модели и запрашивать разработку, образцы или поставку. Каждая компания должна подтвердить свои возможности, характеристики продукции и коммерческие условия до публикации или подготовки предложения.',
  manufacturersIntro:
    'Ищите производственных партнёров по категории и формату сотрудничества. Уточняйте требования проекта у конкретного поставщика.',
  productsIntro:
    'Изучайте силуэты, материалы и идеи для новой коллекции. Фильтруйте по категории, производителю или бренду.',
  brandsIntro:
    'Знакомьтесь с брендами и связанными с ними производителями. Права на бренд и его показ необходимо подтвердить до запуска.',
  oemIntro:
    'Отправная точка для обсуждения собственной марки, индивидуального дизайна и оптовых закупок. Требования и доступность зависят от производителя.',
  oemStep1: 'Поделитесь идеей',
  oemStep1Body: 'Расскажите о рынке, вдохновении, типе продукции и предполагаемом объёме.',
  oemStep2: 'Обсудите детали',
  oemStep2Body: 'Согласуйте с поставщиком материалы, размеры, упаковку и требования.',
  oemStep3: 'Оцените образец',
  oemStep3Body:
    'Согласуйте стоимость и сроки образца и проверьте его до обязательств по производству.',
  oemStep4: 'Подтвердите следующий шаг',
  oemStep4Body: 'Производитель согласует с вами цену, сроки и коммерческие условия напрямую.',
  newsIntro:
    'Взгляды на обувную отрасль, советы по закупкам и идеи каталога. Демонстрационные статьи отмечены как редакционные примеры.',
  englishFallback: 'Эта статья пока доступна на английском. Навигация остаётся на выбранном языке.',
  contactTitle: 'Давайте начнём разговор.',
  contactIntro:
    'Расскажите, что вы ищете. Укажите модель, поставщика или требования проекта, чтобы направить запрос.',
  fullName: 'Полное имя',
  company: 'Название компании',
  email: 'Рабочая электронная почта',
  country: 'Страна / регион',
  whatsapp: 'WhatsApp (с кодом страны)',
  inquiryType: 'Тип запроса',
  quantity: 'Предполагаемое количество',
  message: 'Ваше сообщение',
  consent:
    'Я согласен на обработку моих данных для этого запроса согласно политике конфиденциальности.',
  submit: 'Отправить запрос',
  sending: 'Отправка…',
  successTitle: 'Ваш запрос получен.',
  successMessage:
    'Сохраните номер для дальнейшего общения. Это подтверждение получения, а не цены или заказа.',
  errorMessage:
    'Мы не можем подтвердить, доставлен ли ваш запрос. Введённые данные сохранены в форме. Проверьте статус позже, прежде чем повторять попытку.',
  unconfiguredMessage: 'Сервис запросов временно недоступен. Повторите попытку позже.',
  requiredError: 'Заполните обязательные поля.',
  emailError: 'Введите корректный адрес электронной почты.',
  consentError: 'Подтвердите согласие на обработку данных перед отправкой.',
  general: 'Общий запрос',
  productType: 'Запрос о продукте',
  wholesale: 'Оптовые закупки',
  other: 'Другое',
  selectedProduct: 'Выбранный продукт',
  selectedManufacturer: 'Выбранный производитель',
  remove: 'Удалить',
  privacyTitle: 'Политика конфиденциальности',
  privacyIntro:
    'Эта демонстрация описывает планируемый сервис запросов. До публичного запуска необходимо указать оператора, контакт по вопросам данных и срок хранения.',
  privacyData:
    'При отправке запроса обрабатываются предоставленные контакты, компания, страна, требования и ссылки на продукт или производителя. Не передавайте чувствительные персональные данные.',
  privacyUse:
    'Данные используются для получения, направления и обработки запроса, а также защиты сервиса от злоупотреблений. Запрос не подписывает вас на рекламу.',
  privacySharing:
    'Уведомления доставляются команде оператора через настроенный почтовый сервис. Передача подходящему производителю требует надлежащего основания и вашего разрешения, когда оно необходимо. Данные не рассылаются посторонним поставщикам.',
  privacyRetention:
    'Запросы могут храниться в рабочей почтовой системе в течение срока, установленного оператором. Срок и порядок удаления должны быть опубликованы до запуска.',
  privacyRights:
    'Вы можете запросить доступ, исправление или удаление и отозвать согласие, если оно является основанием обработки. Доступные права определяются применимым законом.',
  privacyContact:
    'После запуска используйте опубликованный контакт оператора по вопросам конфиденциальности. В этой демонстрации нет действующего контакта или окончательного правового уведомления.',
  cookiesTitle: 'Cookie и локальные настройки',
  cookiesBody:
    'На этом сайте не включены необязательная аналитика и рекламное отслеживание. Язык определяется URL страницы. Если настроена проверка безопасности запросов, загружается Cloudflare Turnstile и обрабатывает необходимые сигналы устройства и сети согласно своим правилам.',
  menu: 'Меню',
  close: 'Закрыть',
  language: 'Язык',
  skipContent: 'Перейти к содержимому',
  share: 'Поделиться',
  copyLink: 'Копировать ссылку',
  copied: 'Ссылка скопирована',
  readArticle: 'Читать статью',
  source: 'Источник',
  updateInfo: 'Предложить обновление',
  contactAvailability: 'Официальные контакты оператора будут опубликованы после настройки сервиса.',
  sandals: 'Сандалии',
  highHeels: 'Высокие каблуки',
  pumps: 'Туфли-лодочки',
  flats: 'Обувь без каблука',
  boots: 'Сапоги',
  wedges: 'Обувь на танкетке',
  slippers: 'Тапочки',
  others: 'Другая обувь',
  productStory: 'Детали имеют значение.',
  productStoryBody:
    'Изучите иллюстративный дизайн, затем обсудите материалы, размеры и изменения с выбранным поставщиком. Итоговые характеристики требуют его подтверждения.',
  supplierStory: 'Знакомство с производителем поближе.',
  supplierStoryBody:
    'Этот демопрофиль показывает, как представить специализацию и варианты сотрудничества. Он не является записью о проверенной компании.',
  brandStory: 'Собственный взгляд.',
  brandStoryBody:
    'Иллюстративный профиль показывает историю коллекции и связь с поставщиком. Он не заявляет прав на товарный знак или разрешения на его использование.',
  notFound: 'Этой страницы здесь нет.',
  notFoundBody: 'Страница не найдена. Изучите коллекцию или вернитесь на главную.',
  backHome: 'На главную',
  formHint: 'Поля со звёздочкой обязательны. Эта форма запрашивает контакт, а не оформляет заказ.',
  consentSharing: 'Я разрешаю оператору передать этот запрос выбранному подходящему производителю.',
  securityCheck: 'Пройдите проверку безопасности.',
};

const it: Dictionary = {
  ...sourcingCopy.it,
  home: 'Home',
  about: 'Huidong',
  manufacturers: 'Produttori',
  products: 'Prodotti',
  brands: 'Marchi',
  oem: 'OEM / ODM',
  news: 'Magazine',
  contact: 'Contatti',
  exploreProducts: 'Esplora la collezione',
  findManufacturers: 'Trova un produttore',
  sendInquiry: 'Invia una richiesta',
  viewAll: 'Vedi tutti',
  viewDetails: 'Scopri i dettagli',
  viewCompany: 'Conosci il produttore',
  search: 'Cerca',
  searchPlaceholder: 'Cerca stili, modelli o produttori',
  allCategories: 'Tutte le categorie',
  allManufacturers: 'Tutti i produttori',
  allBrands: 'Tutti i marchi',
  allServices: 'Tutti i servizi',
  clearFilters: 'Cancella i filtri',
  noResults: 'Nessun risultato',
  noResultsHelp: 'Prova un’altra ricerca o rimuovi un filtro per scoprire altri modelli.',
  loadMore: 'Mostra altri',
  results: 'risultati',
  featured: 'In evidenza',
  newArrival: 'Novità',
  seasonal: 'Selezione di stagione',
  previewNotice: 'Catalogo dimostrativo · Prodotti e produttori sono esempi illustrativi.',
  eyebrow: 'HUIDONG, CINA · CALZATURE DA DONNA',
  heroTitle: 'Cura in ogni dettaglio. Connessioni globali.',
  heroDescription:
    'Scopri calzature da donna e partner produttivi. Inizia la tua prossima collezione a Huidong.',
  heroCaption: 'Una nuova prospettiva sul sourcing delle calzature',
  collectionTitle: 'Una collezione di possibilità.',
  collectionDescription:
    'Dagli essenziali quotidiani alle silhouette distintive. Trova il punto di partenza per la tua prossima collezione.',
  manufacturersTitle: 'Conosci chi le realizza.',
  manufacturersDescription:
    'Scopri le aziende dietro le calzature, con un legame chiaro tra ogni prodotto e il suo fornitore.',
  craftTitle: 'Dal primo schizzo all’ultimo dettaglio.',
  craftDescription:
    'Parla con le aziende di calzature di design, campioni e produzione. Capacità e condizioni vengono confermate da ogni fornitore.',
  craftLink: 'Scopri Huidong',
  serviceDesign: 'Design e sviluppo',
  serviceSampling: 'Sviluppo campioni',
  serviceProduction: 'Produzione OEM e ODM',
  serviceQuality: 'Requisiti di qualità',
  oemTitle: 'La tua idea. Il prossimo passo.',
  oemDescription:
    'Condividi direzione creativa, quantità ed esigenze del mercato. Inizia un confronto sulla collaborazione produttiva più adatta.',
  newsTitle: 'Storie e prospettive.',
  footerDescription:
    'Una finestra sulle calzature da donna di Huidong. Scopri prodotti e produttori e avvia un contatto attraverso richieste di acquisto.',
  footerNote: 'Un catalogo per il sourcing. Senza acquisti online né preventivi automatici.',
  privacy: 'Informativa sulla privacy',
  cookies: 'Informazioni sui cookie',
  copyright: 'Huidong Shoes Global. Tutti i diritti riservati.',
  back: 'Indietro',
  category: 'Categoria',
  model: 'Modello',
  manufacturer: 'Produttore',
  brand: 'Marchio',
  colors: 'Colori',
  sizes: 'Taglie',
  material: 'Materiale',
  cooperation: 'Collaborazione',
  relatedProducts: 'Altro da scoprire',
  productInquiry: 'Richiedi informazioni sul modello',
  manufacturerInquiry: 'Contatta questo produttore',
  illustrativeNotice:
    'Esempio illustrativo. Immagini e specifiche mostrano il catalogo; non costituiscono un’offerta né una prova delle capacità produttive.',
  aboutTitle: 'Un luogo per le calzature. Un legame con il mondo.',
  aboutIntro:
    'Scopri Huidong attraverso le sue aziende di calzature da donna, idee di prodotto e relazioni produttive.',
  aboutBody:
    'Questo portale riunisce prodotti, marchi e produttori in un catalogo consultabile. Gli acquirenti possono esplorare modelli e richiedere sviluppo, campioni o fornitura. Ogni azienda deve confermare capacità, caratteristiche dei prodotti e condizioni commerciali prima della pubblicazione o di un’offerta.',
  manufacturersIntro:
    'Esplora partner produttivi per categoria e tipo di collaborazione. Conferma i requisiti del progetto con ogni fornitore.',
  productsIntro:
    'Esplora silhouette, materiali e idee per la prossima collezione. Filtra per categoria, produttore o marchio.',
  brandsIntro:
    'Scopri le identità dei marchi e i produttori associati. Titolarità e diritti di pubblicazione devono essere confermati prima del lancio.',
  oemIntro:
    'Un punto di partenza per parlare di marchio privato, design personalizzato e commercio all’ingrosso. Requisiti e disponibilità variano per produttore.',
  oemStep1: 'Condividi la tua direzione',
  oemStep1Body: 'Racconta mercato, ispirazione, tipo di prodotto e quantità previste.',
  oemStep2: 'Definisci i dettagli',
  oemStep2Body: 'Conferma materiali, taglie, imballaggio e requisiti con il fornitore.',
  oemStep3: 'Valuta un campione',
  oemStep3Body:
    'Concorda costi e tempi del campione e valutalo prima di impegnarti nella produzione.',
  oemStep4: 'Conferma il prossimo passo',
  oemStep4Body:
    'Il produttore conferma direttamente con te preventivo, tempi e condizioni commerciali.',
  newsIntro:
    'Prospettive sulle calzature, guide all’acquisto e idee dal catalogo. Gli articoli dimostrativi sono indicati come esempi editoriali.',
  englishFallback:
    'Questo articolo è attualmente disponibile in inglese. La navigazione resta nella lingua selezionata.',
  contactTitle: 'Iniziamo una conversazione.',
  contactIntro:
    'Raccontaci cosa cerchi. Indica un modello, un fornitore o un requisito per indirizzare la richiesta.',
  fullName: 'Nome completo',
  company: 'Nome dell’azienda',
  email: 'E-mail aziendale',
  country: 'Paese / regione',
  whatsapp: 'WhatsApp (con prefisso internazionale)',
  inquiryType: 'Tipo di richiesta',
  quantity: 'Quantità prevista',
  message: 'Il tuo messaggio',
  consent:
    'Acconsento al trattamento dei miei dati per questa richiesta secondo l’informativa sulla privacy.',
  submit: 'Invia richiesta',
  sending: 'Invio in corso…',
  successTitle: 'La tua richiesta è stata ricevuta.',
  successMessage:
    'Conserva il numero di riferimento. Questo messaggio conferma la ricezione, non un preventivo o un ordine.',
  errorMessage:
    'Non possiamo confermare se la richiesta è stata recapitata. I dati restano nel modulo. Verifica lo stato più tardi prima di riprovare.',
  unconfiguredMessage:
    'Il servizio richieste è temporaneamente non disponibile. Riprova più tardi.',
  requiredError: 'Compila i campi obbligatori.',
  emailError: 'Inserisci un indirizzo e-mail valido.',
  consentError: 'Conferma il consenso alla privacy prima di inviare.',
  general: 'Richiesta generale',
  productType: 'Richiesta sul prodotto',
  wholesale: 'Commercio all’ingrosso',
  other: 'Altro',
  selectedProduct: 'Prodotto selezionato',
  selectedManufacturer: 'Produttore selezionato',
  remove: 'Rimuovi',
  privacyTitle: 'Informativa sulla privacy',
  privacyIntro:
    'Questa anteprima descrive il servizio richieste previsto. Prima del lancio devono essere definiti il gestore, il contatto privacy e il periodo di conservazione.',
  privacyData:
    'Quando invii una richiesta, il servizio tratta i contatti, l’azienda, il paese, le esigenze e i riferimenti al prodotto o produttore forniti. Non inviare dati personali sensibili.',
  privacyUse:
    'I dati servono a ricevere, indirizzare e rispondere alla richiesta e a proteggere il servizio dagli abusi. Una richiesta non comporta l’iscrizione a comunicazioni promozionali.',
  privacySharing:
    'Le notifiche vengono consegnate al team del gestore tramite il servizio e-mail configurato. La condivisione con un produttore pertinente richiede una base appropriata e il tuo permesso quando necessario. I dati non vengono diffusi a fornitori estranei.',
  privacyRetention:
    'Le richieste possono restare nel sistema e-mail per il periodo definito dal gestore. Il periodo e la procedura di cancellazione devono essere pubblicati prima del lancio.',
  privacyRights:
    'Puoi richiedere accesso, rettifica o cancellazione e revocare il consenso quando costituisce la base del trattamento. I diritti applicabili dipendono dalla normativa pertinente.',
  privacyContact:
    'Utilizza il contatto privacy del gestore quando verrà pubblicato. Questa anteprima non offre un contatto operativo né un’informativa legale definitiva.',
  cookiesTitle: 'Cookie e preferenze locali',
  cookiesBody:
    'Questo sito non attiva analisi facoltative né tracciamento pubblicitario. La lingua è determinata dall’URL della pagina. Quando è configurata la verifica di sicurezza delle richieste, viene caricato Cloudflare Turnstile, che tratta i segnali necessari del dispositivo e della rete secondo le proprie regole.',
  menu: 'Menu',
  close: 'Chiudi',
  language: 'Lingua',
  skipContent: 'Vai al contenuto',
  share: 'Condividi',
  copyLink: 'Copia link',
  copied: 'Link copiato',
  readArticle: 'Leggi l’articolo',
  source: 'Fonte',
  updateInfo: 'Proponi un aggiornamento',
  contactAvailability:
    'I contatti ufficiali del gestore verranno pubblicati dopo la configurazione del servizio.',
  sandals: 'Sandali',
  highHeels: 'Tacchi alti',
  pumps: 'Décolleté',
  flats: 'Scarpe basse',
  boots: 'Stivali',
  wedges: 'Zeppe',
  slippers: 'Pantofole',
  others: 'Altre calzature',
  productStory: 'I dettagli fanno la differenza.',
  productStoryBody:
    'Esplora questo design illustrativo, poi parla di materiali, taglie e personalizzazione con il fornitore scelto. Le specifiche finali richiedono la sua conferma.',
  supplierStory: 'Uno sguardo più vicino al produttore.',
  supplierStoryBody:
    'Questo profilo dimostrativo mostra come presentare specializzazioni e possibilità di collaborazione. Non è un’azienda verificata.',
  brandStory: 'Un punto di vista distintivo.',
  brandStoryBody:
    'Questo profilo illustrativo presenta una collezione e i legami con il fornitore. Non dichiara titolarità di marchi né autorizzazioni.',
  notFound: 'Questa pagina non è qui.',
  notFoundBody: 'Pagina non trovata. Esplora la collezione o torna alla home.',
  backHome: 'Torna alla home',
  formHint:
    'I campi con asterisco sono obbligatori. Questo modulo richiede un contatto e non effettua un ordine.',
  consentSharing:
    'Autorizzo il team del gestore a condividere questa richiesta con il produttore pertinente selezionato.',
  securityCheck: 'Completa il controllo di sicurezza.',
};

const dictionaries: Record<Locale, Dictionary> = { en, es, pt, fr, ar, de, ru, it };

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function t(locale: Locale, key: TranslationKey): string {
  return dictionaries[locale][key];
}
