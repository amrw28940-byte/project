import type { Locale } from "@/i18n/routing";

type Item = { title: string; text: string };

export type Market = {
  slug: string;
  locale: Exclude<Locale, "ar">;
  hreflang: string;
  countryCode: string;
  countryName: string;
  navLabel: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  h1Highlight: string;
  lead: string;
  intro: string[];
  why: Item[];
  specificsTitle: string;
  specifics: Item[];
  faq: { q: string; a: string }[];
};

export const MARKETS: Market[] = [
  {
    slug: "usa",
    locale: "en",
    hreflang: "en-US",
    countryCode: "US",
    countryName: "United States",
    navLabel: "Web design for the USA",
    metaTitle: "Web Design & SEO for US Businesses – Next.js, Shopify, WordPress",
    metaDescription:
      "Fast websites, Shopify stores and SEO for businesses in the United States. Fixed-price packages from $160, accessibility-minded builds, remote collaboration.",
    eyebrow: "Web design for the United States",
    h1: "Fast websites and online stores",
    h1Highlight: "for US businesses",
    lead: "Next.js, Shopify and WordPress websites built for speed, accessibility and Google rankings, with fixed USD prices and a developer you talk to directly.",
    intro: [
      "Amr Salem Studio is a small, developer-led studio based in Alexandria, Egypt. We work fully remotely with clients abroad, so you get senior-level development at a fixed price without agency overhead.",
      "For US businesses we focus on what moves results online: fast-loading pages, clear calls to action, technical SEO from the first line of code, and stores that make checking out easy.",
    ],
    why: [
      { title: "Overlap with your working day", text: "Egypt is about 7 hours ahead of New York. We schedule calls in your morning and you wake up to progress made while you slept." },
      { title: "One developer, no middlemen", text: "You talk directly to the person who designs and builds your site, from the first call to launch and support." },
      { title: "Fixed prices in USD", text: "Three clear packages with a fixed price and delivery time, so you know the budget before we start." },
    ],
    specificsTitle: "What matters for a US website",
    specifics: [
      { title: "Accessibility (ADA / WCAG)", text: "US businesses regularly face accessibility claims under the ADA. We build with semantic HTML, sufficient contrast and keyboard support in line with WCAG guidelines." },
      { title: "Privacy by state", text: "Laws like California's CCPA/CPRA require clear privacy notices. We set up the privacy and policy pages and the technical consent flow you need; the legal text should be reviewed by your counsel." },
      { title: "Payments customers expect", text: "Stores can be connected to cards via Stripe or Shopify Payments, PayPal, Apple Pay and Google Pay, with sales tax handled in your store settings." },
      { title: "Local SEO", text: "For service businesses we set up Google Business Profile basics, location pages without duplicate content, and structured data so Google understands where you operate." },
    ],
    faq: [
      { q: "Do you have an office in the United States?", a: "No. We are based in Alexandria, Egypt, and work remotely with US clients via video calls, email and WhatsApp." },
      { q: "How much does a website cost?", a: "Basic costs $160 (up to 3 pages, delivered in 3–5 days), Business costs $320 (up to 7 pages with a control panel, 7–10 days) and Advanced / E-commerce costs $550 (store or full platform, 12–18 days)." },
      { q: "Will my website be accessible?", a: "We build with accessibility in mind: semantic structure, alt text, contrast and keyboard navigation following WCAG guidelines." },
      { q: "Which platform should I choose?", a: "Shopify is usually best for stores you want to manage yourself, WordPress for content-heavy sites, and Next.js when speed and custom features matter most. We recommend one after the first call." },
    ],
  },
  {
    slug: "uk",
    locale: "en",
    hreflang: "en-GB",
    countryCode: "GB",
    countryName: "United Kingdom",
    navLabel: "Web design for the UK",
    metaTitle: "Web Design & SEO for UK Businesses – Fast, GDPR-ready Websites",
    metaDescription:
      "Web design, Shopify stores and SEO for small businesses in the UK. Fixed-price packages, UK GDPR and PECR-ready cookie consent, remote collaboration.",
    eyebrow: "Web design for the United Kingdom",
    h1: "Websites that rank and convert",
    h1Highlight: "for UK businesses",
    lead: "Fast Next.js, Shopify and WordPress websites with cookie consent done properly, structured for Google UK and built by the developer you talk to.",
    intro: [
      "Amr Salem Studio is a developer-led studio in Alexandria, Egypt, working remotely with clients abroad. You deal with one person from the first call to launch.",
      "For UK businesses we combine fast, mobile-first builds with the compliance basics British visitors expect: a clear cookie banner, a privacy policy and transparent checkout.",
    ],
    why: [
      { title: "A small time difference", text: "Egypt is about two hours ahead of the UK for most of the year, so we share most of the working day." },
      { title: "Direct communication", text: "No account managers. You talk to the developer who builds your site, by video call, email or WhatsApp." },
      { title: "Fixed prices", text: "Three packages with fixed prices and delivery times, agreed before any work starts." },
    ],
    specificsTitle: "What matters for a UK website",
    specifics: [
      { title: "UK GDPR and PECR", text: "Non-essential cookies need consent before they load. We implement a consent banner that blocks analytics until visitors accept, plus the privacy pages you need." },
      { title: "Payments and VAT display", text: "Stores can take cards, PayPal, Apple Pay, Google Pay and Klarna. Prices can be displayed including VAT, as consumers expect." },
      { title: "Search in the UK", text: "We target UK spelling and search terms, set up Google Search Console for your .co.uk or .uk domain and add structured data for your business." },
      { title: "Speed on mobile", text: "Most visits come from phones. We optimise images, fonts and scripts so pages load quickly on mobile networks." },
    ],
    faq: [
      { q: "Are you based in the UK?", a: "No. We are based in Alexandria, Egypt, and work remotely with clients in the UK and elsewhere." },
      { q: "What are your prices?", a: "Our packages are priced in US dollars: Basic $160, Business $320 and Advanced / E-commerce $550, with delivery in 3–5, 7–10 and 12–18 days respectively." },
      { q: "Will my site have a cookie banner?", a: "Yes, when your site uses non-essential cookies such as analytics, we add a consent banner that blocks them until the visitor agrees." },
      { q: "Can you redesign my existing website?", a: "Yes. We can rebuild an existing site on a faster platform and keep your URLs or redirect them, so you do not lose search rankings." },
    ],
  },
  {
    slug: "deutschland",
    locale: "de",
    hreflang: "de",
    countryCode: "DE",
    countryName: "Germany",
    navLabel: "Webdesign für Deutschland, Österreich & Schweiz",
    metaTitle: "Webdesign Agentur für Deutschland, Österreich & Schweiz – SEO & Onlineshops",
    metaDescription:
      "Webdesign, Onlineshops und Suchmaschinenoptimierung für Unternehmen in Deutschland, Österreich und der Schweiz. Festpreise ab 165 €, DSGVO-konform umgesetzt.",
    eyebrow: "Webdesign für Deutschland, Österreich & Schweiz",
    h1: "Schnelle Websites und Onlineshops",
    h1Highlight: "für den DACH-Markt",
    lead: "Next.js-, Shopify- und WordPress-Websites mit Impressum, Datenschutz und Cookie-Consent von Anfang an – zu Festpreisen und mit direktem Draht zum Entwickler.",
    intro: [
      "Amr Salem Studio ist ein kleines, entwicklergeführtes Studio mit Sitz in Alexandria, Ägypten. Wir arbeiten vollständig remote und betreuen Projekte im Ausland – ohne Agentur-Overhead.",
      "Für Unternehmen in Deutschland, Österreich und der Schweiz zählen neben Design und Ladezeit vor allem saubere rechtliche Grundlagen. Diese berücksichtigen wir technisch von der ersten Codezeile an.",
    ],
    why: [
      { title: "Fast die gleiche Zeitzone", text: "Ägypten liegt höchstens eine Stunde vor der Mitteleuropäischen Zeit. Abstimmungen finden während Ihrer normalen Arbeitszeit statt." },
      { title: "Ein Ansprechpartner", text: "Sie sprechen direkt mit dem Entwickler, der Ihre Website plant, gestaltet und umsetzt – vom Erstgespräch bis zum Support." },
      { title: "Festpreise in Euro", text: "Drei klar definierte Pakete mit festem Preis und fester Lieferzeit. Sie kennen das Budget, bevor wir starten." },
    ],
    specificsTitle: "Worauf es im DACH-Raum ankommt",
    specifics: [
      { title: "Impressum und Datenschutzerklärung", text: "Geschäftsmäßige Websites in Deutschland brauchen ein Impressum nach § 5 DDG und eine Datenschutzerklärung nach DSGVO. Wir legen die Seiten an und binden sie überall ein; die Texte sollten Sie rechtlich prüfen lassen." },
      { title: "Cookie-Consent nach TDDDG", text: "Analyse- und Marketing-Tools dürfen erst nach Einwilligung laden. Wir setzen einen Consent-Banner um, der Skripte bis zur Zustimmung blockiert. In der Schweiz gilt zusätzlich das revidierte Datenschutzgesetz (revDSG)." },
      { title: "Barrierefreiheit (BFSG)", text: "Seit Juni 2025 gilt das Barrierefreiheitsstärkungsgesetz für viele Onlineshops mit Endkunden. Wir bauen mit semantischem HTML, ausreichenden Kontrasten und Tastaturbedienung." },
      { title: "Bezahlarten Ihrer Kunden", text: "Onlineshops lassen sich mit PayPal, Klarna, Kreditkarte, SEPA-Lastschrift und Kauf auf Rechnung verbinden – in der Schweiz auch mit TWINT." },
    ],
    faq: [
      { q: "Haben Sie ein Büro in Deutschland?", a: "Nein. Wir sitzen in Alexandria, Ägypten, und arbeiten remote per Videocall, E-Mail und WhatsApp." },
      { q: "Was kostet eine Website?", a: "Das Paket Basis kostet 165 € (bis 3 Seiten, Lieferung in 3–5 Tagen), Business 330 € (bis 7 Seiten mit Verwaltungsbereich, 7–10 Tage) und Advanced / Onlineshop 580 € (Shop oder Plattform, 12–18 Tage)." },
      { q: "Ist die Website DSGVO-konform?", a: "Technisch setzen wir die Anforderungen um: Consent-Banner, keine externen Schriften, Impressum- und Datenschutzseiten. Die Rechtstexte selbst sollten von einem Anwalt oder einem Rechtstext-Generator stammen." },
      { q: "Ist die Website auf Deutsch?", a: "Ja. Die Website wird komplett auf Deutsch umgesetzt, und Sie prüfen und geben alle Texte vor dem Launch frei." },
    ],
  },
  {
    slug: "france",
    locale: "fr",
    hreflang: "fr-FR",
    countryCode: "FR",
    countryName: "France",
    navLabel: "Création de site web en France",
    metaTitle: "Création de site web et référencement SEO pour les entreprises en France",
    metaDescription:
      "Agence web pour les entreprises en France : sites Next.js et WordPress, boutiques Shopify et référencement naturel. Offres à prix fixe dès 155 €, conformes au RGPD.",
    eyebrow: "Création de site web pour la France",
    h1: "Des sites rapides et bien référencés",
    h1Highlight: "pour les entreprises françaises",
    lead: "Sites vitrines, boutiques en ligne et référencement naturel, avec mentions légales et bandeau cookies conformes aux recommandations de la CNIL, à prix fixe.",
    intro: [
      "Amr Salem Studio est un studio web dirigé par un développeur, basé à Alexandrie en Égypte. Nous travaillons entièrement à distance, ce qui vous donne accès à un développement de qualité à prix fixe.",
      "Pour les entreprises en France, nous combinons performance, référencement naturel et conformité : mentions légales, politique de confidentialité et consentement aux cookies dès la conception.",
    ],
    why: [
      { title: "Un décalage horaire minime", text: "L'Égypte a au plus une heure d'avance sur la France : nous travaillons sur les mêmes horaires que vous." },
      { title: "Un seul interlocuteur", text: "Vous échangez directement avec le développeur qui conçoit et réalise votre site, du premier appel au support." },
      { title: "Des prix fixes en euros", text: "Trois offres claires avec un prix et un délai fixes, connus avant le début du projet." },
    ],
    specificsTitle: "Ce qui compte en France",
    specifics: [
      { title: "Mentions légales et RGPD", text: "Tout site professionnel doit afficher des mentions légales (LCEN) et une politique de confidentialité. Nous créons ces pages et les intégrons partout ; leur contenu doit être validé par un professionnel du droit." },
      { title: "Cookies selon la CNIL", text: "La CNIL exige qu'il soit aussi simple de refuser que d'accepter. Notre bandeau propose les deux choix au même niveau et bloque les outils de mesure tant que vous n'avez pas consenti." },
      { title: "Paiements attendus", text: "Les boutiques peuvent accepter la carte bancaire, PayPal, Apple Pay et le paiement en plusieurs fois, selon la solution choisie." },
      { title: "Référencement en français", text: "Nous travaillons les mots-clés que vos clients tapent réellement sur Google.fr, les balises, les données structurées et la vitesse de chargement." },
    ],
    faq: [
      { q: "Avez-vous des bureaux en France ?", a: "Non. Nous sommes basés à Alexandrie, en Égypte, et travaillons à distance par visioconférence, e-mail et WhatsApp." },
      { q: "Combien coûte un site web ?", a: "L'offre Essentielle coûte 155 € (jusqu'à 3 pages, livrée en 3 à 5 jours), Business 310 € (jusqu'à 7 pages avec administration, 7 à 10 jours) et Avancée / E-commerce 540 € (boutique ou plateforme, 12 à 18 jours)." },
      { q: "Le site sera-t-il conforme au RGPD ?", a: "Nous mettons en place la partie technique : bandeau cookies, pages légales, polices hébergées localement. Les textes juridiques doivent être validés par un juriste." },
      { q: "Le site sera-t-il en français ?", a: "Oui, le site est entièrement réalisé en français et vous validez tous les textes avant la mise en ligne." },
    ],
  },
  {
    slug: "maroc",
    locale: "fr",
    hreflang: "fr-MA",
    countryCode: "MA",
    countryName: "Morocco",
    navLabel: "Création de site web au Maroc",
    metaTitle: "Création de site web et e-commerce au Maroc – sites bilingues français-arabe",
    metaDescription:
      "Création de sites web et de boutiques en ligne pour les entreprises au Maroc : sites bilingues français-arabe, paiement à la livraison, référencement SEO. Prix fixes dès 155 €.",
    eyebrow: "Création de site web pour le Maroc",
    h1: "Des sites bilingues français-arabe",
    h1Highlight: "pour les entreprises au Maroc",
    lead: "Sites vitrines et boutiques en ligne pensés pour le marché marocain : français et arabe, paiement à la livraison, mobile d'abord et bien référencés.",
    intro: [
      "Amr Salem Studio est un studio web basé à Alexandrie, en Égypte. L'arabe est notre langue maternelle : nous concevons des sites où le français et l'arabe (de droite à gauche) sont tous deux soignés.",
      "Au Maroc, beaucoup d'achats en ligne se font sur mobile et se règlent à la livraison. Nos boutiques sont conçues pour ce parcours, avec une prise de contact rapide via WhatsApp.",
    ],
    why: [
      { title: "Français et arabe maîtrisés", text: "Mise en page de droite à gauche, typographie arabe soignée et contenus adaptés à chaque langue." },
      { title: "Un décalage horaire faible", text: "L'Égypte a une à deux heures d'avance sur le Maroc : nous partageons l'essentiel de la journée de travail." },
      { title: "Des prix fixes", text: "Trois offres avec un prix et un délai fixes, connus avant de commencer." },
    ],
    specificsTitle: "Ce qui compte au Maroc",
    specifics: [
      { title: "Paiement à la livraison et paiement en ligne", text: "Le paiement à la livraison reste très utilisé. Nous le combinons avec le paiement par carte via une passerelle locale comme le CMI lorsque votre activité y a accès." },
      { title: "Loi 09-08 et CNDP", text: "La collecte de données personnelles est encadrée par la loi 09-08 et la CNDP. Nous prévoyons les pages de confidentialité et les formulaires adaptés ; les démarches auprès de la CNDP restent à votre charge." },
      { title: "WhatsApp au cœur de la vente", text: "Boutons WhatsApp, formulaires courts et confirmations de commande rapides : vos clients vous joignent en un clic." },
      { title: "Référencement local", text: "Mots-clés en français et en arabe, fiche Google Business Profile et pages adaptées à vos villes, sans contenu dupliqué." },
    ],
    faq: [
      { q: "Êtes-vous installés au Maroc ?", a: "Non. Nous sommes basés à Alexandrie, en Égypte, et travaillons à distance avec nos clients." },
      { q: "Combien coûte un site au Maroc ?", a: "L'offre Essentielle coûte 155 €, Business 310 € et Avancée / E-commerce 540 €, avec des délais de 3 à 5, 7 à 10 et 12 à 18 jours." },
      { q: "Le site peut-il être en français et en arabe ?", a: "Oui. L'offre Business inclut un blog ou un site en deux langues, et nous gérons correctement l'affichage de droite à gauche pour l'arabe." },
      { q: "Pouvez-vous intégrer le paiement à la livraison ?", a: "Oui, l'offre Avancée / E-commerce inclut l'intégration des moyens de paiement et de la livraison, dont le paiement à la livraison." },
    ],
  },
  {
    slug: "espana",
    locale: "es",
    hreflang: "es-ES",
    countryCode: "ES",
    countryName: "Spain",
    navLabel: "Diseño web en España",
    metaTitle: "Diseño web y posicionamiento SEO para empresas en España",
    metaDescription:
      "Agencia de diseño web para empresas en España: webs rápidas con Next.js y WordPress, tiendas Shopify y posicionamiento SEO. Precios fijos desde 145 €, adaptadas al RGPD.",
    eyebrow: "Diseño web para España",
    h1: "Webs rápidas y bien posicionadas",
    h1Highlight: "para empresas en España",
    lead: "Webs corporativas, tiendas online y posicionamiento SEO con aviso legal, política de privacidad y cookies desde el primer día, a precio fijo.",
    intro: [
      "Amr Salem Studio es un estudio web dirigido por un desarrollador, con sede en Alejandría (Egipto). Trabajamos en remoto, sin intermediarios y con precios fijos.",
      "Para empresas en España unimos velocidad, posicionamiento SEO y cumplimiento normativo: aviso legal, política de privacidad y banner de cookies integrados en el diseño.",
    ],
    why: [
      { title: "Casi la misma zona horaria", text: "Egipto va como máximo una hora por delante de la España peninsular, así que trabajamos en tu mismo horario." },
      { title: "Trato directo", text: "Hablas directamente con el desarrollador que diseña y construye tu web, desde la primera llamada hasta el soporte." },
      { title: "Precios fijos en euros", text: "Tres paquetes con precio y plazo de entrega fijos, que conoces antes de empezar." },
    ],
    specificsTitle: "Lo que importa en España",
    specifics: [
      { title: "LSSI, RGPD y LOPDGDD", text: "Las webs profesionales necesitan aviso legal (LSSI-CE) y política de privacidad. Creamos estas páginas y las enlazamos en toda la web; el texto legal debe revisarlo un profesional." },
      { title: "Cookies según la AEPD", text: "Las cookies no necesarias solo pueden cargarse con consentimiento. Nuestro banner las bloquea hasta que el visitante acepta." },
      { title: "Métodos de pago habituales", text: "Las tiendas pueden aceptar tarjeta (por ejemplo, mediante un TPV virtual de Redsys), Bizum, PayPal y Apple Pay, según la plataforma." },
      { title: "SEO en español de España", text: "Trabajamos las palabras clave que buscan tus clientes en Google.es, la estructura de la web, los datos estructurados y la velocidad." },
    ],
    faq: [
      { q: "¿Tenéis oficina en España?", a: "No. Estamos en Alejandría (Egipto) y trabajamos en remoto por videollamada, email y WhatsApp." },
      { q: "¿Cuánto cuesta una web?", a: "El paquete Básico cuesta 145 € (hasta 3 páginas, entrega en 3–5 días), Empresa 290 € (hasta 7 páginas con panel, 7–10 días) y Avanzado / Tienda online 495 € (tienda o plataforma, 12–18 días)." },
      { q: "¿La web cumplirá el RGPD?", a: "Implementamos la parte técnica: banner de cookies, páginas legales y fuentes alojadas en nuestro servidor. Los textos legales deben revisarse con un profesional." },
      { q: "¿Podéis conectar Bizum o Redsys?", a: "Sí, el paquete Avanzado / Tienda online incluye la integración de pasarelas de pago y envíos según la plataforma elegida." },
    ],
  },
  {
    slug: "mexico",
    locale: "es",
    hreflang: "es-MX",
    countryCode: "MX",
    countryName: "Mexico",
    navLabel: "Diseño de páginas web en México",
    metaTitle: "Diseño de páginas web y tiendas en línea para negocios en México",
    metaDescription:
      "Diseño de páginas web, tiendas en línea y posicionamiento SEO para negocios en México. Pagos con Mercado Pago y OXXO, aviso de privacidad, precios fijos desde 145 €.",
    eyebrow: "Diseño web para México",
    h1: "Páginas web y tiendas en línea",
    h1Highlight: "para negocios en México",
    lead: "Sitios rápidos, tiendas con los métodos de pago que usan tus clientes y posicionamiento en Google México, con un desarrollador que te atiende directamente.",
    intro: [
      "Amr Salem Studio es un estudio web con sede en Alejandría, Egipto. Trabajamos de forma remota y con precios fijos, sin intermediarios.",
      "En México, muchas compras en línea se pagan en efectivo o a meses. Diseñamos tiendas pensadas para cómo compran tus clientes, con atención por WhatsApp desde el primer clic.",
    ],
    why: [
      { title: "Trabajo mientras duermes", text: "Egipto va 8–9 horas por delante de la Ciudad de México. Agendamos llamadas en tu mañana y avanzamos mientras tú descansas." },
      { title: "Trato directo", text: "Hablas con el desarrollador que diseña y construye tu sitio, sin vendedores de por medio." },
      { title: "Precios fijos", text: "Tres paquetes con precio y tiempo de entrega fijos, que conoces antes de empezar." },
    ],
    specificsTitle: "Lo que importa en México",
    specifics: [
      { title: "Pagos que usan tus clientes", text: "Las tiendas pueden conectarse con Mercado Pago, tarjetas, pagos en efectivo en OXXO y meses sin intereses, según la plataforma y tu proveedor de pagos." },
      { title: "Aviso de privacidad", text: "La LFPDPPP exige un aviso de privacidad cuando recabas datos personales. Creamos la página y la enlazamos en formularios y checkout; el texto debe revisarlo un abogado." },
      { title: "Facturación (CFDI)", text: "Si vendes en línea, tu tienda puede conectarse con un servicio de facturación electrónica para emitir CFDI a tus clientes." },
      { title: "SEO para México", text: "Usamos los términos que se buscan en México (por ejemplo, «página web» y «tienda en línea») y configuramos tu perfil de Google Business y los datos estructurados." },
    ],
    faq: [
      { q: "¿Tienen oficina en México?", a: "No. Estamos en Alejandría, Egipto, y trabajamos a distancia por videollamada, correo y WhatsApp." },
      { q: "¿Cuánto cuesta una página web?", a: "El paquete Básico cuesta 145 €, Empresa 290 € y Avanzado / Tienda online 495 €, con entrega en 3–5, 7–10 y 12–18 días." },
      { q: "¿Pueden integrar Mercado Pago y OXXO?", a: "Sí, el paquete Avanzado / Tienda online incluye la integración de pasarelas de pago y envíos, según la plataforma elegida." },
      { q: "¿Mi sitio aparecerá en Google?", a: "Todos los sitios incluyen una base técnica de SEO; los paquetes Empresa y Avanzado añaden configuración SEO y analítica más completa." },
    ],
  },
  {
    slug: "italia",
    locale: "it",
    hreflang: "it",
    countryCode: "IT",
    countryName: "Italy",
    navLabel: "Realizzazione siti web in Italia",
    metaTitle: "Realizzazione siti web e posizionamento SEO per aziende in Italia",
    metaDescription:
      "Web agency per aziende in Italia: siti Next.js e WordPress, negozi Shopify e posizionamento SEO. Pacchetti a prezzo fisso da 150 €, conformi al GDPR.",
    eyebrow: "Siti web per l'Italia",
    h1: "Siti veloci e ben posizionati",
    h1Highlight: "per le aziende italiane",
    lead: "Siti vetrina, e-commerce e posizionamento SEO con privacy policy, cookie banner e dati aziendali in regola, a prezzo fisso.",
    intro: [
      "Amr Salem Studio è uno studio web guidato da uno sviluppatore, con sede ad Alessandria d'Egitto. Lavoriamo da remoto, senza intermediari e con prezzi fissi.",
      "Per le aziende italiane uniamo velocità, posizionamento SEO e conformità: privacy policy, gestione del consenso ai cookie e dati aziendali ben visibili.",
    ],
    why: [
      { title: "Fuso orario quasi uguale", text: "L'Egitto è al massimo un'ora avanti rispetto all'Italia: lavoriamo negli stessi orari." },
      { title: "Un unico referente", text: "Parli direttamente con lo sviluppatore che progetta e realizza il tuo sito, dalla prima call all'assistenza." },
      { title: "Prezzi fissi in euro", text: "Tre pacchetti con prezzo e tempi di consegna fissi, noti prima di iniziare." },
    ],
    specificsTitle: "Cosa conta in Italia",
    specifics: [
      { title: "Partita IVA nel sito", text: "Le aziende con partita IVA devono indicarla sul sito, di solito nel footer. La inseriamo insieme agli altri dati aziendali." },
      { title: "Cookie e Garante privacy", text: "Secondo le linee guida del Garante, i cookie non necessari possono partire solo dopo il consenso. Il nostro banner li blocca fino all'accettazione." },
      { title: "Pagamenti diffusi", text: "I negozi online possono accettare carte, PayPal, Satispay e pagamenti rateali, a seconda della piattaforma scelta." },
      { title: "SEO in italiano", text: "Lavoriamo sulle parole chiave che i tuoi clienti cercano su Google.it, sulla struttura delle pagine, sui dati strutturati e sulla velocità." },
    ],
    faq: [
      { q: "Avete un ufficio in Italia?", a: "No. Siamo ad Alessandria d'Egitto e lavoriamo da remoto tramite videochiamata, email e WhatsApp." },
      { q: "Quanto costa un sito web?", a: "Il pacchetto Base costa 150 € (fino a 3 pagine, consegna in 3–5 giorni), Business 295 € (fino a 7 pagine con pannello, 7–10 giorni) e Avanzato / E-commerce 510 € (negozio o piattaforma, 12–18 giorni)." },
      { q: "Il sito sarà conforme al GDPR?", a: "Curiamo la parte tecnica: cookie banner, pagine legali e font ospitati localmente. I testi legali vanno verificati da un professionista." },
      { q: "Il sito sarà in italiano?", a: "Sì, il sito viene realizzato interamente in italiano e approvi tutti i testi prima della pubblicazione." },
    ],
  },
  {
    slug: "rossiya",
    locale: "ru",
    hreflang: "ru",
    countryCode: "RU",
    countryName: "Russia",
    navLabel: "Разработка сайтов для России",
    metaTitle: "Разработка сайтов и SEO-продвижение для бизнеса в России",
    metaDescription:
      "Разработка сайтов и интернет-магазинов для бизнеса в России: WordPress и Next.js, продвижение в Яндексе и Google, оплата через ЮKassa и СБП. Фиксированные цены от $135.",
    eyebrow: "Разработка сайтов для России",
    h1: "Быстрые сайты и интернет-магазины",
    h1Highlight: "для бизнеса в России",
    lead: "Сайты, которые хорошо ранжируются в Яндексе и Google, с привычными способами оплаты и общением напрямую с разработчиком.",
    intro: [
      "Amr Salem Studio — небольшая студия во главе с разработчиком, расположенная в Александрии (Египет). Мы работаем удалённо и по фиксированным ценам, без посредников.",
      "Для российского рынка мы учитываем местную специфику: продвижение не только в Google, но и в Яндексе, привычные платёжные сервисы и требования к работе с персональными данными.",
    ],
    why: [
      { title: "Почти одно время", text: "Египет живёт по московскому времени или на час раньше, так что рабочий день у нас совпадает." },
      { title: "Прямое общение", text: "Вы общаетесь напрямую с разработчиком, который проектирует и делает ваш сайт, — по видеосвязи, email или в мессенджере." },
      { title: "Фиксированные цены", text: "Три пакета с фиксированной ценой и сроком, известными до начала работы." },
    ],
    specificsTitle: "Что важно для сайта в России",
    specifics: [
      { title: "Яндекс и Google", text: "Подключаем Яндекс Вебмастер и Google Search Console, настраиваем микроразметку и скорость загрузки, работаем с запросами, которые вводят ваши клиенты." },
      { title: "152-ФЗ и персональные данные", text: "Закон о персональных данных требует согласия на обработку и, как правило, хранения данных граждан РФ на серверах в России. Мы учитываем это при выборе хостинга и форм; юридические тексты стоит проверить с юристом." },
      { title: "Привычная оплата", text: "Интернет-магазины можно подключить к ЮKassa, CloudPayments или Robokassa, включая оплату через СБП. Для России обычно подходят WordPress/WooCommerce или Next.js." },
      { title: "Мессенджеры", text: "Добавляем быстрые кнопки связи и формы заявок, чтобы клиенты писали вам в один клик." },
    ],
    faq: [
      { q: "У вас есть офис в России?", a: "Нет. Мы находимся в Александрии (Египет) и работаем удалённо по видеосвязи, email и в мессенджерах." },
      { q: "Сколько стоит сайт?", a: "Пакет «Базовый» стоит $135 (до 3 страниц, срок 3–5 дней), «Бизнес» — $270 (до 7 страниц с панелью управления, 7–10 дней), «Продвинутый / Магазин» — $460 (магазин или платформа, 12–18 дней)." },
      { q: "Можно ли подключить ЮKassa и СБП?", a: "Да, пакет «Продвинутый / Магазин» включает подключение платёжных шлюзов и доставки." },
      { q: "Будет ли сайт продвигаться в Яндексе?", a: "Все сайты получают техническую базу для SEO, а в пакетах «Бизнес» и «Продвинутый» мы подключаем Яндекс Вебмастер, аналитику и SEO-настройку." },
    ],
  },
];

export const marketsFor = (locale: Locale) => MARKETS.filter((m) => m.locale === locale);
export const findMarket = (locale: string, slug: string) => MARKETS.find((m) => m.locale === locale && m.slug === slug);
