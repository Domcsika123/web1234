// Deutsche Version (gleiche Struktur wie content.hu / content.en)
export const de = {
    meta: {
        title: "AuraCode | Digitale Lösungen für Unternehmen",
        description: "Webdesign, Anzeigenbetreuung, Geschäftsautomatisierung und individuelle CRM-Entwicklung für KMU. Festpreise, klarer Ablauf, kostenlose Beratung.",
    },
    navbar: {
        links: [
            { key: "home", name: "Startseite", href: "/" },
            { key: "faq", name: "FAQ", href: "/gyik" },
            { key: "contact", name: "Kontakt", href: "/kapcsolat" },
        ],
        servicesLabel: "Leistungen",
        servicesAll: "Alle Leistungen",
        servicesAllDesc: "Überblick über alle vier Bereiche",
        cta: "Kostenlose Beratung",
        menuLabel: "Menü",
        languageLabel: "Sprache",
        langHu: "Ungarisch",
        langEn: "Englisch",
        langDe: "Deutsch",
    },
    hero: {
        headlineStart: "Digitale Lösungen für das",
        headlineAccent: "Wachstum deines Unternehmens",
        subtitle:
            "Website, Anzeigenbetreuung, Geschäftsautomatisierung und individuelle Software für kleine und mittlere Unternehmen. Ein Team, ein klarer Ablauf, Festpreise.",
        primaryCta: "Kostenlose Beratung",
        secondaryCta: "Unsere Leistungen",
    },
    approach: {
        tag: "02 // UNSER ANSATZ",
        headlineStart: "Die meisten digitalen Projekte werden fertig... und doch nie zu einem echten",
        headlineAccent: "Geschäftswerkzeug.",
        paragraphs: [
            "Schön, aber sie unterstützt die Kundengewinnung nicht gezielt.",
            "Modern, aber sie passt nicht zum täglichen Betrieb.",
        ],
        painPointsTitle: "Wir haben gesehen:",
        painPoints: [
            "digitale Lösungen, die nicht zum Betriebsablauf passen",
            "Projekte, bei denen die Ziele nicht klar waren",
            "Lösungen, die fertig wurden, aber keine Richtung für ihre Weiterentwicklung bekamen",
        ],
        strategyStart: "Deshalb haben wir uns entschieden,",
        strategyAccent: "mit strategischem Blick",
        strategyEnd: "zu arbeiten.",
        questionIntro: "Jede Zusammenarbeit beginnt mit einer einfachen Frage:",
        question: "WO HAKT ES GERADE IN DEINEM UNTERNEHMEN?",
        goals: [
            { label: "Website", question: "Kunden finden dich nicht?" },
            { label: "Anzeigen", question: "Anzeigen ohne Ergebnis?" },
            { label: "Automatisierung", question: "Zu viel Handarbeit?" },
            { label: "CRM", question: "Gehen Anfragen verloren?" },
        ],
        answerLine: "Die Antwort bestimmt, was und wie wir bauen.",
        weBuild: "Das bauen wir dafür",
        goalAnswers: [
            {
                title: "Eine Website, die Kunden bringt",
                points: [
                    "Schnell und mobilfreundlich",
                    "Klare Anfragemöglichkeit",
                    "Sofort-Info bei jeder Anfrage",
                ],
            },
            {
                title: "Werbung, die sich lohnt",
                points: [
                    "Gezielte Meta- und Google-Kampagnen",
                    "Creatives, die geklickt werden",
                    "Du siehst, was ein Kunde kostet",
                ],
            },
            {
                title: "Routinearbeit läuft von selbst",
                points: [
                    "Automatische Bestätigung und Erinnerung",
                    "Buchung und Rechnung ohne Handarbeit",
                    "Stunden pro Woche zurück",
                ],
            },
            {
                title: "Alle Kunden an einem Ort",
                points: [
                    "Übersichtliches Verkaufsboard",
                    "Erinnerung an jeden Rückruf",
                    "Auf euren Ablauf zugeschnitten",
                ],
            },
        ],
        partnerStart: "Wir denken nicht wie ein reiner Dienstleister.",
        partnerAccent: "Wir arbeiten als digitaler Partner",
        partnerEnd: ", von der strategischen Planung über die Umsetzung bis zur laufenden Weiterentwicklung.",
    },
    stats: {
        tag: "03 // WAS WIR GARANTIEREN",
        items: [
            { value: 30, suffix: "", label: "Tage Garantie", description: "auf jedes Projekt" },
            { value: 100, suffix: "%", label: "Mobilfreundlich", description: "auf jeder Bildschirmgröße" },
        ],
        tags: ["1-4 WOCHEN", "FESTPREIS", "KOSTENLOSE DEMO IN 24 STUNDEN"],
    },
    services: {
        tag: "04 // WEBSITE: DAS BEKOMMST DU",
        headlineStart: "Nicht nur eine Website, sondern ein funktionierendes",
        headlineAccent: "System zur Kundengewinnung",
        subtitle: "Mit allen wichtigen Elementen für einen erfolgreichen Online-Auftritt.",
        footnote: "All das ist in jedem Paket enthalten.",
        pricingLink: "Preise ansehen →",
        items: [
            {
                title: "Schnelle Umsetzung",
                description: "Kurze Durchlaufzeit, transparente Umsetzung.",
                detail: "1–4 Wochen",
            },
            {
                title: "SEO-Grundlagen inklusive",
                description: "Technisches SEO und blitzschnelles Laden.",
                detail: "Technisches SEO",
            },
            {
                title: "Fokus auf Conversion",
                description: "Jedes Element arbeitet für die Kundengewinnung.",
                detail: "CTA überall",
            },
            {
                title: "Sicherheit",
                description: "Umfassender Datenschutz.",
                detail: "SSL · DSGVO",
            },
            {
                title: "Wartung",
                description: "Unterstützung auch nach der Übergabe.",
                detail: "30 Tage Garantie",
            },
        ],
    },
    templates: {
        tag: "05 // WEBSITE-VORLAGEN",
        headlineStart: "Branchenvorlagen",
        headlineAccent: "zur Auswahl",
        subtitle: "Das sind nur Ausgangspunkte. Wir setzen jede individuelle Funktion und jedes Design um.",
        preview: "Live-Vorschau",
        backToTemplates: "Zurück zu den Vorlagen",
        domain: "auracode.hu",
        list: [
            {
                id: "gastro",
                title: "Restaurant",
                description: "Moderne Seite mit Fokus auf Tischreservierung.",
                previewRoute: "/preview/gastro",
                image:
                    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
            },
            {
                id: "fitness",
                title: "Fitnessstudio",
                description: "Landingpage rund um Mitgliedschaften und Kursplan.",
                previewRoute: "/preview/fitness",
                image:
                    "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=80",
            },
            {
                id: "law",
                title: "Anwaltskanzlei",
                description: "Vertrauensbildender Unternehmensauftritt.",
                previewRoute: "/preview/law",
                image:
                    "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=900&q=80",
            },
            {
                id: "barber",
                title: "Barbershop",
                description: "Vorlage optimiert für Terminbuchung.",
                previewRoute: "/preview/barber",
                image:
                    "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=900&q=80",
            },
            {
                id: "wedding",
                title: "Hochzeitsdekoration",
                description: "Mit Fokus auf Portfolio und Angebotsanfrage.",
                previewRoute: "/preview/wedding",
                image:
                    "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
            },
            {
                id: "beauty",
                title: "Kosmetikstudio",
                description: "Premium-Auftritt mit Online-Buchung.",
                previewRoute: "/preview/beauty",
                image:
                    "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=80",
            },
        ],
    },
    process: {
        tag: "03 // SO ARBEITEN WIR",
        headlineStart: "Ein transparenter, schneller,",
        headlineAccent: "planbarer Ablauf",
        subtitle: "Du weißt immer, wo wir stehen",
        steps: [
            {
                number: "01",
                title: "Bedarfsanalyse",
                description: "Ziele, aktuelle Abläufe und Möglichkeiten besprechen.",
            },
            {
                number: "02",
                title: "Planung",
                description: "Lösungsplan und detailliertes Angebot.",
            },
            {
                number: "03",
                title: "Umsetzung",
                description: "Entwicklung, Einrichtung und Tests.",
            },
            {
                number: "04",
                title: "Übergabe & Livegang",
                description: "Livegang, Konfiguration und Einweisung.",
            },
            {
                number: "05",
                title: "Betreuung",
                description: "Messung, Feinschliff und laufende Weiterentwicklung.",
            },
        ],
    },
    pricing: {
        tag: "07 // WEBSITE-PREISE",
        headlineStart: "Transparente Preise,",
        headlineAccent: "ohne versteckte Kosten",
        subtitle: "Wähle das Paket, das zu deinem Unternehmen passt. Alle Preise sind Endpreise.",
        priceNote: "Endpreis",
        includesLabel: "Enthalten",
        excludesLabel: "Nicht enthalten (Aufpreis)",
        popular: "Am beliebtesten",
        cta: "Angebot anfordern",
        customStart: "Du hast einen individuellen Bedarf?",
        customLink: "Fordere ein persönliches Angebot an.",
        vatNote: "Die Preise sind Endpreise und enthalten keine Mehrwertsteuer, da wir als umsatzsteuerbefreites Kleinunternehmen abrechnen.",
        discountLabel: "20% Rabatt",
        insteadLabel: "statt",
        bonus: { lead: "Geschenk:", text: "Zu jeder Website auf Wunsch ein kostenloses Buchungssystem", oldPrice: "39 990 HUF", insteadLabel: "statt", price: "für 0 HUF" },
        plans: [
            {
                name: "Landingpage",
                subtitle: "Zur Präsentation eines Produkts oder einer Leistung",
                price: "ab 119 990 HUF",
                oldPrice: "149 990 HUF",
                includes: ["1 Seite", "Responsives Design", "Kontaktformular", "SEO-Grundeinrichtung", "Einrichtung von Domain und Hosting", "30 Tage Garantie"],
                excludes: ["Texterstellung", "Fotografie"],
            },
            {
                name: "Firmenwebsite",
                subtitle: "Unternehmensauftritt mit mehreren Unterseiten",
                price: "ab 159 990 HUF",
                oldPrice: "199 990 HUF",
                featured: true,
                includes: ["4-6 Unterseiten (Start, Leistungen, Über uns, Referenzen, Kontakt)", "Responsives Design", "SEO-Grundlagen", "Kontaktformular", "Einrichtung von Domain und Hosting", "30 Tage Garantie"],
                excludes: ["Texterstellung", "Fotografie"],
            },
            {
                name: "Webshop",
                subtitle: "Online verkaufen, unbegrenzte Produktanzahl",
                price: "ab 199 990 HUF",
                oldPrice: "249 990 HUF",
                includes: ["Unbegrenzte Produktanzahl", "Warenkorb und Zahlungsintegration", "Responsives Design", "SEO-Grundlagen", "Einrichtung von Domain und Hosting", "30 Tage Garantie"],
                excludes: ["Produktfotografie", "Produktbeschreibungen", "Individuelle Versandintegration"],
            },
        ],
    },
    // Screen copy for the sticky device scenes (website service, problem block)
    machineDemo: {
        brand: "Muster Friseur",
        modern: {
            nav: [
                "Leistungen",
                "Preise",
                "Kontakt"
            ],
            title: "Eine Frisur, die zu dir passt",
            subtitle: "Damen-, Herren- und Kinderhaarschnitte in Budapest.",
            cta: "Termin buchen",
            cards: [
                {
                    title: "Leistungen",
                    text: "Schnitt, Farbe, Styling"
                },
                {
                    title: "Preisliste",
                    text: "Transparente Preise online"
                },
                {
                    title: "Kontakt",
                    text: "Schreib oder ruf uns an"
                }
            ]
        },
        search: {
            query: "friseur budapest",
            results: [
                {
                    title: "Erster Muster Salon – Schnitt und Farbe",
                    url: "erstermuster.example",
                    text: "Haarschnitt, Färben und Styling in der Innenstadt."
                },
                {
                    title: "Zweiter Muster Friseur – Damen und Herren",
                    url: "zweitermuster.example",
                    text: "Damen- und Herrenhaarschnitte mit Termin."
                },
                {
                    title: "Dritter Muster Barbier – Herrenschnitt",
                    url: "drittermuster.example",
                    text: "Klassische Herrenschnitte und Bartpflege."
                },
                {
                    title: "Vierter Muster Studio – Haarfarbe",
                    url: "viertermuster.example",
                    text: "Färben, Strähnen und Haarpflege."
                }
            ],
            ours: {
                title: "Muster Friseur – Eine Frisur, die zu dir passt",
                url: "musterfriseur.example",
                text: "Damen-, Herren- und Kinderhaarschnitte in Budapest. Online buchen."
            }
        },
        inquiry: {
            cta: "Termin buchen",
            formTitle: "Terminbuchung",
            name: "Name",
            phone: "Telefonnummer",
            service: "Leistung",
            serviceValue: "Damenhaarschnitt",
            time: "Termin",
            timeValue: "Dienstag, 10:00",
            send: "Buchen",
            notifyTitle: "Neue Terminbuchung eingegangen",
            notifyText: "Website · gerade eben"
        },
        pricing: {
            plan: "Landingpage",
            price: "ab 119 990 HUF",
            oldPrice: "149 990 HUF",
            duration: "1–4 Wochen",
            demo: "Kostenlose Demo in 24 Stunden",
            timelineTitle: "Zeitplan",
            steps: [
                "Woche 1: Planung",
                "Woche 2: Entwicklung",
                "Übergabe"
            ]
        }
    },
    faq: {
        tag: "HÄUFIGE FRAGEN",
        pageTitle: "FAQ – häufige Fragen | AuraCode",
        pageDescription: "Häufige Fragen zu Webdesign, Preisen, Fristen und Betreuung. Findest du keine Antwort, schreib uns – wir antworten innerhalb von 24 Stunden.",
        headlineStart: "Alles, was du",
        headlineAccent: "wissen musst",
        subtitle: "Websiteerstellung einfach erklärt",
        items: [
            {
                question: "Wie lange dauert die Umsetzung?",
                answer: "Projekte sind je nach Umfang in der Regel in 1-4 Wochen fertig.",
            },
            {
                question: "Was wird es kosten?",
                answer: "Wir arbeiten mit Festpreisen, es gibt also keine Überraschungen.",
            },
            {
                question: "Muss ich Domain und Hosting selbst besorgen?",
                answer: "Nicht unbedingt. Wir helfen auch bei der Einrichtung.",
            },
            {
                question: "Übernehmt ihr auch die Texterstellung?",
                answer: "Ja, auf Wunsch helfen wir auch bei der Erstellung der Inhalte.",
            },
            {
                question: "Werde ich bei Google gefunden?",
                answer: "Jede Website übergeben wir mit SEO-Grundeinstellungen.",
            },
            {
                question: "Erreiche ich euch auch nach der Übergabe?",
                answer: "Ja, es gibt 30 Tage Garantie und auf Wunsch weitere Betreuung.",
            },
        ],
        missingAnswer: "Deine Frage war nicht dabei?",
        contactLink: "Schreib uns, wir antworten!",
    },
    contact: {
        tag: "04 // LASS UNS STARTEN",
        headlineStart: "Fordere ein",
        headlineAccent: "individuelles Angebot an",
        subtitle: "Erzähl uns, was du erreichen willst, und wir schlagen eine Lösung vor.",
        title: "Schreib uns",
        lead: "Unverbindliche Angebotsanfrage.",
        infoLabels: ["E-MAIL", "TELEFON", "STANDORT"],
        location: "Budapest, Ungarn",
        imageAlt: "Nachrichtenverlauf mit einem Kunden: kostenlose Demo-Seite morgen, Antwort innerhalb von 24 Stunden",
        form: {
            name: "NAME *",
            email: "E-MAIL *",
            phone: "TELEFON",
            message: "PROJEKTBESCHREIBUNG *",
            servicesLabel: "WELCHE LEISTUNG INTERESSIERT DICH?",
            servicesOptions: [
                { value: "weboldal-keszites", label: "Website / Webshop" },
                { value: "hirdeteskezeles", label: "Anzeigenbetreuung" },
                { value: "automatizacio", label: "Automatisierung" },
                { value: "egyedi-szoftver-crm", label: "Individuelle Software / CRM" },
                { value: "nem-tudom", label: "Weiß ich noch nicht" },
            ],
            namePlaceholder: "Dein vollständiger Name",
            emailPlaceholder: "email@beispiel.de",
            phonePlaceholder: "+36 XX XXX XXXX",
            messagePlaceholder: "Erzähl uns von deinem Projekt...",
            privacyPrefix: "Ich akzeptiere die",
            privacyLink: "Datenschutzerklärung",
            privacyMiddle: "und die",
            termsLink: "AGB",
            privacySuffix: ".",
            send: "Senden",
            sending: "Wird gesendet...",
            sent: "Gesendet!",
        },
    },
    footer: {
        description:
            "Digitale Lösungen für kleine und mittlere Unternehmen: Website, Anzeigenbetreuung, Automatisierung und individuelle Software. Wir arbeiten als digitaler Partner von der Planung bis zur laufenden Weiterentwicklung.",
        tags: ["30 Tage Garantie", "Festpreise", "Ungarisches Team"],
        columns: [
            {
                title: "Navigation",
                links: [
                    { name: "Startseite", href: "/" },
                    { name: "Vorlagen", href: "/weboldal-keszites#templates" },
                    { name: "FAQ", href: "/gyik" },
                    { name: "Kontakt", href: "/kapcsolat" },
                ],
            },
            {
                title: "Leistungen",
                links: [
                    { name: "Webdesign", href: "/weboldal-keszites" },
                    { name: "Anzeigenbetreuung", href: "/hirdeteskezeles" },
                    { name: "Automatisierung", href: "/automatizacio" },
                    { name: "Individuelle Software & CRM", href: "/egyedi-szoftver-crm" },
                ],
            },
        ],
        copyright: "Alle Rechte vorbehalten.",
        privacy: "Datenschutz",
        terms: "AGB",
        cookieSettings: "Cookie-Einstellungen",
    },
    consent: {
        title: "Cookies und Statistik",
        text: "Cookies, die für den Betrieb der Seite nötig sind, verwenden wir immer. Wenn du zustimmst, erfassen wir außerdem anonyme Statistiken (PostHog), um zu sehen, was auf der Seite gut funktioniert. Du kannst das jederzeit ändern.",
        privacy: "Datenschutzerklärung",
        accept: "Akzeptieren",
        reject: "Ablehnen",
        settings: "Einstellungen",
        save: "Speichern",
        back: "Zurück",
        necessaryTitle: "Notwendige Cookies",
        necessaryText: "Sie merken sich deine Sprache und diese Entscheidung. Ohne sie würde die Seite nicht richtig funktionieren.",
        alwaysOn: "Immer aktiv",
        analyticsTitle: "Statistik (PostHog)",
        analyticsText: "Anonyme Nutzungsstatistik und Sitzungsaufzeichnung (ohne den Inhalt von Formularfeldern), damit wir sehen, was gut funktioniert.",
    },
};
