export const content = {
    hu: {
        meta: {
            title: "AuraCode | Weboldal Készítés Vállalkozásoknak",
        },
        navbar: {
            links: [
                { key: "services", name: "Szolgáltatások", href: "#services" },
                { key: "templates", name: "Sablonok", href: "#templates" },
                { key: "process", name: "Folyamat", href: "#process" },
                { key: "faq", name: "GYIK", href: "/gyik" },
            ],
            cta: "Ingyenes konzultáció",
            languageLabel: "Nyelv",
            langHu: "Magyar",
            langEn: "Angol",
        },
        hero: {
            headlineStart: "Professzionális weboldal",
            headlineAccent: "vállalkozásod növekedéséhez",
            subtitle:
                "Prémium weboldalak kis- és középvállalkozások részére. Modern, SEO-optimalizált honlapok 1-4 hét alatt, fix áron.",
            primaryCta: "Ingyenes konzultáció",
            secondaryCta: "Szolgáltatások megtekintése",
        },
        approach: {
            tag: "01 // A SZEMLÉLETÜNK",
            headlineStart: "A legtöbb weboldal elkészül... majd nem válik valódi",
            headlineAccent: "üzleti eszközzé.",
            paragraphs: [
                "Szép, de nem támogatja tudatosan az ügyfélszerzést.",
                "Modern, viszont nem felhasználóbarát.",
            ],
            painPointsTitle: "Mi is láttunk:",
            painPoints: [
                "digitális megoldásokat, amelyek nem illeszkednek a működéshez",
                "projekteket, ahol a célok nem voltak egyértelműek",
                "oldalakat, amelyek elkészültek, de nem kaptak irányt a fejlődéshez",
            ],
            strategyStart: "Ezért döntöttünk úgy, hogy",
            strategyAccent: "stratégiai szemlélettel",
            strategyEnd: "dolgozunk.",
            questionIntro: "Minden együttműködést egy egyszerű kérdéssel kezdünk:",
            question: "MIT SZERETNÉL ELÉRNI A DIGITÁLIS JELENLÉTEDDEL?",
            goals: [
                "Több megkeresést?",
                "Hatékonyabb értékesítést?",
                "Kevesebb manuális adminisztrációt?",
            ],
            answerLine: "A válasz határozza meg, mit és hogyan építünk.",
            weBuild: "Ezt építjük hozzá",
            goalAnswers: [
                {
                    title: "Oldal, ami megkeresést hoz",
                    points: [
                        "Egyértelmű ajánlatkérő és kapcsolati pontok minden szekcióban",
                        "Gyors betöltés, hogy senki ne lépjen le várakozás miatt",
                        "Bizalomépítő elemek: garancia, folyamat, válaszidő",
                    ],
                },
                {
                    title: "Értékesítést támogató felület",
                    points: [
                        "Átlátható termék- és szolgáltatásbemutatás",
                        "Egyszerű vásárlási vagy foglalási útvonal",
                        "Mérés, hogy lásd, mi működik és mi nem",
                    ],
                },
                {
                    title: "Automatizált, időt spóroló rendszer",
                    points: [
                        "Online időpontfoglalás telefonálgatás helyett",
                        "Automatikus visszaigazolások és értesítések",
                        "Kevesebb kézi adminisztráció a mindennapokban",
                    ],
                },
            ],
            partnerStart: "Nem klasszikus webfejlesztőként gondolkodunk.",
            partnerAccent: "Digitális partnerként dolgozunk",
            partnerEnd: ", a stratégiai tervezéstől a megvalósításon át a folyamatos fejlesztésig.",
        },
        stats: {
            tag: "02 // AMIT GARANTÁLUNK",
            items: [
                { value: 30, suffix: "", label: "Nap Garancia", description: "minden projektre" },
                { value: 100, suffix: "%", label: "Mobilbarát", description: "minden képernyőméreten" },
            ],
            tags: ["1-4 HÉT", "FIX ÁR", "EREDMÉNYGARANCIA"],
        },
        services: {
            tag: "03 // AMIT KAPSZ TŐLÜNK",
            headlineStart: "Nem csak egy weboldalt, hanem egy működő",
            headlineAccent: "ügyfélszerző rendszert",
            subtitle: "Minden fontos elemmel, ami a sikeres online jelenléthez kell.",
            footnote: "Mindez minden csomag része.",
            pricingLink: "Nézd meg az árakat →",
            items: [
                {
                    title: "Gyors kivitelezés",
                    description: "Rövid átfutás, transzparens kivitelezés.",
                    detail: "1–4 hét",
                },
                {
                    title: "SEO-alapok beépítve",
                    description: "Technikai SEO és villámgyors betöltés.",
                    detail: "Technikai SEO",
                },
                {
                    title: "Konverzió-fókusz",
                    description: "Minden elem az ügyfélszerzésért dolgozik.",
                    detail: "CTA mindenhol",
                },
                {
                    title: "Biztonság",
                    description: "Teljes körű adatvédelem.",
                    detail: "SSL · GDPR",
                },
                {
                    title: "Karbantartás",
                    description: "Támogatás az átadás után is.",
                    detail: "30 nap garancia",
                },
            ],
        },
        templates: {
            tag: "04 // WEBOLDAL SABLONOK",
            headlineStart: "Választható",
            headlineAccent: "iparági sablonok",
            subtitle: "Ezek csak kiindulópontok. Bármilyen egyedi funkciót vagy designt megvalósítunk.",
            preview: "Élő előnézet",
            backToTemplates: "Vissza a sablonokhoz",
            domain: "auracode.hu",
            list: [
                {
                    id: "gastro",
                    title: "Étterem",
                    description: "Modern asztalfoglalás fókuszú oldal.",
                    previewRoute: "/preview/gastro",
                    image:
                        "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
                },
                {
                    id: "fitness",
                    title: "Konditerem",
                    description: "Bérlet- és órarendközpontú landing oldal.",
                    previewRoute: "/preview/fitness",
                    image:
                        "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=80",
                },
                {
                    id: "law",
                    title: "Ügyvédi iroda",
                    description: "Bizalmat építő vállalati megjelenés.",
                    previewRoute: "/preview/law",
                    image:
                        "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=900&q=80",
                },
                {
                    id: "barber",
                    title: "Borbélyszalon",
                    description: "Időpontfoglalásra optimalizált sablon.",
                    previewRoute: "/preview/barber",
                    image:
                        "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=900&q=80",
                },
                {
                    id: "wedding",
                    title: "Esküvői dekoráció",
                    description: "Portfólió- és ajánlatkérés-központú.",
                    previewRoute: "/preview/wedding",
                    image:
                        "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
                },
                {
                    id: "beauty",
                    title: "Szépségszalon",
                    description: "Prémium megjelenés online foglalással.",
                    previewRoute: "/preview/beauty",
                    image:
                        "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=80",
                },
            ],
        },
        process: {
            tag: "05 // HOGYAN DOLGOZUNK",
            headlineStart: "Átlátható, gyors,",
            headlineAccent: "kiszámítható folyamat",
            subtitle: "Mindig tudod, hol tartunk",
            steps: [
                {
                    number: "01",
                    title: "Brief & Igényfelmérés",
                    description: "Célok és versenytársak átbeszélése.",
                },
                {
                    number: "02",
                    title: "Tervezés & Wireframe",
                    description: "Struktúra és vizuális terv.",
                },
                {
                    number: "03",
                    title: "Fejlesztés",
                    description: "Modern technológia, biztonságos, skálázható.",
                },
                {
                    number: "04",
                    title: "Átadás & Élesítés",
                    description: "Technikai beállítások és betanítás.",
                },
                {
                    number: "05",
                    title: "Támogatás",
                    description: "30 nap garancia és karbantartás.",
                },
            ],
        },
        pricing: {
            tag: "06 // ÁRAZÁS",
            headlineStart: "Átlátható árak,",
            headlineAccent: "rejtett költségek nélkül",
            subtitle: "Válaszd ki a vállalkozásodhoz illő csomagot. Minden ár bruttó végösszeg.",
            priceNote: "bruttó végösszeg",
            includesLabel: "Tartalmazza",
            excludesLabel: "Nem tartalmazza (külön felár)",
            popular: "Legnépszerűbb",
            cta: "Ajánlatot kérek",
            customStart: "Egyedi igényed van?",
            customLink: "Kérj személyre szabott ajánlatot.",
            vatNote: "Az árak végösszegek, nem tartalmaznak ÁFA-t, mivel alanyi adómentes vállalkozásként számlázunk.",
            plans: [
                {
                    name: "Landing page",
                    subtitle: "1 termék vagy szolgáltatás bemutatására",
                    price: "149 990 Ft-tól",
                    includes: ["1 oldal", "Reszponzív dizájn", "Kapcsolatűrlap", "Alap SEO beállítás", "Domain és tárhely beüzemelés", "30 nap garancia"],
                    excludes: ["Tartalomírás", "Fotózás"],
                },
                {
                    name: "Céges weboldal",
                    subtitle: "Bemutatkozó oldal több aloldallal",
                    price: "199 990 Ft-tól",
                    featured: true,
                    includes: ["4-6 aloldal (kezdőlap, szolgáltatások, rólunk, referenciák, kapcsolat)", "Reszponzív dizájn", "SEO alapok", "Kapcsolatűrlap", "Domain és tárhely beüzemelés", "30 nap garancia"],
                    excludes: ["Tartalomírás", "Fotózás"],
                },
                {
                    name: "Webshop",
                    subtitle: "Online értékesítés, korlátlan termékkel",
                    price: "299 990 Ft-tól",
                    includes: ["Korlátlan termékszám", "Kosár és fizetési integráció", "Reszponzív dizájn", "Alap SEO", "Domain és tárhely beüzemelés", "30 nap garancia"],
                    excludes: ["Termékfotózás", "Termékleírások", "Egyedi szállítási integráció"],
                },
            ],
        },
        faq: {
            tag: "GYAKORI KÉRDÉSEK",
            pageTitle: "GYIK | AuraCode",
            headlineStart: "Minden, amit",
            headlineAccent: "tudnod kell",
            subtitle: "Az oldalkészítésről egyszerűen",
            items: [
                {
                    question: "Mennyi idő alatt készül el?",
                    answer: "A projektek általában 1-4 hét alatt készülnek el a komplexitástól függően.",
                },
                {
                    question: "Mennyibe fog kerülni?",
                    answer: "Fix áras rendszerben dolgozunk, így nem érhetnek meglepetések.",
                },
                {
                    question: "Nekem kell biztosítani a domaint és a tárhelyet?",
                    answer: "Nem feltétlenül. Segítünk a beállításokban is.",
                },
                {
                    question: "Szövegírást vállaltok?",
                    answer: "Igen, igény esetén segítünk a tartalom elkészítésében is.",
                },
                {
                    question: "Megtalálnak majd a Google-ben?",
                    answer: "Minden oldalt alap SEO beállításokkal adunk át.",
                },
                {
                    question: "Elérlek titeket átadás után is?",
                    answer: "Igen, 30 napos garancia és további támogatás is elérhető.",
                },
            ],
            missingAnswer: "Nem találtad meg a választ a kérdésedre?",
            contactLink: "Írj nekünk és válaszolunk!",
        },
        contact: {
            tag: "07 // KEZDJÜK EL",
            headlineStart: "Kérj",
            headlineAccent: "egyedi ajánlatot",
            subtitle: "Építsünk egy olyan oldalt, ami valóban a te cégedet képviseli.",
            title: "Írj nekünk",
            lead: "Ajánlatkérés kötelezettségek nélkül.",
            infoLabels: ["EMAIL", "TELEFON", "HELYSZÍN"],
            location: "Budapest, Magyarország",
            trust: ["Nincs kötelezettség", "24 órán belül válaszolunk"],
            form: {
                name: "NÉV *",
                email: "EMAIL *",
                phone: "TELEFON",
                message: "PROJEKT LEÍRÁSA *",
                namePlaceholder: "Teljes neved",
                emailPlaceholder: "email@pelda.hu",
                phonePlaceholder: "+36 XX XXX XXXX",
                messagePlaceholder: "Mesélj a projektedről...",
                privacyPrefix: "Elfogadom az",
                privacyLink: "adatvédelmi nyilatkozatot",
                privacyMiddle: "és az",
                termsLink: "ÁSZF-et",
                privacySuffix: ".",
                send: "Küldés",
                sending: "Küldés...",
                sent: "Elküldve!",
            },
        },
        footer: {
            description:
                "Prémium weboldalak kis- és középvállalkozások részére. Digitális partnerként dolgozunk a stratégiai tervezéstől a megvalósításon át a folyamatos fejlesztésig.",
            tags: ["30 nap garancia", "Fix árak", "Magyar csapat"],
            columns: [
                {
                    title: "Navigáció",
                    links: [
                        { name: "Szolgáltatások", href: "/#services" },
                        { name: "Folyamat", href: "/#process" },
                        { name: "GYIK", href: "/gyik" },
                        { name: "Kapcsolat", href: "/#contact" },
                    ],
                },
                {
                    title: "Szolgáltatások",
                    links: [
                        { name: "Weboldal készítés", href: "/#services" },
                        { name: "Webshop fejlesztés", href: "/#services" },
                        { name: "SEO", href: "/#services" },
                        { name: "Karbantartás", href: "/#services" },
                    ],
                },
            ],
            copyright: "Minden jog fenntartva.",
            privacy: "Adatvédelem",
            terms: "ÁSZF",
        },
    },

    // ANGOL VERZIO
    // ANGOL VERZIO
    // ANGOL VERZIO
    // ANGOL VERZIO



    en: {
        meta: {
            title: "AuraCode | Website Creation for Businesses",
        },
        navbar: {
            links: [
                { key: "services", name: "Services", href: "#services" },
                { key: "templates", name: "Templates", href: "#templates" },
                { key: "process", name: "Process", href: "#process" },
                { key: "faq", name: "FAQ", href: "/gyik" },
            ],
            cta: "Free consultation",
            languageLabel: "Language",
            langHu: "Hungarian",
            langEn: "English",
        },
        hero: {
            headlineStart: "Professional website for your",
            headlineAccent: "business's growth",
            subtitle:
                "Premium websites for small and medium-sized businesses. Modern, SEO-optimized websites in 1-4 weeks, at a fixed price.",
            primaryCta: "Free consultation",
            secondaryCta: "View services",
        },
        approach: {
            tag: "01 // OUR APPROACH",
            headlineStart: "Most websites get built... then fail to become a real",
            headlineAccent: "business tool.",
            paragraphs: [
                "Its pretty, but it does not consciously support customer acquisition.",
                "Its modern, but not user-friendly.",
            ],
            painPointsTitle: "We have also seen:",
            painPoints: [
                "digital solutions that do not fit real operations",
                "projects where goals were never truly clear",
                "sites that got delivered but had no growth direction",
            ],
            strategyStart: "That is why we decided to work with a",
            strategyAccent: "strategic approach",
            strategyEnd: ".",
            questionIntro: "We start every collaboration with one simple question:",
            question: "WHAT DO YOU WANT TO ACHIEVE WITH YOUR DIGITAL PRESENCE?",
            goals: [
                "More inquiries?",
                "More efficient sales?",
                "Less manual administration?",
            ],
            answerLine: "The answer defines what we build and how we build it.",
            weBuild: "What we build for it",
            goalAnswers: [
                {
                    title: "A site that generates inquiries",
                    points: [
                        "Clear quote-request and contact points in every section",
                        "Fast loading, so nobody leaves while waiting",
                        "Trust-building elements: guarantee, process, response time",
                    ],
                },
                {
                    title: "A sales-supporting experience",
                    points: [
                        "Clear presentation of products and services",
                        "A simple purchase or booking path",
                        "Tracking, so you see what works and what does not",
                    ],
                },
                {
                    title: "An automated, time-saving system",
                    points: [
                        "Online booking instead of phone calls",
                        "Automatic confirmations and notifications",
                        "Less manual admin in your day-to-day",
                    ],
                },
            ],
            partnerStart: "We do not think like classic web developers.",
            partnerAccent: "We work as digital partners",
            partnerEnd: ", from strategic planning through delivery to continuous improvement.",
        },
        stats: {
            tag: "02 // WHAT WE GUARANTEE",
            items: [
                { value: 30, suffix: "", label: "Day Guarantee", description: "for every project" },
                { value: 100, suffix: "%", label: "Mobile-Friendly", description: "on every screen size" },
            ],
            tags: ["1-4 WEEKS", "FIXED PRICE", "RESULT GUARANTEE"],
        },
        services: {
            tag: "03 // WHAT YOU GET FROM US",
            headlineStart: "Not just a website, but a working",
            headlineAccent: "customer acquisition system",
            subtitle: "With every key element required for successful online growth.",
            footnote: "All of this comes with every package.",
            pricingLink: "See the prices →",
            items: [
                {
                    title: "Fast execution",
                    description: "Short turnaround, transparent implementation.",
                    detail: "1–4 weeks",
                },
                {
                    title: "SEO basics included",
                    description: "Technical SEO and lightning-fast loading.",
                    detail: "Technical SEO",
                },
                {
                    title: "Conversion focus",
                    description: "Every element is built for customer acquisition.",
                    detail: "CTA everywhere",
                },
                {
                    title: "Security",
                    description: "Full-scale data protection.",
                    detail: "SSL · GDPR",
                },
                {
                    title: "Maintenance",
                    description: "Support even after delivery.",
                    detail: "30-day guarantee",
                },
            ],
        },
        templates: {
            tag: "04 // WEBSITE TEMPLATES",
            headlineStart: "Selectable",
            headlineAccent: "industry templates",
            subtitle: "These are starting points only. We can implement fully custom features and design.",
            preview: "Live preview",
            backToTemplates: "Back to templates",
            domain: "auracode.hu",
            list: [
                {
                    id: "gastro",
                    title: "Restaurant",
                    description: "Modern page focused on table reservations.",
                    previewRoute: "/preview/gastro",
                    image:
                        "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
                },
                {
                    id: "fitness",
                    title: "Gym",
                    description: "Pass and schedule-centered landing page.",
                    previewRoute: "/preview/fitness",
                    image:
                        "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=80",
                },
                {
                    id: "law",
                    title: "Law Office",
                    description: "Trust-building corporate appearance.",
                    previewRoute: "/preview/law",
                    image:
                        "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=900&q=80",
                },
                {
                    id: "barber",
                    title: "Barber Shop",
                    description: "Template optimized for appointment booking.",
                    previewRoute: "/preview/barber",
                    image:
                        "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=900&q=80",
                },
                {
                    id: "wedding",
                    title: "Wedding Decoration",
                    description: "Portfolio and inquiry-centered structure.",
                    previewRoute: "/preview/wedding",
                    image:
                        "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
                },
                {
                    id: "beauty",
                    title: "Beauty Salon",
                    description: "Premium look with online booking.",
                    previewRoute: "/preview/beauty",
                    image:
                        "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=80",
                },
            ],
        },
        process: {
            tag: "05 // HOW WE WORK",
            headlineStart: "Transparent, fast,",
            headlineAccent: "predictable process",
            subtitle: "You always know where we are in the process",
            steps: [
                {
                    number: "01",
                    title: "Brief & Needs Assessment",
                    description: "Discussing goals and competitors.",
                },
                {
                    number: "02",
                    title: "Design & Wireframe",
                    description: "Structure and visual concept.",
                },
                {
                    number: "03",
                    title: "Development",
                    description: "Modern technology, secure and scalable.",
                },
                {
                    number: "04",
                    title: "Delivery & Launch",
                    description: "Technical setup and training.",
                },
                {
                    number: "05",
                    title: "Support",
                    description: "30-day guarantee and maintenance.",
                },
            ],
        },
        pricing: {
            tag: "06 // PRICING",
            headlineStart: "Transparent prices,",
            headlineAccent: "no hidden costs",
            subtitle: "Pick the package that fits your business. Every price is a final gross amount.",
            priceNote: "final gross amount",
            includesLabel: "Included",
            excludesLabel: "Not included (extra charge)",
            popular: "Most popular",
            cta: "Request a quote",
            customStart: "Have a custom need?",
            customLink: "Ask for a tailored quote.",
            vatNote: "Prices are final amounts and include no VAT, as we invoice as a VAT-exempt sole trader.",
            plans: [
                {
                    name: "Landing page",
                    subtitle: "To present 1 product or service",
                    price: "from 149 990 HUF",
                    includes: ["1 page", "Responsive design", "Contact form", "Basic SEO setup", "Domain and hosting setup", "30-day guarantee"],
                    excludes: ["Copywriting", "Photography"],
                },
                {
                    name: "Business website",
                    subtitle: "Company site with several subpages",
                    price: "from 199 990 HUF",
                    featured: true,
                    includes: ["4-6 subpages (home, services, about, references, contact)", "Responsive design", "SEO basics", "Contact form", "Domain and hosting setup", "30-day guarantee"],
                    excludes: ["Copywriting", "Photography"],
                },
                {
                    name: "Webshop",
                    subtitle: "Sell online with unlimited products",
                    price: "from 299 990 HUF",
                    includes: ["Unlimited products", "Cart and payment integration", "Responsive design", "Basic SEO", "Domain and hosting setup", "30-day guarantee"],
                    excludes: ["Product photography", "Product descriptions", "Custom shipping integration"],
                },
            ],
        },
        faq: {
            tag: "FREQUENTLY ASKED QUESTIONS",
            pageTitle: "FAQ | AuraCode",
            headlineStart: "Everything you",
            headlineAccent: "need to know",
            subtitle: "Website creation made simple",
            items: [
                {
                    question: "How long does it take to complete?",
                    answer: "Projects are usually completed in 1-4 weeks depending on complexity.",
                },
                {
                    question: "How much will it cost?",
                    answer: "We work with fixed pricing, so there are no surprises.",
                },
                {
                    question: "Do I need to provide the domain and hosting?",
                    answer: "Not necessarily. We can also help with setup and recommendations.",
                },
                {
                    question: "Do you offer copywriting?",
                    answer: "Yes, we can support content creation and optimization as needed.",
                },
                {
                    question: "Will I be found on Google?",
                    answer: "Every website includes foundational SEO settings.",
                },
                {
                    question: "Can I reach you after delivery?",
                    answer: "Yes, we provide a 30-day guarantee and optional ongoing support.",
                },
            ],
            missingAnswer: "Did not find your question?",
            contactLink: "Contact us and we will answer.",
        },
        contact: {
            tag: "07 // LET'S GET STARTED",
            headlineStart: "Request a",
            headlineAccent: "custom quote",
            subtitle: "Lets build a website that truly represents your business.",
            title: "Get in touch",
            lead: "Request a quote without obligations.",
            infoLabels: ["EMAIL", "PHONE", "LOCATION"],
            location: "Budapest, Hungary",
            trust: ["No obligations", "We reply within 24 hours"],
            form: {
                name: "NAME *",
                email: "EMAIL *",
                phone: "PHONE",
                message: "PROJECT DESCRIPTION *",
                namePlaceholder: "Your full name",
                emailPlaceholder: "email@example.com",
                phonePlaceholder: "+36 XX XXX XXXX",
                messagePlaceholder: "Tell us about your project...",
                privacyPrefix: "I accept the",
                privacyLink: "Privacy Policy",
                privacyMiddle: "and the",
                termsLink: "T&C",
                privacySuffix: ".",
                send: "Send",
                sending: "Sending...",
                sent: "Sent!",
            },
        },
        footer: {
            description:
                "Premium websites for small and medium-sized businesses. We work as a digital partner from strategy to implementation and continuous growth.",
            tags: ["30-day guarantee", "Fixed pricing", "Hungarian team"],
            columns: [
                {
                    title: "Navigation",
                    links: [
                        { name: "Services", href: "/#services" },
                        { name: "Process", href: "/#process" },
                        { name: "FAQ", href: "/gyik" },
                        { name: "Contact", href: "/#contact" },
                    ],
                },
                {
                    title: "Services",
                    links: [
                        { name: "Website creation", href: "/#services" },
                        { name: "Webshop development", href: "/#services" },
                        { name: "SEO", href: "/#services" },
                        { name: "Maintenance", href: "/#services" },
                    ],
                },
            ],
            copyright: "All rights reserved.",
            privacy: "Privacy",
            terms: "T&C",
        },
    },
};
