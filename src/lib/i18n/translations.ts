// All page copy, EN + SR. Product names/taglines/prices live in the product
// registry (src/config/products.ts) instead, so a new product is one entry.
//
// Headline convention: wrap the one signature word/phrase in *asterisks* —
// it renders in italic serif inside the "selection handles" box. Use "\n" to
// split a headline into lines for the staggered line-by-line reveal.

export type Language = "en" | "sr";

export const LANGUAGES: Language[] = ["en", "sr"];

const en = {
  common: {
    homeLabel: "Pamela home",
    nav: {
      products: "Products",
      about: "About",
      contact: "Contact",
      menu: "Menu",
      close: "Close menu",
      language: "Language",
    },
    allProducts: "All products",
    bookCall: "Book a call",
    whatsapp: "WhatsApp",
    chatWithUs: "Chat with us",
    footer: {
      tagline: "An AI products studio from Belgrade.",
      products: "Products",
      contact: "Contact",
      rights: "All rights reserved.",
    },
    video: {
      mute: "Mute",
      unmute: "Unmute",
    },
    status: "Status",
    price: "Price",
  },

  home: {
    masthead: "Pamela · AI Products Studio",
    hero: {
      heading: "We build AI tools\nthat *actually* get used.",
      sub: "Pamela is an AI studio building apps for real businesses and everyday people. Practical tools, shipped fast, made to be used every day.",
      ctaProducts: "See the products",
      ctaTalk: "Let's talk",
    },
    products: {
      masthead: "N°01 · Products",
      heading: "Our *apps*",
      sub: "Each one solves one real problem, well.",
      open: "Open",
      soonLabel: "Coming soon",
      soonTitle: "Next app in the works",
      soonText: "We're building the next one right now. Got a problem AI should solve? Tell us.",
    },
    about: {
      masthead: "N°02 · Studio",
      heading: "A studio for *useful* AI.",
      text: "We don't build demos. We find one real, everyday problem and ship a focused AI tool that solves it, then keep improving it with the people who use it.",
      principles: [
        {
          title: "Built fast",
          description: "From idea to a working product in weeks, not quarters. Real feedback beats long roadmaps.",
        },
        {
          title: "Practical AI",
          description: "No hype and no gimmicks. AI goes where it saves people time or money, and nowhere else.",
        },
        {
          title: "Made in Belgrade",
          description: "An independent team that works directly with the people we build for.",
        },
      ],
    },
    contact: {
      masthead: "N°03 · Contact",
      line: "Let's *talk.*",
      sub: "A product question, a partnership, or an idea for the next app. We reply fast.",
    },
  },

  tours: {
    hero: {
      heading: "Turn listing photos into an *AI virtual tour.*",
      sub: "Pamela turns the listing photos you already have into a cinematic walkthrough video. No camera, no film crew, no scheduling a shoot.",
      videoLabel: "Luxury Villa Walkthrough",
      seeExample: "See an example tour",
    },
    stats: {
      masthead: "By the numbers",
      items: [
        { value: "5×", label: "Longer time buyers spend on listings with a tour" },
        { value: "87%", label: "More views than photo-only listings" },
      ],
      chart: {
        title: "Turnaround time",
        a: { label: "Traditional shoot", days: 12 },
        b: { label: "Pamela AI tour", days: 3 },
        unit: "days",
      },
    },
    howItWorks: {
      masthead: "Process",
      heading: "From photos to a finished tour\nin *three* steps.",
      steps: [
        {
          title: "Send your photos",
          description: "Share the listing photos you already have. No reshoot, no extra equipment.",
        },
        {
          title: "AI builds the walkthrough",
          description: "Our models stitch the stills into a smooth, cinematic tour of the property.",
        },
        {
          title: "You get a shareable video",
          description: "A polished virtual tour, ready to post or send to buyers in days.",
        },
      ],
      link: "See the full process",
    },
    case: {
      masthead: "Case 01 / Luxury Villa",
      eyebrow: "Photos → Tour",
      heading: "Watch these photos become\n*a movie.*",
      sub: "Real photos from a real listing. Scroll on for the AI-built tour we delivered from them.",
      photosLabel: "The photos we started with",
      videoLabel: "The AI virtual tour we delivered",
      name: "Luxury Villa Walkthrough",
      cta: "Get a tour like this",
      price: "From €20/video",
      statFigure: "64%",
      stat: "report that video gives them higher confidence in making a purchase or rental decision.",
      scrollHint: "Scroll",
    },
    about: {
      masthead: "About this product",
      heading: "AI-built virtual tours\nfor *every* listing.",
      paragraphs: [
        "Pamela is an AI video studio built for real estate. We take the listing photos an agent already has and turn them into a cinematic, walkthrough-style tour. No camera crew, no scheduling a shoot, no waiting weeks for an edit.",
        "Our goal is to make a high-quality virtual tour something every listing can have, not just the ones that can afford a videographer. That means agencies can show every property at its best, keep buyers engaged longer, and move listings faster, without adding cost or complexity to how they already work.",
      ],
    },
    why: {
      masthead: "Why go virtual",
      heading: "Why go *virtual.*",
      items: [
        {
          title: "No film crew",
          description: "Nothing to schedule and no equipment on-site. Just the photos you already have.",
        },
        {
          title: "Ready in days",
          description: "A finished tour in days, not the weeks a full shoot and edit would take.",
        },
        {
          title: "More engaging than photos",
          description: "A walkthrough holds attention far longer than a static photo gallery.",
        },
      ],
    },
    final: {
      line: "Your next listing,\nas a *tour.*",
    },
  },

  swipe: {
    hero: {
      heading: "Find love on four wheels.\n*Swipe* the rest.",
      sub: "A free Chrome extension that turns used-car listings from polovniautomobili.com into swipeable cards.",
      version: "v0.9.2",
    },
    mockup: {
      url: "Pamela Swipe",
      tabs: ["Search", "Swipe", "Saved"],
      car: "Volkswagen Golf 7 1.6 TDI",
      price: "€9,450",
      year: "2016",
      km: "182,000 km",
      fuel: "Diesel",
      save: "Save",
      skip: "Skip",
      undo: "Undo",
      open: "Open listing",
      photoAlt: "Car photo placeholder",
    },
    features: {
      masthead: "Features",
      heading: "Car shopping, *swiped.*",
      items: [
        {
          title: "Smart filters",
          description: "Pick brand, model (optional), year from, max mileage, max price and gearbox. Matching listings load as cards.",
        },
        {
          title: "Swipe to save or skip",
          description: "Swipe right or press → to save a car. Swipe left or press ← to skip it. Skipped cars don't show up again.",
        },
        {
          title: "Photo browsing with a tap",
          description: "Tap the left or right side of the photo, or press Space, to flip through every photo of the listing.",
        },
        {
          title: "One click to the original listing",
          description: "Press ↑ or the ↗ button to open the listing on polovniautomobili.com and contact the seller there.",
        },
        {
          title: "Undo & saved list",
          description: "Backspace undoes the last swipe. Your favourites wait in the Saved tab.",
        },
      ],
    },
    shortcuts: {
      title: "Keyboard shortcuts",
      items: [
        { key: "←", label: "Skip" },
        { key: "→", label: "Save" },
        { key: "↑", label: "Open listing" },
        { key: "Space", label: "Next photo" },
        { key: "Backspace", label: "Undo" },
      ],
      note: "Listings load 25 at a time, only while you swipe.",
    },
    install: {
      masthead: "Install",
      heading: "How to *install.*",
      sub: "Pamela Swipe isn't on the Chrome Web Store yet, so it's installed manually. It takes about a minute.",
      steps: [
        {
          title: "Download and unzip",
          description: "Unzip it into a folder you'll keep. Chrome loads the extension from that folder.",
        },
        { title: "Open chrome://extensions", description: "Type it into the address bar of Chrome." },
        { title: "Turn on Developer mode", description: "The switch is in the top right corner." },
        {
          title: "Click “Load unpacked”",
          description: "Pick the unzipped pamela-swipe-extension folder, the one that contains manifest.json.",
        },
        {
          title: "Pin it and click it",
          description: "Puzzle icon → pin. Click the Pamela Swipe icon and the app opens in a new tab.",
        },
      ],
      updateTitle: "Updating",
      updateText: "Replace the files in the folder with the new version, then click ↻ (reload) on the extension's card in chrome://extensions.",
    },
    faq: {
      masthead: "FAQ & privacy",
      heading: "Good to *know.*",
      items: [
        {
          q: "Is it free?",
          a: "Yes. Pamela Swipe is completely free.",
        },
        {
          q: "Which sites does it work with?",
          a: "Only polovniautomobili.com listings. You contact sellers on the original site, as usual.",
        },
        {
          q: "Where are my saved cars stored?",
          a: "Locally in your browser (chrome.storage). Nothing is sent to us.",
        },
        {
          q: "What permissions does it need?",
          a: "Just two: storage, to remember your saved and skipped cars, and access to polovniautomobili.com, to load listings.",
        },
      ],
      disclaimer: "Not affiliated with polovniautomobili.com.",
    },
  },
};

