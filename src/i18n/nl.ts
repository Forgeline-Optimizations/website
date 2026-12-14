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
      { id: 'over-mij', label: 'Over mij' },
    ],
  },
  common: {
    scrollCue: 'Scroll · volg de lijn',
    exampleLabel: 'In de praktijk',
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
  },

  // 02 · Missie
  missie: {
    name: 'Missie',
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
        example:
          'Een team typt orders twee keer over. We zoeken eerst uit waarom de systemen die gegevens niet delen.',
      },
      {
        title: 'Standaardiseren vóór automatiseren',
        text: 'Zonder afgesproken werkwijze geen automatisering. Wie chaos automatiseert, krijgt snellere chaos.',
        example:
          'Drie afdelingen gebruiken elk een eigen bestelformulier. We maken er eerst één van, met dezelfde verplichte velden.',
      },
      {
        title: 'Gebouwd om te blijven draaien',
        text: 'Getest, gedocumenteerd en overgedragen. Geen demo, maar iets waar je team elke dag op kan bouwen.',
        example:
          'Valt een koppeling uit? Je team krijgt een melding en kan de verwerking hervatten zonder dubbele orders.',
      },
      {
        title: 'De mens blijft aan zet',
        text: 'Waar oordeel of persoonlijk contact telt, blijft een mens betrokken. De beslissingen blijven bij jou.',
        example:
          'Een factuur wijkt af van de bestelling. De software markeert het verschil. Een medewerker beslist over betaling.',
      },
    ],
  },

  // 03 · Aanpak: de Automation Audit in drie kaarten (ADR-017)
  werkwijze: {
    name: 'Aanpak',
    title: 'Eerst een eerlijke diagnose',
    lead: 'Elk traject begint met een Automation Audit. In drie tot vier weken brengen we in kaart waar tijd verloren gaat en geven we per processtap een eerlijk oordeel. Daarna weet je wat automatiseren oplevert, en wat niet.',
    tiles: [
      {
        id: 'analyse',
        label: 'Analyse',
        title: 'Een brede analyse van je bedrijf',
        text: 'We beginnen bij de beslisser: wat wil je bereiken, en waar gaat het bedrijf naartoe? Daarna brengen we samen met het management en de mensen die het werk doen alle processen en systemen in kaart, uitzonderingen inbegrepen.',
      },
      {
        id: 'beoordeling',
        label: 'Beoordeling',
        title: 'Niet alles moet automatisch. En niet alles heeft AI nodig.',
        text: 'Per processtap wegen we tijd, foutgevoeligheid, afhankelijkheid, impact op de klant en automatiseerbaarheid. Daarna krijgt elke stap een van vier uitkomsten.',
      },
      {
        id: 'advies',
        label: 'Advies',
        title: 'Een plan dat je kunt uitvoeren',
        text: 'Je krijgt de kansen op volgorde van opbrengst, een quick win om mee te beginnen en een roadmap, gepresenteerd in een sessie van ongeveer een uur.',
      },
    ],
    // Labels van de oordelen; Business cases gebruikt ze in de badges.
    verdict: {
      labels: {
        rules: 'Automatiseren · zonder AI',
        ai: 'Automatiseren · met AI',
        wait: 'Eerst standaardiseren',
        no: 'Niet automatiseren',
      },
    },
  },

  // 04 · Aanbod (licht)
  aanbod: {
    name: 'Aanbod',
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
        example:
          'We volgen een order van aanvraag tot factuur. Je ziet waar handwerk en fouten ontstaan, welke koppeling het meeste oplevert en wat de uitvoering kost.',
      },
      {
        num: '02',
        kicker: 'Bouwen',
        title: 'Implementatie',
        text: 'We bouwen de beste kans uit de audit, testen hem en dragen hem over aan je team.',
        items: ['Plan, bouw en tests', 'Documentatie en overdracht', 'Garantieperiode na oplevering'],
        meta: 'Vaste scope · vaste prijs',
        example:
          'We koppelen de webshop aan het ordersysteem. Samen testen we nieuwe orders, wijzigingen en annuleringen. Daarna leert je team hoe het uitzonderingen opvangt.',
      },
      {
        num: '03',
        kicker: 'Onderhoud',
        title: 'Care & Development',
        text: 'We houden het draaiend en verbeteren het, maand na maand.',
        items: ['Monitoring en fixes', 'Kleine verbeteringen', 'Periodieke procescheck'],
        meta: 'Maandelijks abonnement',
        example:
          'Een leverancier verandert de opmaak van een orderbestand. We detecteren de afwijking, passen de koppeling aan en controleren of alle orders zijn verwerkt.',
      },
    ],
    note: 'Prijzen bespreken we in een eerste gesprek. Afhankelijk van je regio en sector is een deel van het advieswerk subsidiabel; we wijzen je de weg.',
    noteMobile: 'Prijzen bespreken we in een eerste gesprek.',
    cta: 'Vraag een audit aan',
  },

  // 05 · Business cases; volgorde en publicatie in src/data/cases.ts
  cases: {
    name: 'Business cases',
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

  // 06 · Over mij: persoonlijke sectie, bewust in de ik-vorm (ADR-017)
  overMij: {
    name: 'Over mij',
    title: 'Eén aanspreekpunt, van kaart tot code',
    personName: 'Sander Nales',
    role: 'Oprichter · procesautomatisering & AI',
    p1: 'Ik ben opgeleid als werktuigbouwkundige en software-engineer. Daardoor kijk ik eerst naar het proces op de werkvloer en pas daarna naar de software.',
    p2: 'Je hebt één aanspreekpunt: ik doe de audit, bouw de oplossing en onderhoud hem. Wat ik bouw, test en documenteer ik, zodat het blijft werken als ik de deur uit ben.',
    facts: [
      { label: 'Achtergrond', value: 'Werktuigbouwkunde' },
      { label: 'Studie', value: 'CSE · TU Delft' },
      { label: 'Werkwijze', value: 'Vaste prijs, vaste scope' },
    ],
    photoAlt: 'Sander Nales, oprichter van Forgeline Optimizations',
  },

  // 07 · Contact (formulierdeel licht)
  contact: {
    name: 'Contact',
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
