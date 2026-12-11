// Alle zichtbare tekst van de site. Tekst aanpassen = alleen dit bestand.

// Waar Forgeline voor staat (ADR-016). Titel = h1, subtitel = regel eronder; `zin` is de lopende-tekstvorm
// voor de meta-description en de visitekaart. Wijzigen kan alleen hier.
const kernzinTitel = 'Nieuwe technologie, betrouwbaar ingezet.';
const kernzinSubtitel = 'Zodat je team meer aankan en de kwaliteit gewaarborgd blijft.';
const kernzin = {
  titel: kernzinTitel,
  subtitel: kernzinSubtitel,
  // "ingezet." + "Zodat" → "ingezet, zodat"
  zin: `${kernzinTitel.slice(0, -1)}, ${kernzinSubtitel[0].toLowerCase()}${kernzinSubtitel.slice(1)}`,
} as const;

export const nl = {
  kernzin,
  meta: {
    title: 'Forgeline Optimizations · Procesautomatisering & AI voor het mkb',
    description: `${kernzin.zin} Procesautomatisering en AI voor het mkb.`,
  },
  nav: {
    label: 'Hoofdnavigatie',
    skip: 'Ga naar de inhoud',
    cta: 'Kennismaken',
    menu: 'Menu',
    chapters: [
      { id: 'missie', label: 'Missie' },
      { id: 'werkwijze', label: 'Aanpak' },
      { id: 'aanbod', label: 'Aanbod' },
      { id: 'cases', label: 'Business cases' },
      { id: 'team', label: 'Team' },
    ],
  },
  common: {
    scrollCue: 'Scroll · volg de lijn',
  },

  // 01 · Chaos (hero)
  hero: {
    kicker: 'Procesautomatisering & AI voor het mkb',
    kickerShort: 'Procesautomatisering & AI',
    title: kernzin.titel,
    subtitle: kernzin.subtitel,
    lead: 'Eerst een eerlijke analyse. Daarna automatiseren we alleen wat zich terugverdient, met of zonder AI. Voor kleine mkb-bedrijven in productie, handel en dienstverlening.',
    ctaPrimary: 'Plan een kennismaking',
    ctaSecondary: 'Bekijk onze aanpak',
    servicesLabel: 'Wat we doen',
    services: [
      { num: '01', title: 'Processen in kaart', text: 'Zichtbaar maken en samen één werkwijze afspreken.' },
      {
        num: '02',
        title: 'Automatiseren',
        text: 'Met vaste regels waar het kan, met AI waar het iets toevoegt.',
      },
      {
        num: '03',
        title: 'Maatwerkapplicaties',
        text: 'Kleine applicaties voor als geen standaardpakket past.',
      },
      {
        num: '04',
        title: 'Systemen koppelen',
        text: 'Geen overtypen meer, en bedrijfsdata die vindbaar is.',
      },
    ],
    nodeIndex: 'Stap ?',
    // Volgorde hoort bij de posities in src/data/hero-chaos.ts.
    nodes: [
      'Handmatige stap',
      'Kopiëren en plakken',
      'Welke versie klopt?',
      'Overtypen',
      'Wachten op antwoord',
      'Losse lijstjes',
      'Dubbel werk',
    ],
    // Mobiel: drie labels, in de volgorde van src/data/hero-chaos.ts → chaosNodesMobile.
    nodesMobile: ['Handmatige stap', 'Overtypen', 'Welke versie klopt?'],
  },

  // 02 · Missie
  missie: {
    kicker: 'Missie',
    title: 'Technologie waar het iets oplevert, niet overal',
    lead: 'We helpen organisaties meer te bereiken met dezelfde mensen en middelen: we zoeken de kansen en maken ze waar met de juiste inzet van technologie.',
    vision: {
      label: 'Waar we in geloven',
      text: 'Met de juiste inzet van technologie bereiken mensen meer, en houden ze tijd over voor het werk dat er echt toe doet.',
    },
    ambition: {
      label: 'Wat we willen bereiken',
      text: 'Minder werkdruk en herhalend werk, meer productiviteit in een krappe arbeidsmarkt, en werkplekken waar mensen zich kunnen ontwikkelen.',
    },
    principlesLabel: 'Zo werken we',
    principles: [
      {
        title: 'Eerst het probleem',
        text: 'We beginnen bij wat er in je bedrijf misgaat, niet bij een tool. AI zetten we alleen in waar het echt iets toevoegt.',
      },
      {
        title: 'Standaardiseren vóór automatiseren',
        text: 'Zonder afgesproken werkwijze geen automatisering. Wie chaos automatiseert, krijgt snellere chaos.',
      },
      {
        title: 'Gebouwd om te blijven draaien',
        text: 'Getest, gedocumenteerd en overgedragen. Geen demo, maar iets waar je team elke dag op kan bouwen.',
      },
      {
        title: 'De mens blijft aan zet',
        text: 'Waar oordeel of persoonlijk contact telt, blijft een mens betrokken. De beslissingen blijven bij jou.',
      },
    ],
  },

  // 03 · Aanpak: de Automation Audit in vijf stappen (ADR-016)
  werkwijze: {
    kicker: 'Aanpak',
    title: 'Eerst een eerlijke diagnose',
    lead: 'Elk traject begint met een Automation Audit. In drie tot vier weken brengen we in kaart waar tijd verloren gaat en geven we per processtap een eerlijk oordeel. Daarna weet je wat automatiseren oplevert, en wat niet.',
    steps: [
      {
        id: 'verkennen',
        num: '01',
        label: 'Verkennen',
        title: 'De vraag achter de vraag',
        text: 'Wil je iets doen met AI, of wil je efficiënter werken maar weet je niet waar? Allebei een goed begin. We starten bij de beslisser: wat wil je bereiken, en waar gaat het bedrijf naartoe? Vooraf kijken we welke systemen je gebruikt en of die te koppelen zijn, zodat er geen tijd gaat naar wat niet kan.',
        entries: ['Iets doen met AI', 'Efficiënter werken, maar waar?'],
        checklistLabel: 'Vooraf in beeld',
        checklist: [
          'Doelen en toekomstplannen',
          'Organisatie en rollen',
          'Systemen en koppelingen',
          'Volumes en rapportages',
        ],
      },
      {
        id: 'kaart',
        num: '02',
        label: 'In kaart',
        title: 'Meelopen met wie het werk doet',
        text: 'Samen met het management zetten we de processen op papier. Daarna lopen we mee met de mensen die het werk doen. We vragen naar de laatste keer, niet naar hoe het zou moeten, en noteren ook de uitzonderingen.',
        cardLabel: 'Per processtap',
        fields: [
          'Wat er gebeurt',
          'Hoe vaak',
          'Hoe lang',
          'In welk systeem',
          'Wie het doet',
          'Uitzonderingen',
        ],
      },
      {
        id: 'score',
        num: '03',
        label: 'Scoren',
        title: 'Elke stap krijgt een score',
        text: 'Per processtap wegen we vijf dingen. Zo zie je in één overzicht waar de meeste tijd, fouten en risico zitten, en wat technisch haalbaar is.',
        columns: { criterion: 'Criterium', weight: 'Wat we wegen' },
        tableCaption: 'Waarop we elke processtap scoren',
        criteria: [
          { name: 'Tijd', text: 'Hoe vaak × hoe lang, in uren per maand' },
          { name: 'Foutgevoeligheid', text: 'Hoe vaak het misgaat, en wat dat kost' },
          { name: 'Afhankelijkheid', text: 'Of het werk op één persoon draait' },
          { name: 'Impact op de klant', text: 'Of je klant het merkt als het misgaat of traag is' },
          { name: 'Automatiseerbaarheid', text: 'Of er een koppeling is en de invoer digitaal binnenkomt' },
        ],
      },
      {
        id: 'oordeel',
        num: '04',
        label: 'Oordeel',
        title: 'Niet alles moet automatisch. En niet alles heeft AI nodig.',
        text: 'Elke stap krijgt een van vier uitkomsten. Of een stap helemaal kan verdwijnen, beslis jij; wij stellen die vraag wel. Klik op een soort werk en zie hoe we het beoordelen.',
      },
      {
        id: 'advies',
        num: '05',
        label: 'Advies',
        title: 'Een plan dat je kunt uitvoeren',
        text: 'Je krijgt de kansen op volgorde van wat ze opleveren, een quick win om mee te beginnen en een roadmap, met een indicatie van de implementatiekosten. We presenteren de uitkomsten in een sessie van ongeveer een uur, met een managementsamenvatting.',
        deliverableIndex: 'Opgeleverd',
        deliverables: [
          'Proces- en systeemoverzicht',
          'Scoretabel per probleem',
          'Kansen met kosten en baten',
          'Quick-win-voorstel',
          'Roadmap',
        ],
      },
    ],
    verdict: {
      stepsLabel: 'Soorten werk',
      labels: {
        rules: 'Automatiseren · zonder AI',
        ai: 'Automatiseren · met AI',
        wait: 'Eerst standaardiseren',
        no: 'Niet automatiseren',
      },
      items: {
        overtypen: {
          title: 'Gegevens overtypen tussen systemen',
          shortTitle: 'Overtypen',
          reason:
            'Vaste stappen en vaste regels. Een eenvoudige koppeling doet dit foutloos; AI zou hier alleen kosten en onzekerheid toevoegen.',
        },
        rommelig: {
          title: 'Een proces dat iedereen anders doet',
          shortTitle: 'Rommelig proces',
          reason:
            'Eerst samen één werkwijze afspreken. Wie chaos automatiseert, krijgt alleen snellere chaos.',
        },
        documenten: {
          title: 'Wisselende documenten en e-mails lezen',
          shortTitle: 'Documenten lezen',
          reason:
            'Hier helpt AI echt: informatie uit tekst halen die steeds anders is opgebouwd. Altijd met een moment waarop een mens meekijkt.',
        },
        persoonlijk: {
          title: 'Persoonlijk contact en afwegingen',
          shortTitle: 'Persoonlijk contact',
          reason:
            'Klanten willen een mens spreken, en afwegingen horen bij jou. Wij maken de informatie overzichtelijk; de beslissing blijft van jou.',
        },
      },
    },
  },

  // 04 · Aanbod (licht)
  aanbod: {
    kicker: 'Aanbod',
    title: 'Van diagnose tot draaiende oplossing',
    lead: 'We beginnen met een audit tegen een vaste prijs. De beste kans daaruit bouwen we, en daarna houden we hem draaiend.',
    services: [
      {
        num: '01',
        kicker: 'Instap',
        title: 'Automation Audit',
        text: 'Een gestructureerde diagnose van je processen en systemen, met per stap een eerlijk oordeel.',
        items: [
          'Proces- en systeemoverzicht',
          'Kansen met kosten en baten, plus een quick win',
          'Wat je níet moet automatiseren',
        ],
        meta: '3–4 weken · vaste prijs',
      },
      {
        num: '02',
        kicker: 'Bouwen',
        title: 'Implementatie',
        text: 'We bouwen de beste kans uit de audit, testen hem en dragen hem over aan je team.',
        items: ['Plan, bouw en tests', 'Documentatie en overdracht', 'Garantieperiode na oplevering'],
        meta: 'Vaste scope · vaste prijs',
      },
      {
        num: '03',
        kicker: 'Onderhoud',
        title: 'Care & Development',
        text: 'We houden het draaiend en verbeteren het, maand na maand.',
        items: ['Monitoring en fixes', 'Kleine verbeteringen', 'Periodieke procescheck'],
        meta: 'Maandelijks abonnement',
      },
    ],
    note: 'Prijzen bespreken we in een eerste gesprek. Afhankelijk van je regio en sector is een deel van het advieswerk subsidiabel; we wijzen je de weg.',
    noteMobile: 'Prijzen bespreken we in een eerste gesprek.',
    cta: 'Vraag een audit aan',
  },

  // 05 · Business cases; volgorde en publicatie in src/data/cases.ts
  cases: {
    kicker: 'Business cases',
    title: 'Waar we bedrijven mee helpen',
    lead: 'De vragen waar we het vaakst mee aan de slag gaan. Of en hoe het bij jou past, blijkt uit de audit.',
    problemLabel: 'Het probleem',
    solutionLabel: 'Wat we bouwen',
    items: {
      kennis: {
        title: 'Bedrijfskennis direct vindbaar',
        problem: 'Informatie zit verspreid over mappen, mailboxen en hoofden.',
        solution:
          'Een AI-assistent die antwoord geeft uit je eigen documenten en systemen, binnen je eigen omgeving. Het makkelijkst in Microsoft 365; Google Drive of een eigen server kan ook.',
      },
      koppelen: {
        title: 'Systemen die met elkaar praten',
        problem: 'Gegevens worden overgetypt tussen ERP, boekhouding, webshop en Excel.',
        solution:
          'Een koppeling die gegevens één keer vastlegt en overal bijwerkt. Mogelijk zodra een systeem een API of een andere veilige route naar de data heeft.',
      },
      opvolging: {
        title: 'Aanvragen sneller opgevolgd',
        problem: 'Aanvragen blijven liggen in een volle mailbox.',
        solution:
          'Binnenkomende aanvragen automatisch vastleggen, op tijd opvolgen en het gesprek voorbereiden. Een mens beslist wat er de deur uitgaat.',
      },
      tokens: {
        title: 'Grip op AI-gebruik',
        problem: 'Het AI-gebruik groeit, maar niemand ziet waar de kosten heen gaan.',
        solution: 'Een overzicht van waar je AI-tokens naartoe gaan, en waar het slimmer en goedkoper kan.',
      },
    },
    reference: {
      label: 'Referentie',
      title: 'Maatwerk webapplicatie voor lunchregistratie',
      text: 'Voor een opdrachtgever bouwden we een webapplicatie waarmee medewerkers hun lunch registreren. Gebouwd op Microsoft Azure, met inloggen via het Microsoft-account van het bedrijf, en opgeleverd met documentatie en een verwerkersovereenkomst.',
      meta: 'Maatwerkapplicatie · Microsoft Azure',
    },
    cta: 'Herken je dit? Plan een kennismaking',
  },

  // 06 · Team; volgorde in src/data/team.ts
  team: {
    kicker: 'Team',
    title: 'Eén team, van analyse tot code',
    lead: 'Bedrijfskunde, klantcontact en techniek in één team. Wie je oplossing bouwt, blijft ook je vaste aanspreekpunt.',
    people: {
      stan: {
        name: 'Stan Lageman',
        role: 'Bedrijfsanalyse & strategie',
        text: 'Brengt de organisatie in kaart voordat er iets gebouwd wordt: processen, rollen en waar de waarde zit.',
      },
      sten: {
        name: 'Sten Poetskoke',
        role: 'Klantrelaties & marketing',
        text: 'Je eerste aanspreekpunt, van kennismaking tot een samenwerking die goed blijft lopen.',
      },
      sander: {
        name: 'Sander Nales',
        role: 'Techniek & implementatie',
        text: 'Werktuigbouwkundige en software-engineer (TU Delft). Leidt de technische analyse en bouwt de oplossingen.',
      },
    },
    facts: [
      { label: 'Aanpak', value: 'Eerst analyse, dan bouwen' },
      { label: 'Prijzen', value: 'Vaste prijs, vaste scope' },
      { label: 'Contact', value: 'info@forgelineoptimizations.nl' },
    ],
  },

  // 07 · Contact (formulierdeel licht)
  contact: {
    kicker: 'Contact',
    title: 'Welk proces kost jou te veel tijd?',
    lead: 'Vertel het in een paar zinnen.',
    fields: {
      name: 'Naam',
      company: 'Bedrijf',
      email: 'E-mailadres',
      phone: 'Telefoon',
      optional: '(optioneel)',
      message: 'Welk proces kost je te veel tijd?',
      messagePlaceholder: 'Bijvoorbeeld: we typen elke order over van de mail naar het ERP.',
      honeypot: 'Laat dit veld leeg',
    },
    privacy: {
      before: 'Ik ga akkoord met de verwerking van mijn gegevens volgens de ',
      linkText: 'privacyverklaring',
      after: '.',
    },
    submit: 'Verstuur aanvraag',
    sending: 'Versturen…',
    errors: {
      required: 'Vul dit veld in.',
      email: 'Vul een volledig e-mailadres in.',
      privacy: 'Vink aan dat je akkoord gaat met de privacyverklaring.',
      send: 'Versturen lukte niet. Probeer het opnieuw of mail naar info@forgelineoptimizations.nl.',
    },
    subject: 'Nieuwe aanvraag via forgelineoptimizations.nl',
    next: {
      title: 'Wat er daarna gebeurt',
      steps: [
        'We reageren binnen twee werkdagen.',
        'We plannen een kennismaking van 20 minuten.',
        'Je krijgt een voorstel voor een audit, met vaste prijs.',
      ],
    },
  },

  // /request-received
  received: {
    metaTitle: 'Aanvraag ontvangen · Forgeline Optimizations',
    metaDescription: 'Je aanvraag is binnen. We reageren binnen twee werkdagen.',
    title: 'Bedankt, je aanvraag is binnen',
    lead: 'We lezen je bericht persoonlijk en reageren binnen twee werkdagen.',
    back: 'Terug naar de site',
  },

  // 404
  notFound: {
    metaTitle: 'Pagina niet gevonden · Forgeline Optimizations',
    metaDescription: 'Deze pagina bestaat niet.',
    title: 'Deze pagina bestaat niet',
    lead: 'De lijn loopt hier dood. Ga terug naar het begin.',
    back: 'Naar de homepage',
  },

  // /privacy en /voorwaarden: alleen titels en labels. De juridische tekst zelf (van Sander) staat in i18n/legal/*.md.
  legal: {
    updated: 'Laatst bijgewerkt',
    version: 'Versie',
    privacy: {
      metaTitle: 'Privacyverklaring · Forgeline Optimizations',
      metaDescription: 'Hoe Forgeline Optimizations omgaat met de gegevens die je via de site deelt.',
      title: 'Privacyverklaring',
    },
    terms: {
      metaTitle: 'Algemene voorwaarden · Forgeline Optimizations',
      metaDescription: 'De algemene voorwaarden van Forgeline Optimizations.',
      title: 'Algemene voorwaarden',
    },
  },

  // /visitekaart — verborgen digitale visitekaart, gedeeld via NFC-tik of QR (nooit gelinkt vanaf de site).
  visitekaart: {
    metaTitle: 'Sander Nales · Forgeline Optimizations',
    metaDescription: 'Digitale visitekaart van Forgeline Optimizations.',
    tagline: kernzin.zin,
    actions: {
      save: 'Contact opslaan',
      call: 'Bellen',
      email: 'Mailen',
      website: 'Website bekijken',
    },
    contactNav: 'Contactopties',
  },

  footer: {
    tagline: 'Procesautomatisering & AI voor het mkb.',
    contactTitle: 'Contact',
    contactCta: 'Plan een kennismaking',
    companyTitle: 'Bedrijfsgegevens',
    kvk: 'KvK',
    vat: 'Btw',
    legalTitle: 'Juridisch',
    privacy: 'Privacyverklaring',
    terms: 'Algemene voorwaarden',
    copyright: '© {year} Forgeline Optimizations',
    analytics: 'Cookieloze statistieken via Plausible',
  },
} as const;