export type Translation = typeof en;

const sr: Translation = {
  common: {
    homeLabel: "Pamela početna",
    nav: {
      products: "Proizvodi",
      about: "O nama",
      contact: "Kontakt",
      menu: "Meni",
      close: "Zatvori meni",
      language: "Jezik",
    },
    allProducts: "Svi proizvodi",
    bookCall: "Zakažite poziv",
    whatsapp: "WhatsApp",
    chatWithUs: "Pišite nam",
    footer: {
      tagline: "Studio za AI proizvode iz Beograda.",
      products: "Proizvodi",
      contact: "Kontakt",
      rights: "Sva prava zadržana.",
    },
    video: {
      mute: "Utišaj",
      unmute: "Uključi zvuk",
    },
    status: "Status",
    price: "Cena",
  },

  home: {
    masthead: "Pamela · Studio za AI proizvode",
    hero: {
      heading: "Pravimo AI alate\nkoji se *zaista* koriste.",
      sub: "Pamela je AI studio koji pravi aplikacije za prave biznise i obične ljude. Praktični alati, brzo isporučeni, napravljeni za svakodnevnu upotrebu.",
      ctaProducts: "Pogledaj proizvode",
      ctaTalk: "Hajde da razgovaramo",
    },
    products: {
      masthead: "N°01 · Proizvodi",
      heading: "Naše *aplikacije*",
      sub: "Svaka rešava jedan pravi problem, i to dobro.",
      open: "Otvori",
      soonLabel: "Uskoro",
      soonTitle: "Sledeća aplikacija je u izradi",
      soonText: "Upravo pravimo sledeću. Imaš problem koji bi AI trebalo da reši? Javi nam.",
    },
    about: {
      masthead: "N°02 · Studio",
      heading: "Studio za *koristan* AI.",
      text: "Ne pravimo demo verzije. Pronađemo jedan stvaran, svakodnevni problem i isporučimo fokusiran AI alat koji ga rešava, a zatim ga unapređujemo zajedno sa ljudima koji ga koriste.",
      principles: [
        {
          title: "Brza izrada",
          description: "Od ideje do proizvoda koji radi za nekoliko nedelja, ne kvartala. Prave povratne informacije su bolje od dugih planova.",
        },
        {
          title: "Praktičan AI",
          description: "Bez preterivanja i trikova. AI ide tamo gde ljudima štedi vreme ili novac, i nigde drugde.",
        },
        {
          title: "Napravljeno u Beogradu",
          description: "Nezavisan tim koji radi direktno sa ljudima za koje pravimo.",
        },
      ],
    },
    contact: {
      masthead: "N°03 · Kontakt",
      line: "Hajde da *razgovaramo.*",
      sub: "Pitanje o proizvodu, saradnja ili ideja za sledeću aplikaciju. Odgovaramo brzo.",
    },
  },

  tours: {
    hero: {
      heading: "Pretvorite fotografije oglasa u *AI virtuelnu turu.*",
      sub: "Pamela pretvara fotografije oglasa koje već imate u kinematografski video obilazak. Bez kamere, bez filmske ekipe, bez zakazivanja snimanja.",
      videoLabel: "Obilazak luksuzne vile",
      seeExample: "Pogledajte primer ture",
    },
    stats: {
      masthead: "U brojkama",
      items: [
        { value: "5×", label: "Duže vreme koje kupci provedu na oglasu sa turom" },
        { value: "87%", label: "Više pregleda u odnosu na oglase samo sa fotografijama" },
      ],
      chart: {
        title: "Vreme izrade",
        a: { label: "Klasično snimanje", days: 12 },
        b: { label: "Pamela AI tura", days: 3 },
        unit: "dana",
      },
    },
    howItWorks: {
      masthead: "Proces",
      heading: "Od fotografija do gotove ture\nu *tri* koraka.",
      steps: [
        {
          title: "Pošaljite fotografije",
          description: "Podelite fotografije oglasa koje već imate. Bez ponovnog snimanja, bez dodatne opreme.",
        },
        {
          title: "AI kreira obilazak",
          description: "Naši modeli spajaju fotografije u glatku, kinematografsku turu nekretnine.",
        },
        {
          title: "Dobijate video za deljenje",
          description: "Doteran virtuelni obilazak, spreman za objavu ili slanje kupcima za nekoliko dana.",
        },
      ],
      link: "Pogledajte ceo proces",
    },
    case: {
      masthead: "Slučaj 01 / Luksuzna vila",
      eyebrow: "Fotografije → Tura",
      heading: "Gledajte kako fotografije postaju\n*film.*",
      sub: "Prave fotografije sa pravog oglasa. Nastavite dalje do AI ture koju smo napravili od njih.",
      photosLabel: "Fotografije od kojih smo krenuli",
      videoLabel: "AI virtuelna tura koju smo isporučili",
      name: "Obilazak luksuzne vile",
      cta: "Zatražite ovakvu turu",
      price: "Od 20€/video",
      statFigure: "64%",
      stat: "ispitanika kaže da im video daje veće poverenje prilikom donošenja odluke o kupovini ili iznajmljivanju.",
      scrollHint: "Pomerite",
    },
    about: {
      masthead: "O ovom proizvodu",
      heading: "AI virtuelne ture\nza *svaki* oglas.",
      paragraphs: [
        "Pamela je AI video studio napravljen za nekretnine. Uzimamo fotografije oglasa koje agent već ima i pretvaramo ih u kinematografsku turu u formi obilaska. Bez filmske ekipe, bez zakazivanja snimanja, bez čekanja nedeljama na montažu.",
        "Naš cilj je da kvalitetna virtuelna tura bude dostupna svakom oglasu, ne samo onima koji mogu da priušte snimatelja. To znači da agencije mogu da prikažu svaku nekretninu u najboljem svetlu, zadrže pažnju kupaca duže i brže prodaju ili izdaju nekretnine, bez dodatnog troška ili komplikacija u načinu na koji već rade.",
      ],
    },
    why: {
      masthead: "Zašto virtuelno",
      heading: "Zašto *virtuelno.*",
      items: [
        {
          title: "Bez filmske ekipe",
          description: "Ništa za zakazivanje i bez opreme na terenu. Samo fotografije koje već imate.",
        },
        {
          title: "Gotovo za nekoliko dana",
          description: "Gotova tura za nekoliko dana, ne nedelje koliko bi trajalo pravo snimanje i montaža.",
        },
        {
          title: "Angažovanije od fotografija",
          description: "Obilazak zadržava pažnju mnogo duže od statične galerije fotografija.",
        },
      ],
    },
    final: {
      line: "Vaš sledeći oglas,\nkao *tura.*",
    },
  },

  swipe: {
    hero: {
      heading: "Nađi ljubav na četiri točka.\nOstale samo *prevuci.*",
      sub: "Besplatna Chrome ekstenzija koja oglase sa polovniautomobili.com pretvara u kartice za swajpovanje.",
      version: "v0.9.2",
    },
    mockup: {
      url: "Pamela Swipe",
      tabs: ["Pretraga", "Swajp", "Sačuvano"],
      car: "Volkswagen Golf 7 1.6 TDI",
      price: "9.450 €",
      year: "2016.",
      km: "182.000 km",
      fuel: "Dizel",
      save: "Sačuvaj",
      skip: "Preskoči",
      undo: "Vrati",
      open: "Otvori oglas",
      photoAlt: "Mesto za fotografiju automobila",
    },
    features: {
      masthead: "Mogućnosti",
      heading: "Kupovina auta, *prevučena.*",
      items: [
        {
          title: "Pametni filteri",
          description: "Izaberi marku, model (nije obavezno), godište od, kilometražu do, cenu do i menjač. Odgovarajući oglasi se učitavaju kao kartice.",
        },
        {
          title: "Prevuci da sačuvaš ili preskočiš",
          description: "Prevuci udesno ili pritisni → da sačuvaš auto. Ulevo ili ← da ga preskočiš. Preskočeni automobili se više ne prikazuju.",
        },
        {
          title: "Slike na jedan dodir",
          description: "Dodirni levu ili desnu stranu slike, ili pritisni Space, da pregledaš sve slike oglasa.",
        },
        {
          title: "Jedan klik do originalnog oglasa",
          description: "Pritisni ↑ ili dugme ↗ da otvoriš oglas na polovniautomobili.com i tamo kontaktiraš prodavca.",
        },
        {
          title: "Vrati potez i sačuvana lista",
          description: "Backspace vraća poslednji potez. Omiljeni automobili čekaju u kartici Sačuvano.",
        },
      ],
    },
    shortcuts: {
      title: "Prečice na tastaturi",
      items: [
        { key: "←", label: "Preskoči" },
        { key: "→", label: "Sačuvaj" },
        { key: "↑", label: "Otvori oglas" },
        { key: "Space", label: "Sledeća slika" },
        { key: "Backspace", label: "Vrati potez" },
      ],
      note: "Oglasi se učitavaju 25 po 25, samo dok swajpuješ.",
    },
    install: {
      masthead: "Instalacija",
      heading: "Kako se *instalira.*",
      sub: "Pamela Swipe još nije na Chrome Web Store-u, pa se instalira ručno. Traje oko minut.",
      steps: [
        {
          title: "Preuzmi i raspakuj",
          description: "Raspakuj je u folder koji ćeš čuvati. Chrome učitava ekstenziju iz tog foldera.",
        },
        { title: "Otvori chrome://extensions", description: "Upiši to u adresnu traku Chrome-a." },
        { title: "Uključi Developer mode", description: "Prekidač je gore desno." },
        {
          title: "Klikni „Load unpacked”",
          description: "Izaberi raspakovani folder pamela-swipe-extension, onaj u kom je manifest.json.",
        },
        {
          title: "Zakači je i klikni",
          description: "Ikonica slagalice → pin. Klikni na Pamela Swipe ikonicu i aplikacija se otvara u novom tabu.",
        },
      ],
      updateTitle: "Ažuriranje",
      updateText: "Zameni fajlove u folderu novom verzijom i klikni ↻ (reload) na kartici ekstenzije u chrome://extensions.",
    },
    faq: {
      masthead: "Pitanja i privatnost",
      heading: "Dobro je *znati.*",
      items: [
        {
          q: "Da li je besplatna?",
          a: "Da. Pamela Swipe je potpuno besplatna.",
        },
        {
          q: "Sa kojim sajtovima radi?",
          a: "Samo sa oglasima sa polovniautomobili.com. Prodavce kontaktiraš na samom sajtu, kao i inače.",
        },
        {
          q: "Gde se čuvaju sačuvani automobili?",
          a: "Lokalno u tvom pregledaču (chrome.storage). Ništa se ne šalje nama.",
        },
        {
          q: "Koje dozvole traži?",
          a: "Samo dve: storage, da zapamti sačuvane i preskočene automobile, i pristup sajtu polovniautomobili.com, da učita oglase.",
        },
      ],
      disclaimer: "Nije povezano sa sajtom polovniautomobili.com.",
    },
  },
};

export const translations: Record<Language, Translation> = { en, sr };
