/*
  Alle pagina's van de site. Een nieuwe pagina toevoegen = een nieuw blok in deze lijst.
  "placeholder: true" zet het label "voorbeeldtekst" op de pagina tot de echte tekst erin staat.
  "next: <id>" = na deze pagina komt altijd die pagina, welke kant je ook op veegt.
  Soorten (type): bio, platform, podcast, boek, club, agenda, contact, social, video, game.
*/
window.PAGES = [
  {
    id: "bio", type: "bio",
    bg: "#111111", fg: "#f5f1e8", accent: "#ff5a36",
    title: "Dario Goldbach",
    image: "img/dario.jpg",
    credit: "Foto: Jelle Stokhof",
    text: "Dario Goldbach is schrijver. Misschien zag je hem op Lowlands, Wildeburg, Crossing Border of in je lokale club. Maandelijks gaat hij viraal met zijn columns voor FHM en The Beat op 3FM. Hij is mede-oprichter van literair platform De Situatie, schreef drie boeken en werkt momenteel aan de vierde.",
  },
  {
    id: "de-situatie", type: "platform",
    bg: "#fff436", fg: "#111111", accent: "#75dcff",
    label: "Literair platform",
    title: "De Situatie",
    // Open Call 2026-27: de slides uit de Instagram-post, om doorheen te vegen.
    slides: ["img/open-call-1.jpg", "img/open-call-2.jpg", "img/open-call-3.jpg", "img/open-call-4.jpg", "img/open-call-5.jpg", "img/open-call-6.jpg"],
    text: "De Situatie is het literaire platform van PIP Den Haag. We organiseerden avonden met o.a. Connie Palmen & Sef, en zijn een springplank voor literair talent. Bij onze jaarlijkse Open Call verzamelen we alles: van poëzie tot proza, van woeste manifesten tot boze appjes aan je ex.",
    join: { text: "Meer info", href: "https://de-situatie.nl/open-call" },
    link: { text: "Naar De Situatie", icon: "arrow", href: "https://de-situatie.nl/" },
  },
  {
    id: "vier-weekenden", type: "podcast",
    bg: "#ffffff", fg: "#111111", accent: "#ff1a0d",
    title: "Vier Weekenden",
    covers: ["img/vier-weekenden-00.jpg", "img/vier-weekenden-01.jpg", "img/vier-weekenden-02.jpg", "img/vier-weekenden-03.jpg", "img/vier-weekenden-04.jpg", "img/vier-weekenden-05.jpg", "img/vier-weekenden-06.jpg", "img/vier-weekenden-07.jpg", "img/vier-weekenden-08.jpg", "img/vier-weekenden-09.jpg", "img/vier-weekenden-10.jpg", "img/vier-weekenden-11.jpg", "img/vier-weekenden-12.jpg", "img/vier-weekenden-13.jpg", "img/vier-weekenden-14.jpg", "img/vier-weekenden-15.jpg"],
    text: "Vier Weekenden is het verhaal van een jonge twintiger die verward na een relatie met een psychopaat op zoek gaat naar de perfecte liefde en een uitweg. Een uitweg van zijn kutbaan, zijn uitzichtloze leven, zijn doelloze bestaan.",
    links: [
      { text: "Luister op Spotify", icon: "spotify", href: "https://open.spotify.com/episode/0zR4Ko0c84NDSKU3PSaGiI" },
      { text: "Luister op Apple Podcasts", icon: "apple", href: "https://podcasts.apple.com/nl/podcast/vier-weekenden-h1/id1673680848?i=1000602239982" },
    ],
  },
  {
    id: "dario-in-oekraine", type: "podcast",
    bg: "#ffd700", fg: "#0057b7", accent: "#0057b7",
    title: "Dario in Oekraïne",
    covers: ["img/dario-in-oekraine-01.jpg", "img/dario-in-oekraine-02.jpg", "img/dario-in-oekraine-03.jpg", "img/dario-in-oekraine-04.jpg", "img/dario-in-oekraine-05.jpg"], showTitle: true,
    text: "Een DM op Instagram, en twee weken later rijdt Dario mee in een konvooi met hulpgoederen naar het front. Een podcast in vijf delen over angst, idealisme en morele keuzes.",
    links: [
      { text: "Luister op Spotify", icon: "spotify", href: "https://open.spotify.com/episode/4qeBgAVwyytXE0RwZSksH7" },
      { text: "Luister op Apple Podcasts", icon: "apple", href: "https://podcasts.apple.com/nl/podcast/dario-in-oekra%C3%AFne-aflevering-1/id1673680848?i=1000708951234" },
    ],
  },
  {
    id: "de-man-die-alles-had", type: "boek",
    bg: "#e8202a", fg: "#ffffff", cover: "#ffffff", coverInk: "#111111",
    title: "De Man die Alles Had",
    images: { front: "img/de-man-front.jpg", spine: "img/de-man-spine.jpg", back: "img/de-man-back.jpg", ratio: 1.536, depth: 0.155 },
    text: "Dario’s literaire debuut over een techgigant, een groeiende leugen en een onbereikbare liefde.",
    link: { text: "Bestel nu", icon: "cart", href: "https://libris.nl/singeluitgeverijen/a/dario-goldbach/de-man-die-alles-had/501538703#paperback-9789029546683" },
  },
  {
    id: "goldband-net-echt", type: "boek",
    bg: "#ffffff", fg: "#111111", cover: "#fde6ef", coverInk: "#111111", btn: "#fde6ef",
    title: "Goldband: Net Echt",
    images: { front: "img/goldband-front.jpg", spine: "img/goldband-spine.jpg", back: "img/goldband-back.jpg", ratio: 1.591, depth: 0.156 },
    text: "Een doorbraak als die van popsensatie Goldband komt zelden voor. Dat zo’n avontuur van binnenuit wordt opgeschreven is nog zeldzamer.",
    // Deze quotes wisselen elkaar om de paar seconden af.
    quotes: [
      { text: "Dit is niet hoe ik het mij herinner.", by: "Boaz Kok, Goldband" },
      { text: "Ik ben bijna op de helft!", by: "Karel Gerlach, Goldband" },
      { text: "Geen woord van gelogen.", by: "Milo Driessen, Goldband" },
    ],
    link: { text: "Bestel nu", icon: "cart", href: "https://libris.nl/singeluitgeverijen/a/dario-goldbach/goldband/501657554#paperback-9789038815930" },
    listen: { text: "Luister het audioboek op Spotify", icon: "spotify", href: "https://open.spotify.com/show/2hzgSzA1pBO2rF0AHQau2m" },
  },
  {
    id: "boekenclub", type: "club",
    bg: "#1c0303", fg: "#ff2b2b", accent: "#ff2b2b",
    title: "Boekenclub de Zachte Kern",
    text: [
      "Elke laatste donderdag van de maand komt Boekenclub de Zachte Kern samen bij hito, de mooiste strandtent van Scheveningen. Iedereen is welkom, van literaire veteranen tot brainrot-lezers. Doe mee!",
      "Kom in de appgroep en zeg slimme dingen.",
    ],
    link: { text: "Naar de WhatsApp-groep", icon: "whatsapp", href: "https://chat.whatsapp.com/HAaYDJQZIsk9XC5xEf11To" },
  },
  {
    id: "agenda", type: "agenda",
    bg: "#111111", fg: "#f5f1e8", accent: "#ff5a36",
    // Een optreden verdwijnt vanzelf zodra het afgelopen is (end, Nederlandse tijd); zonder optredens verdwijnt de hele pagina.
    items: [
      { end: "2026-11-26T21:30:00+01:00", tag: "Community", when: "Donderdag 26 nov | 20:00 - 21:30", what: "Boekenclub de Zachte Kern", where: "hito, Scheveningen" },
      { end: "2026-11-28T01:00:00+01:00", tag: "Radio", when: "Vrijdag 27 nov | 22:00 - 01:00", what: "The Beat Column", where: "NPO 3FM" },
      { end: "2026-12-12T01:00:00+01:00", tag: "Radio", when: "Vrijdag 11 dec | 22:00 - 01:00", what: "The Beat Column", where: "NPO 3FM" },
      { end: "2026-12-29T21:30:00+01:00", tag: "Community", when: "Dinsdag 29 dec | 20:00 - 21:30", what: "Boekenclub de Zachte Kern", where: "hito, Scheveningen" },
    ],
  },
  {
    id: "volg-me", type: "social",
    bg: "#f5f1e8", fg: "#111111", accent: "#ff5a36",
    links: [
      { text: "Instagram", icon: "instagram", href: "https://www.instagram.com/dariogoldbach/" },
      { text: "TikTok", icon: "tiktok", href: "https://www.tiktok.com/@dariogoldbach" },
    ],
  },
  {
    id: "contact", type: "contact",
    bg: "#f5f1e8", fg: "#111111", accent: "#ff5a36",
    text: "Voor boekingen, kritiek of complimenten.",
    email: "contact@studiodario.nl",
  },
  {
    id: "boekenclub-december", type: "video",
    bg: "#000000", fg: "#ffffff",
    title: "Boekenclub de Zachte Kern, december: Afwijzing",
    video: "media/boekenclub-december.mp4", poster: "img/boekenclub-december-poster.jpg",
    account: "dariogoldbach", profile: "https://www.tiktok.com/@dariogoldbach", avatar: "img/avatar.jpg",
    caption: "Dit is het k*tste boek wat ik ooit heb gelezen 📚",
    // Na deze video komt altijd de Boekenclub-pagina, welke kant je ook op veegt.
    next: "boekenclub",
  },
  {
    id: "voorlezen", type: "video",
    bg: "#000000", fg: "#ffffff",
    title: "Dario leest voor",
    video: "media/voorlezen.mp4", poster: "img/voorlezen-poster.jpg",
    account: "dariogoldbach & @fhm_nederland", profile: "https://www.tiktok.com/@dariogoldbach", avatar: "img/avatar.jpg",
    caption: "Gezondheid is uit! 🚬🍷🍺",
  },
  {
    id: "steven-leest-goldband", type: "video",
    bg: "#000000", fg: "#ffffff",
    title: "Steven van Lummel leest Goldband",
    video: "media/steven-leest-goldband.mp4", poster: "img/steven-leest-goldband-poster.jpg",
    account: "dariogoldbach", profile: "https://www.tiktok.com/@dariogoldbach", avatar: "img/avatar.jpg",
    caption: "Steven van Lummel leest Goldband",
  },
  {
    id: "de-ring", type: "video",
    bg: "#000000", fg: "#ffffff",
    title: "Dario is boos: geen kaartje voor De Ring",
    video: "media/de-ring.mp4", poster: "img/de-ring-poster.jpg",
    account: "dariogoldbach & @npo3fm", profile: "https://www.tiktok.com/@dariogoldbach", avatar: "img/avatar.jpg",
    caption: "The Beat huiscolumnist Dario Goldbach is boos omdat hij geen kaartje voor De Ring heeft 🤬",
  },
  {
    id: "hyperniche", type: "video",
    bg: "#000000", fg: "#ffffff",
    title: "Welke teleurstellende hyperniche ben jij?",
    video: "media/hyperniche.mp4", poster: "img/hyperniche-poster.jpg",
    account: "dariogoldbach & @fhm_nederland", profile: "https://www.tiktok.com/@dariogoldbach", avatar: "img/avatar.jpg",
    caption: "Welke teleurstellende hyperniche ben jij?! 🥸",
  },
  {
    id: "kluisjes", type: "video",
    bg: "#000000", fg: "#ffffff",
    title: "Zijn er ook kluisjes?",
    video: "media/kluisjes.mp4", poster: "img/kluisjes-poster.jpg",
    account: "dariogoldbach & @npo3fm", profile: "https://www.tiktok.com/@dariogoldbach", avatar: "img/avatar.jpg",
    caption: "‘Zijn er ook kluisjes?’ 🔒",
  },
  {
    id: "lowlands-vrijdag", type: "video",
    bg: "#000000", fg: "#ffffff",
    title: "Lowlands, vrijdag: Wat is er gebeurd in de shotjes-bar?",
    video: "media/lowlands-vrijdag.mp4", poster: "img/lowlands-vrijdag-poster.jpg",
    account: "dariogoldbach & @lowlands_fest", profile: "https://www.tiktok.com/@dariogoldbach", avatar: "img/avatar.jpg",
    caption: "Wat is er gebeurd in de shotjes-bar?!",
  },
  {
    id: "lowlands-zaterdag", type: "video",
    bg: "#000000", fg: "#ffffff",
    title: "Lowlands, zaterdag: Een mooi toneelbeeld",
    video: "media/lowlands-zaterdag.mp4", poster: "img/lowlands-zaterdag-poster.jpg",
    account: "dariogoldbach & @lowlands_fest", profile: "https://www.tiktok.com/@dariogoldbach", avatar: "img/avatar.jpg",
    caption: "Een mooi toneelbeeld 🎭",
  },
  {
    id: "lowlands-zondag", type: "video",
    bg: "#000000", fg: "#ffffff",
    title: "Lowlands, zondag: Het is alleen vanavond",
    video: "media/lowlands-zondag.mp4", poster: "img/lowlands-zondag-poster.jpg",
    account: "dariogoldbach & @lowlands_fest", profile: "https://www.tiktok.com/@dariogoldbach", avatar: "img/avatar.jpg",
    caption: "Het is alleen vanavond, vanavond 👀",
  },
  {
    id: "maan-leest-goldband", type: "video",
    bg: "#000000", fg: "#ffffff",
    title: "Maan leest Goldband",
    video: "media/maan.mp4", poster: "img/maan-poster.jpg",
    account: "dariogoldbach", profile: "https://www.tiktok.com/@dariogoldbach", avatar: "img/avatar.jpg",
    caption: "Maan vindt het weird...",
  },
  {
    id: "sophie-kemperman-leest-goldband", type: "video",
    bg: "#000000", fg: "#ffffff",
    title: "Sophie Kemperman leest Goldband",
    video: "media/skate.mp4", poster: "img/skate-poster.jpg",
    account: "dariogoldbach", profile: "https://www.tiktok.com/@dariogoldbach", avatar: "img/avatar.jpg",
    caption: "Skate, de beste plek om je beide polsen te breken.",
  },
  {
    id: "vader-leest-goldband", type: "video",
    bg: "#000000", fg: "#ffffff",
    title: "Frits Goldbach leest Goldband",
    video: "media/vader.mp4", poster: "img/vader-poster.jpg",
    account: "dariogoldbach", profile: "https://www.tiktok.com/@dariogoldbach", avatar: "img/avatar.jpg",
    caption: "Topservice! 👌",
  },
  {
    id: "spel", type: "game",
    bg: "#b4dcff", fg: "#1b1b1b", accent: "#e3242b",
  },
];
