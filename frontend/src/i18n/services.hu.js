// Szolgáltatási aloldalak szövegei (magyar). A szerkezet minden nyelven azonos.
// Ne kerüljön ide kitalált referencia, ügyfélszám vagy statisztika.
export const servicesHu = {
    ui: {
        home: "Főoldal",
        services: "Szolgáltatások",
        breadcrumbLabel: "Morzsamenü",
        problem: "Probléma",
        solution: "Megoldás",
        details: "Részletek",
        offerLabel: "AZ AJÁNLATUNK",
        orCall: "Vagy hívj minket:",
        overview: {
            tag: "01 // SZOLGÁLTATÁSAINK",
            headlineStart: "Négy terület,",
            headlineAccent: "egy csapat",
            subtitle: "Weboldaltól a hirdetésen és az automatizáción át az egyedi szoftverig: mindent egy kézből, átlátható folyamattal.",
            all: "Összes szolgáltatás",
        },
        servicesPage: {
            meta: {
                title: "Szolgáltatásaink: weboldal, hirdetés, CRM | AuraCode",
                description: "Weboldal készítés, hirdetéskezelés, üzleti automatizáció és egyedi szoftver kkv-knak, egy csapattól. Nézd meg, melyik illik a vállalkozásodhoz.",
            },
            titleStart: "Digitális szolgáltatások",
            titleAccent: "egy kézből",
            subtitle: "Weboldal, hirdetéskezelés, üzleti automatizáció és egyedi szoftver kis- és középvállalkozásoknak. Válaszd ki, hol tartasz most, és mi segít a legtöbbet.",
            listTag: "01 // MIT VÁLLALUNK",
            listHeadlineStart: "Válaszd ki, hol",
            listHeadlineAccent: "segíthetünk",
            listSubtitle: "Mind a négy szolgáltatás önállóan is működik, de együtt erősítik egymást.",
            processTag: "02 // HOGYAN DOLGOZUNK",
            cta: {
                headlineStart: "Nem tudod, melyik",
                headlineAccent: "kell neked?",
                text: "Írd le röviden, hol tart most a vállalkozásod, és javaslunk egy irányt. A konzultáció ingyenes.",
                button: "Ingyenes konzultáció",
            },
        },
        contactPage: {
            meta: {
                title: "Kapcsolat és ajánlatkérés | AuraCode",
                description: "Kérj ingyenes konzultációt vagy ajánlatot weboldal készítésre, hirdetéskezelésre, automatizációra vagy egyedi szoftverre. 24 órán belül válaszolunk.",
            },
            crumb: "Kapcsolat",
            titleStart: "Beszéljünk a",
            titleAccent: "vállalkozásodról",
            subtitle: "Írd meg, miben segíthetünk, és 24 órán belül válaszolunk. Az első konzultáció ingyenes.",
        },
        legal: {
            contents: "Tartalom",
            updated: "Utolsó frissítés:",
            huOnly: "",
            privacy: {
                meta: {
                    title: "Adatvédelmi nyilatkozat | AuraCode",
                    description: "Milyen személyes adatokat kezel az AuraCode, milyen célból és jogalapon, meddig, kik az adatfeldolgozók, és milyen jogaid vannak. Sütik és statisztika.",
                },
                crumb: "Adatvédelem",
                titleStart: "Adatvédelmi",
                titleAccent: "nyilatkozat",
            },
            terms: {
                meta: {
                    title: "Általános Szerződési Feltételek (ÁSZF) | AuraCode",
                    description: "Az AuraCode szolgáltatásainak feltételei: megrendelés, árak és fizetés, határidők, szerzői jogok, garancia, felelősség és a szerződés megszüntetése.",
                },
                crumb: "ÁSZF",
                titleStart: "Általános Szerződési",
                titleAccent: "Feltételek",
            },
        },
        faqPage: {
            crumb: "GYIK",
            pick: "Melyik szolgáltatásról van kérdésed?",
        },
        notFound: {
            meta: {
                title: "Az oldal nem található | AuraCode",
                description: "A keresett oldal nem található. Nézd meg a szolgáltatásainkat, vagy térj vissza a főoldalra.",
            },
            titleStart: "Ez az oldal",
            titleAccent: "nem található",
            text: "Lehet, hogy elírás van a címben, vagy az oldal megszűnt.",
            back: "Vissza a főoldalra",
        },
        pricing: {
            customTitle: "Egyedi árajánlat",
            customLead: "A pontos árat egy rövid, ingyenes felmérés után adjuk meg.",
            factorsLabel: "Mitől függ az ár?",
            cta: "Kérj ajánlatot",
        },
        related: {
            tag: "07 // KAPCSOLÓDÓ SZOLGÁLTATÁSOK",
            headlineStart: "Ezekben is",
            headlineAccent: "segítünk",
        },
    },

    items: {
        "weboldal-keszites": {
            name: "Weboldal készítés",
            short: "Weboldal és webshop, ami ügyfelet hoz",
            promo: { badge: "-20% kedvezmény", oldPrice: "149 990 Ft", insteadLabel: "helyett", price: "119 990 Ft-tól", bonus: "+ ingyenes foglalási rendszer (39\u00a0990\u00a0Ft helyett 0 Ft)" },
            bullets: [
                "Ingyenes demó oldal 24 órán belül",
                "Landing 119 990 Ft-tól, webshop 199 990 Ft-tól",
                "1–4 hét átfutás, 30 nap garancia",
            ],
            meta: {
                title: "Weboldal készítés kkv-knak 119 990 Ft-tól | AuraCode",
                description: "Weboldal és webshop készítés kkv-knak: ingyenes demó oldal 24 órán belül, 1–4 hét átfutás, fix ár és 30 nap garancia. Kérj ajánlatot!",
            },
            hero: {
                titleStart: "Weboldalt készítünk,",
                titleAccent: "ami ügyfelet hoz",
                subtitle: "Elavult, lassú vagy nem hoz megkeresést a mostani oldalad? Modern, gyors, SEO-alapokkal épített weboldalt és webshopot készítünk kis- és középvállalkozásoknak, fix áron.",
                primaryCta: "Kérj ingyenes demót",
                secondaryCta: "Árak megtekintése",
                secondaryHref: "#arak",
                imageAlt: "Lebegő laptop és okostelefon modern weboldal-elrendezéssel, teal és korall színekben",
            },
            offer: [
                { title: "Ingyenes demó oldal", text: "24 órán belül elkészítjük, hogy lásd, mit kapsz." },
                { title: "1–4 hét átfutás", text: "A demótól az élesítésig gyorsan, átláthatóan." },
                { title: "Fix ár", text: "Előre tudod a végösszeget, rejtett költség nélkül." },
                { title: "30 nap garancia", text: "Az átadás után is számíthatsz ránk." },
            ],
            problems: {
                tag: "01 // A PROBLÉMA",
                headlineStart: "Ismerős",
                headlineAccent: "helyzetek?",
                subtitle: "A legtöbb kkv weboldala nem a vállalkozás miatt nem hoz ügyfelet, hanem mert az oldal nem ügyfélszerzésre épült.",
                items: [
                    {
                        problem: "Az oldalad elavult, és mobilon nehezen használható.",
                        solution: "Mobilra tervezett, modern felületet építünk, ami minden képernyőn gyors és átlátható.",
                    },
                    {
                        problem: "Nem találnak meg a Google-ben.",
                        solution: "Technikai SEO-alapokkal adjuk át az oldalt: gyors betöltés, helyes címstruktúra, meta adatok és sitemap.",
                    },
                    {
                        problem: "Jönnek látogatók, de nem kérnek ajánlatot.",
                        solution: "Minden szekcióba egyértelmű cselekvésre ösztönző elemet és egyszerű ajánlatkérő űrlapot teszünk.",
                    },
                    {
                        problem: "Nem tudod, mennyibe kerül és meddig tart.",
                        solution: "Fix árat és 1–4 hetes ütemtervet adunk, a demó oldalt pedig 24 órán belül megmutatjuk.",
                    },
                ],
            },
            deliverables: {
                tag: "02 // AZ AJÁNLATUNK",
                headlineStart: "Minden, ami egy",
                headlineAccent: "ügyfélszerző weboldalhoz kell",
                subtitle: "Nem csak szép felületet adunk át, hanem egy működő, mérhető eszközt.",
                items: [
                    { title: "Egyedi, márkához illő design", description: "A vállalkozásodra szabott megjelenés, nem tömegsablon." },
                    { title: "Mobilbarát, gyors oldal", description: "Reszponzív felépítés és optimalizált betöltés minden eszközön." },
                    { title: "SEO-alapok beépítve", description: "Címek, meta leírások, strukturált adatok és sitemap már az átadáskor." },
                    { title: "Ajánlatkérő űrlap", description: "Egyszerű űrlap, ami egyenesen a postafiókodba küldi a megkereséseket." },
                    { title: "Webshop funkciók", description: "Termékkezelés, kosár, online fizetés és rendeléskezelés, ha kell." },
                    { title: "Domain, tárhely, élesítés", description: "A technikai beállításokat mi intézzük, neked csak jóvá kell hagynod." },
                ],
            },
            process: {
                tag: "03 // FOLYAMAT",
                headlineStart: "A demótól az",
                headlineAccent: "élesítésig",
                subtitle: "Öt átlátható lépés, mindig tudod, hol tartunk.",
                steps: [
                    { number: "01", title: "Igényfelmérés", description: "Átbeszéljük a céljaidat, a célközönséget és a versenytársakat." },
                    { number: "02", title: "Ingyenes demó", description: "24 órán belül elkészítjük a demó oldalt, hogy lásd az irányt." },
                    { number: "03", title: "Fejlesztés", description: "A visszajelzéseid alapján elkészítjük a teljes oldalt." },
                    { number: "04", title: "Átadás és élesítés", description: "Beállítjuk a domaint, a tárhelyet és a mérést, majd élesítünk." },
                    { number: "05", title: "Támogatás", description: "30 nap garancia, utána igény szerint karbantartás és fejlesztés." },
                ],
            },
            audience: {
                tag: "04 // KINEK AJÁNLJUK",
                headlineStart: "Vállalkozásoknak, ahol az",
                headlineAccent: "online jelenlét ügyfelet jelent",
                subtitle: "Különösen ott működik jól, ahol a látogatóból foglalás, ajánlatkérés vagy vásárlás lesz.",
                imageAlt: "Kisvállalkozások kirakatai stilizált utcaképen, teal és korall színekben",
                items: [
                    { title: "Szépségipar", text: "Fodrászok, kozmetikusok és szalonok online foglalással." },
                    { title: "Vendéglátás", text: "Éttermek és kávézók menüvel és asztalfoglalással." },
                    { title: "Edzőtermek és trénerek", text: "Bérletek, órarend és jelentkezés egy helyen." },
                    { title: "Szakiparosok", text: "Villanyszerelők, burkolók, kivitelezők ajánlatkérő űrlappal." },
                    { title: "Webshopok", text: "Induló és bővülő webáruházak online fizetéssel." },
                    { title: "Szolgáltató irodák", text: "Ügyvédek, könyvelők és tanácsadók bizalomépítő megjelenéssel." },
                ],
            },
            pricing: {
                tag: "05 // ÁRAK",
                headlineStart: "Fix árak,",
                headlineAccent: "rejtett költségek nélkül",
                subtitle: "Landing oldal 119 990 Ft-tól, webshop 199 990 Ft-tól. Alanyi adómentesek vagyunk, ezért ezek végleges árak, ÁFA nincs rajtuk.",
            },
            faq: {
                tag: "06 // GYIK",
                headlineStart: "Kérdések a",
                headlineAccent: "weboldal készítésről",
                subtitle: "A leggyakoribb kérdések, röviden.",
                items: [
                    {
                        question: "Mennyi idő alatt készül el a weboldal?",
                        answer: "A demó oldalt 24 órán belül megmutatjuk. A teljes weboldal a terjedelemtől függően 1–4 hét alatt készül el.",
                    },
                    {
                        question: "Mennyibe kerül egy weboldal?",
                        answer: "Landing oldal 119 990 Ft-tól, többoldalas céges weboldal 159 990 Ft-tól, webshop 199 990 Ft-tól. Alanyi adómentesek vagyunk, így ezek végleges árak, ÁFA nincs.",
                    },
                    {
                        question: "Mi az az ingyenes demó oldal?",
                        answer: "Az igényfelmérés után 24 órán belül elkészítünk egy demó oldalt, amin látod a tervezett megjelenést és felépítést. Ingyenes, és nem kötelez semmire.",
                    },
                    {
                        question: "Kell saját domain és tárhely?",
                        answer: "Kell, de nem kell vele foglalkoznod: segítünk kiválasztani, és mindkettőt beállítjuk. Ha már van domained, azt használjuk.",
                    },
                    {
                        question: "Megtalálnak majd a Google-ben?",
                        answer: "Minden oldalt technikai SEO-alapokkal adunk át: gyors betöltés, helyes címstruktúra, meta adatok, strukturált adatok és sitemap. A helyezés a versenytől és a tartalomtól is függ, ezért konkrét helyezést nem ígérünk.",
                    },
                    {
                        question: "Mi történik az átadás után?",
                        answer: "30 napig garanciát vállalunk. Utána igény szerint karbantartást, tartalomfrissítést és továbbfejlesztést is vállalunk.",
                    },
                ],
                missingAnswer: "Nem találtad meg a választ?",
                contactLink: "Írj nekünk, és válaszolunk!",
            },
            cta: {
                headlineStart: "Nézd meg a saját",
                headlineAccent: "demó oldalad 24 órán belül",
                text: "Írd meg, mivel foglalkozik a vállalkozásod, és 24 órán belül megmutatjuk, hogyan nézhetne ki az új weboldalad.",
                button: "Kérj ingyenes demót",
            },
        },

        hirdeteskezeles: {
            name: "Hirdetéskezelés",
            short: "Meta és Google Ads kampányok, mérhetően",
            bullets: [
                "Facebook, Instagram és Google Ads",
                "Kampánybeállítás, kreatívok, célzás",
                "Havi riport érthető nyelven",
            ],
            meta: {
                title: "Hirdetéskezelés: Facebook, Instagram, Google Ads | AuraCode",
                description: "Facebook hirdetés kezelés és Google Ads kampányok kkv-knak: stratégia, kreatívok, célzás, A/B tesztelés és havi riport. Kérj konzultációt!",
            },
            hero: {
                titleStart: "Hirdetéskezelés",
                titleAccent: "Facebookon, Instagramon és Google-ön",
                subtitle: "Elmegy a hirdetési keret, de nem tudod, mi hozott ügyfelet? Meta és Google Ads kampányokat tervezünk, futtatunk és optimalizálunk, és havonta érthetően beszámolunk az eredményekről.",
                primaryCta: "Ingyenes konzultáció",
                secondaryCta: "Mit kapsz?",
                secondaryHref: "#mit-kapsz",
                chips: ["Facebook", "Instagram", "Google Ads"],
                imageAlt: "Absztrakt hirdetési kampány-illusztráció: lebegő hirdetéskártyák, célpont és növekvő grafikon teal és korall színekben",
            },
            problems: {
                tag: "01 // A PROBLÉMA",
                headlineStart: "Ahol a hirdetési keret",
                headlineAccent: "elfolyik",
                subtitle: "A legtöbb kkv nem a kevés költés miatt nem lát eredményt, hanem mert a kampányok mögött nincs stratégia és mérés.",
                items: [
                    {
                        problem: "Bekapcsolt „Kiemelés” gomb, stratégia nélkül.",
                        solution: "Célhoz illő kampánystruktúrát építünk: ismertség, forgalom, megkeresés vagy vásárlás.",
                    },
                    {
                        problem: "Nem tudod, melyik hirdetés hozott ügyfelet.",
                        solution: "Beállítjuk a konverziómérést (Meta Pixel, Conversions API, Google Ads konverziók), így látszik, mi működik.",
                    },
                    {
                        problem: "Nincs időd képeket és szövegeket készíteni.",
                        solution: "Elkészítjük a hirdetési képeket, rövid videókat és szövegeket a márkádhoz igazítva.",
                    },
                    {
                        problem: "Drága a kattintás, kevés az eredmény.",
                        solution: "Rendszeres A/B teszteléssel és célzásfinomítással folyamatosan optimalizálunk.",
                    },
                ],
            },
            deliverables: {
                tag: "02 // MIT KAPSZ",
                headlineStart: "Teljes körű",
                headlineAccent: "kampánykezelés",
                subtitle: "A stratégiától a havi riportig mindent intézünk, neked csak jóvá kell hagynod.",
                items: [
                    { title: "Kampánystratégia és beállítás", description: "Fiókstruktúra, kampánycélok, költségkeret és ütemezés a céljaidhoz igazítva." },
                    { title: "Kreatívok és hirdetésszövegek", description: "Képek, rövid videók és szövegváltozatok Facebookra, Instagramra és Google-re." },
                    { title: "Célzás és közönségépítés", description: "Érdeklődés, helyszín, remarketing és hasonmás közönségek." },
                    { title: "Konverziómérés", description: "Pixel, Conversions API és Google Ads konverziók, hogy követhető legyen a költés." },
                    { title: "A/B tesztelés", description: "Kreatívok, szövegek és célzások folyamatos tesztelése a jobb eredményért." },
                    { title: "Havi riport", description: "Érthető összefoglaló a költésről, az eredményekről és a következő lépésekről." },
                ],
            },
            process: {
                tag: "03 // FOLYAMAT",
                headlineStart: "Így indulnak a",
                headlineAccent: "kampányaid",
                subtitle: "Átlátható lépések, havi egyeztetéssel.",
                steps: [
                    { number: "01", title: "Felmérés", description: "Megnézzük a vállalkozásodat, a céljaidat és a korábbi kampányokat, ha voltak." },
                    { number: "02", title: "Stratégia és terv", description: "Kampánystruktúra, célzás, költségkeret és kreatív irány." },
                    { number: "03", title: "Beállítás és indítás", description: "Mérés beállítása, kreatívok elkészítése, kampányok indítása." },
                    { number: "04", title: "Optimalizálás", description: "A/B tesztek, célzás- és költségkeret-finomítás az adatok alapján." },
                    { number: "05", title: "Riport és támogatás", description: "Havi riport és egyeztetés a következő hónap teendőiről." },
                ],
            },
            audience: {
                tag: "04 // KINEK AJÁNLJUK",
                headlineStart: "Vállalkozásoknak, akik",
                headlineAccent: "több megkeresést szeretnének",
                subtitle: "Ott működik a legjobban, ahol a hirdetés mögött már van egy jó ajánlat és egy működő weboldal.",
                imageAlt: "Stilizált okostelefon hirdetéskártyákkal és célzási ikonokkal teal és korall színekben",
                items: [
                    { title: "Szépségipar", text: "Szalonok, akik több foglalást szeretnének a naptárukba." },
                    { title: "Vendéglátás", text: "Éttermek és kávézók helyi vendégkörrel és eseményekkel." },
                    { title: "Edzőtermek", text: "Bérletértékesítés, új tagok, szezonális kampányok." },
                    { title: "Szakiparosok", text: "Ajánlatkérések a saját szolgáltatási területedről." },
                    { title: "Webshopok", text: "Termékkampányok, remarketing és a kosárelhagyók visszahozása." },
                    { title: "Szolgáltatók", text: "Tanácsadók, oktatók és irodák, akik megkeresést szeretnének." },
                ],
            },
            pricing: {
                // TODO: ár – a hirdetéskezelés díját később töltjük ki
                tag: "05 // ÁRAZÁS",
                headlineStart: "Egyedi",
                headlineAccent: "árajánlat",
                subtitle: "A kezelési díj a feladat méretétől függ. A konzultáció után pontos ajánlatot adunk.",
                factors: [
                    "Hány platformon futnak a kampányok (Meta, Google)",
                    "A kampányok és hirdetéscsoportok száma",
                    "A kreatívgyártás mennyisége (képek, videók)",
                    "A havi hirdetési keret és a riportolás gyakorisága",
                ],
                note: "A hirdetési keret (amit a platformoknak fizetsz) és a kezelési díj két külön tétel.",
            },
            faq: {
                tag: "06 // GYIK",
                headlineStart: "Kérdések a",
                headlineAccent: "hirdetéskezelésről",
                subtitle: "A leggyakoribb kérdések, röviden.",
                items: [
                    {
                        question: "Mekkora hirdetési kerettel érdemes indulni?",
                        answer: "Ez a céljaidtól, az iparágtól és a célterülettől függ. A konzultáción javaslunk egy reális induló keretet, amit később az eredmények alapján lehet növelni.",
                    },
                    {
                        question: "Mikor látszanak az első eredmények?",
                        answer: "Az első adatok a kampány indulása után néhány nappal megjelennek. A stabil, optimalizált működéshez általában néhány hét tesztelés kell.",
                    },
                    {
                        question: "Kell saját hirdetési fiók?",
                        answer: "Igen, a fiókok a te tulajdonodban maradnak. Ha még nincs, segítünk létrehozni, és hozzáférést kérünk a kezeléshez.",
                    },
                    {
                        question: "Készítetek kreatívokat is?",
                        answer: "Igen, a hirdetési képeket, rövid videókat és szövegeket is elkészítjük. Ha vannak saját fotóid, azokat is felhasználjuk.",
                    },
                    {
                        question: "Milyen riportot kapok?",
                        answer: "Havonta érthető összefoglalót küldünk: mennyit költöttünk, mennyi megkeresés vagy vásárlás jött, és mit változtatunk a következő hónapban.",
                    },
                    {
                        question: "Facebook vagy Google: melyik kell nekem?",
                        answer: "A Google Ads akkor erős, ha az ügyfeleid aktívan keresnek rád. A Meta (Facebook, Instagram) akkor, ha igényt kell teremteni, vagy a termék vizuálisan jól bemutatható. Sokszor a kettő együtt működik a legjobban.",
                    },
                ],
                missingAnswer: "Nem találtad meg a választ?",
                contactLink: "Írj nekünk, és válaszolunk!",
            },
            cta: {
                headlineStart: "Nézzük át együtt",
                headlineAccent: "a hirdetéseidet",
                text: "Egy ingyenes konzultáción átnézzük, hol tart most a hirdetési fiókod, és mit érdemes változtatni.",
                button: "Ingyenes konzultáció",
            },
        },

        automatizacio: {
            name: "Automatizáció",
            short: "Kevesebb adminisztráció, több idő az ügyfelekre",
            bullets: [
                "Ajánlatkérés → CRM → automatikus email",
                "Időpontfoglalás és számlázás összekötése",
                "AI telefonos asszisztens",
            ],
            meta: {
                title: "Üzleti automatizáció és AI asszisztens | AuraCode",
                description: "Üzleti automatizáció kkv-knak: ajánlatkérés CRM-be, automatikus emailek, időpontfoglalás, számlázás összekötése és AI telefonos asszisztens.",
            },
            hero: {
                titleStart: "Üzleti automatizáció",
                titleAccent: "kevesebb adminisztrációval",
                subtitle: "Többször is beírod ugyanazt az adatot, elvesznek a megkeresések, és munka közben is csörög a telefon? Összekötjük a rendszereidet, és automatizáljuk az ismétlődő feladatokat.",
                primaryCta: "Ingyenes konzultáció",
                secondaryCta: "Mit kapsz?",
                secondaryHref: "#mit-kapsz",
                chips: ["Ajánlatkérés → CRM", "Időpontfoglalás", "Számlázás", "AI asszisztens"],
                imageAlt: "Összekapcsolt folyamatcsomópontok, naptár, email és telefon ikonokkal, teal és korall színekben",
            },
            problems: {
                tag: "01 // A PROBLÉMA",
                headlineStart: "Ahol az idő",
                headlineAccent: "adminisztrációra megy el",
                subtitle: "A kis csapatok idejének jelentős része ismétlődő, kézi feladatokra megy, amit egy jól beállított rendszer elvégez helyettük.",
                items: [
                    {
                        problem: "A megkeresések emailben, Messengerben és papíron szóródnak szét.",
                        solution: "Minden ajánlatkérés automatikusan a CRM-be kerül, és az érdeklődő azonnal visszaigazoló emailt kap.",
                    },
                    {
                        problem: "Munka közben nem tudod felvenni a telefont.",
                        solution: "Az AI telefonos asszisztens fogadja a hívásokat, válaszol a gyakori kérdésekre, és időpontot foglal a naptáradba.",
                    },
                    {
                        problem: "Ugyanazt az adatot több programba is beírod.",
                        solution: "Összekötjük a foglalási, a CRM- és a számlázó rendszeredet, így elég egyszer rögzíteni az adatot.",
                    },
                    {
                        problem: "Elfelejtett időpontok, elmaradt visszajelzések.",
                        solution: "Automatikus visszaigazolások és emlékeztetők, kézi munka nélkül.",
                    },
                ],
            },
            deliverables: {
                tag: "02 // MIT KAPSZ",
                headlineStart: "Folyamatok, amik",
                headlineAccent: "maguktól futnak",
                subtitle: "A meglévő eszközeidre építünk, és csak ott vezetünk be újat, ahol valóban egyszerűsít.",
                items: [
                    { title: "Ajánlatkérés → CRM → email", description: "Az űrlapról érkező megkeresés bekerül a CRM-be, és személyre szabott válaszemailt kap." },
                    { title: "Online időpontfoglalás", description: "Foglalási rendszer naptárszinkronnal, visszaigazolással és emlékeztetőkkel." },
                    { title: "Számlázás összekötése", description: "A foglalásból vagy rendelésből automatikusan elkészül a számla a számlázó programodban." },
                    { title: "AI telefonos asszisztens", description: "Fogadja a hívásokat, válaszol a gyakori kérdésekre, és időpontot foglal a naptárba." },
                    { title: "Értesítések és feladatok", description: "Automatikus értesítés a csapatnak, ha új megkeresés vagy foglalás érkezik." },
                    { title: "Dokumentáció és betanítás", description: "Leírjuk, mi hogyan működik, és megmutatjuk a csapatodnak." },
                ],
            },
            process: {
                tag: "03 // FOLYAMAT",
                headlineStart: "A felméréstől a",
                headlineAccent: "működő rendszerig",
                subtitle: "Először megértjük, hogyan dolgozol, csak utána automatizálunk.",
                steps: [
                    { number: "01", title: "Folyamatfelmérés", description: "Végigmegyünk, mi történik nálad a megkereséstől a számláig." },
                    { number: "02", title: "Automatizációs terv", description: "Megmutatjuk, mit érdemes automatizálni, és mi marad kézben." },
                    { number: "03", title: "Megvalósítás", description: "Összekötjük a rendszereket, beállítjuk a folyamatokat és az AI asszisztenst." },
                    { number: "04", title: "Tesztelés és átadás", description: "Valós helyzetekkel teszteljük, majd betanítjuk a csapatot." },
                    { number: "05", title: "Támogatás", description: "Figyeljük a működést, és igény szerint bővítjük a folyamatokat." },
                ],
            },
            audience: {
                tag: "04 // KINEK AJÁNLJUK",
                headlineStart: "Csapatoknak, ahol",
                headlineAccent: "minden perc számít",
                subtitle: "Ott hozza a legtöbbet, ahol sok a megkeresés, a foglalás vagy az ismétlődő adminisztráció.",
                imageAlt: "Stilizált naptár, telefon és email, amelyeket fénylő vonalak kötnek össze teal és korall színekben",
                items: [
                    { title: "Szépségipar", text: "Időpontfoglalás, emlékeztetők és telefonos foglalás AI asszisztenssel." },
                    { title: "Magánrendelők", text: "Bejelentkezések, visszaigazolások és tájékoztató emailek." },
                    { title: "Szakiparosok", text: "Ajánlatkérések rendszerezése és gyors, automatikus visszajelzés." },
                    { title: "Edzőtermek", text: "Bérletek, jelentkezések és számlázás összekötve." },
                    { title: "Webshopok", text: "Rendelés, számlázás és értesítések automatikusan." },
                    { title: "Irodák és tanácsadók", text: "Ügyfélfelvétel, dokumentumbekérés és időpont-egyeztetés." },
                ],
            },
            pricing: {
                // TODO: ár – az automatizáció díját később töltjük ki
                tag: "05 // ÁRAZÁS",
                headlineStart: "Egyedi",
                headlineAccent: "árajánlat",
                subtitle: "Minden vállalkozás folyamata más, ezért a felmérés után egyedi ajánlatot adunk.",
                factors: [
                    "Hány rendszert kell összekötni",
                    "Az automatizált folyamatok száma és összetettsége",
                    "AI telefonos asszisztens: a hívások várható mennyisége",
                    "Egyszeri beállítás vagy folyamatos üzemeltetés",
                ],
                note: "Az AI asszisztens és egyes külső szolgáltatások havidíja a használattól függ, ezt az ajánlatban külön feltüntetjük.",
            },
            faq: {
                tag: "06 // GYIK",
                headlineStart: "Kérdések az",
                headlineAccent: "automatizációról",
                subtitle: "A leggyakoribb kérdések, röviden.",
                items: [
                    {
                        question: "Milyen programokat tudtok összekötni?",
                        answer: "A legtöbb elterjedt eszközt: Google Naptár, Gmail és Outlook, online foglalási rendszerek, CRM-ek, számlázó programok és webes űrlapok. Ha egy rendszernek van API-ja vagy integrációs lehetősége, nagy eséllyel összeköthető.",
                    },
                    {
                        question: "Le kell cserélnem a mostani rendszereimet?",
                        answer: "Általában nem. Először a meglévő eszközeidet kötjük össze, és csak akkor javaslunk újat, ha az valóban egyszerűbb vagy olcsóbb.",
                    },
                    {
                        question: "Hogyan működik az AI telefonos asszisztens?",
                        answer: "Fogadja a bejövő hívásokat, a cégedre szabott forgatókönyv alapján válaszol a gyakori kérdésekre, és szabad időpontot foglal a naptáradba. Ha kell, visszahívást kér vagy továbbítja a hívást.",
                    },
                    {
                        question: "Magyarul beszél az AI asszisztens?",
                        answer: "Igen, magyar nyelvű beszélgetésre állítjuk be, a te szolgáltatásaiddal és szabályaiddal.",
                    },
                    {
                        question: "Mi a helyzet az adatvédelemmel?",
                        answer: "A folyamatokat GDPR-szempontból is átnézzük: csak a szükséges adatokat kezeljük, és a szolgáltatók kiválasztásánál figyelünk az uniós adatkezelési előírásokra.",
                    },
                    {
                        question: "Mennyi idő alatt készül el?",
                        answer: "A felmérés után pontos ütemtervet adunk. Egy-egy egyszerűbb folyamat jellemzően gyorsabban élesíthető, mint egy több rendszert összekötő megoldás.",
                    },
                ],
                missingAnswer: "Nem találtad meg a választ?",
                contactLink: "Írj nekünk, és válaszolunk!",
            },
            cta: {
                headlineStart: "Nézzük meg, mit lehet",
                headlineAccent: "automatizálni nálad",
                text: "Egy ingyenes konzultáción végigmegyünk a folyamataidon, és megmutatjuk, hol spórolhatod meg a legtöbb időt.",
                button: "Ingyenes konzultáció",
            },
        },

        "egyedi-szoftver-crm": {
            name: "Egyedi szoftver és CRM",
            short: "A cégedre szabott CRM, admin és ügyfélportál",
            bullets: [
                "Egyedi céges CRM",
                "Belső rendszerek és admin felületek",
                "Ügyfélportálok",
            ],
            meta: {
                title: "Egyedi CRM és szoftverfejlesztés kkv-knak | AuraCode",
                description: "Egyedi CRM fejlesztés és egyedi szoftverfejlesztés kkv-knak: belső rendszerek, admin felületek és ügyfélportálok a működésedre szabva.",
            },
            hero: {
                titleStart: "Egyedi CRM és szoftver",
                titleAccent: "a működésedre szabva",
                subtitle: "Táblázatokból, üzenetekből és több, félig megfelelő programból viszed a céget? Olyan belső rendszert építünk, ami pontosan úgy működik, ahogy a vállalkozásod.",
                primaryCta: "Ingyenes konzultáció",
                secondaryCta: "Mit kapsz?",
                secondaryHref: "#mit-kapsz",
                chips: ["CRM", "Admin felület", "Ügyfélportál", "Integrációk"],
                imageAlt: "Absztrakt irányítópult-illusztráció kártyákkal, táblázatokkal és diagramokkal teal és korall színekben",
            },
            problems: {
                tag: "01 // A PROBLÉMA",
                headlineStart: "Amikor a cég",
                headlineAccent: "kinövi a táblázatokat",
                subtitle: "Egy ponton túl az Excel, a jegyzetek és a dobozos programok több időt visznek el, mint amennyit megspórolnak.",
                items: [
                    {
                        problem: "Táblázatok és jegyzetek között vész el az információ.",
                        solution: "Egy központi rendszerben látod az ügyfeleket, ajánlatokat, feladatokat és határidőket.",
                    },
                    {
                        problem: "A dobozos CRM túl bonyolult, vagy épp azt nem tudja, ami kell.",
                        solution: "Csak azt építjük meg, amire szükséged van, a saját folyamataid és elnevezéseid szerint.",
                    },
                    {
                        problem: "Az ügyfelek emailben kérdezik, hol tart a munkájuk.",
                        solution: "Ügyfélportált készítünk, ahol bejelentkezve látják az állapotot, a dokumentumokat és a számlákat.",
                    },
                    {
                        problem: "A programjaid nem beszélnek egymással.",
                        solution: "Összekötjük a rendszert a weboldaladdal, a számlázóval, a naptárral és a többi eszközöddel.",
                    },
                ],
            },
            deliverables: {
                tag: "02 // MIT KAPSZ",
                headlineStart: "Egy rendszer, ami",
                headlineAccent: "úgy működik, mint a céged",
                subtitle: "Moduláris felépítés: kicsiben indul, és veled együtt bővül.",
                items: [
                    { title: "Egyedi céges CRM", description: "Ügyfelek, érdeklődők, ajánlatok és értékesítés egy helyen, a te logikád szerint." },
                    { title: "Admin felületek", description: "Egyszerű kezelőfelület tartalmakhoz, rendelésekhez, foglalásokhoz vagy készlethez." },
                    { title: "Ügyfélportál", description: "Bejelentkezős felület, ahol az ügyfeleid a saját adataikat, dokumentumaikat és státuszukat látják." },
                    { title: "Integrációk", description: "Kapcsolat a weboldaladdal, számlázóval, naptárral és más rendszerekkel API-n keresztül." },
                    { title: "Jogosultságok és biztonság", description: "Szerepkörök, naplózás és biztonsági mentés, hogy mindenki csak azt lássa, amit kell." },
                    { title: "Továbbfejlesztés és támogatás", description: "Új funkciók, javítások és felhasználói támogatás, ahogy a céged nő." },
                ],
            },
            process: {
                tag: "03 // FOLYAMAT",
                headlineStart: "Lépésről lépésre,",
                headlineAccent: "meglepetések nélkül",
                subtitle: "Szakaszokban fejlesztünk, így menet közben is kipróbálhatod a rendszert.",
                steps: [
                    { number: "01", title: "Igényfelmérés", description: "Feltérképezzük a folyamataidat, és hogy ki mit csinál a rendszerben." },
                    { number: "02", title: "Specifikáció és prototípus", description: "Leírjuk a funkciókat, és kattintható prototípuson mutatjuk meg a működést." },
                    { number: "03", title: "Fejlesztés szakaszokban", description: "Rövid ciklusokban fejlesztünk, így menet közben is visszajelezhetsz." },
                    { number: "04", title: "Bevezetés és betanítás", description: "Adatátvitel a régi rendszerekből, élesítés és a csapat betanítása." },
                    { number: "05", title: "Támogatás és fejlesztés", description: "Hibajavítás, karbantartás és új funkciók igény szerint." },
                ],
            },
            audience: {
                tag: "04 // KINEK AJÁNLJUK",
                headlineStart: "Vállalkozásoknak, akiknek",
                headlineAccent: "a dobozos megoldás kevés",
                subtitle: "Ott éri meg a legjobban, ahol a működés egyedi, és a csapat naponta sok adattal dolgozik.",
                imageAlt: "Stilizált ügyfélportál és CRM felület lebegő kártyákkal teal és korall színekben",
                items: [
                    { title: "Szolgáltató cégek", text: "Ügyfél- és projektkövetés, ajánlatkészítés, határidők." },
                    { title: "Szakiparosok és kivitelezők", text: "Munkalapok, felmérések, anyaglisták és ütemezés." },
                    { title: "Szépségipar és szalonláncok", text: "Vendégnyilvántartás, bérletek, több telephely kezelése." },
                    { title: "Edzőtermek", text: "Tagnyilvántartás, bérletek és riportok." },
                    { title: "Webshopok", text: "Egyedi rendelés-, készlet- és beszállítókezelés." },
                    { title: "Oktatás és tanácsadás", text: "Ügyfélportál anyagokkal, időpontokkal és számlákkal." },
                ],
            },
            pricing: {
                // TODO: ár – az egyedi szoftver / CRM díját később töltjük ki
                tag: "05 // ÁRAZÁS",
                headlineStart: "Egyedi",
                headlineAccent: "árajánlat",
                subtitle: "Egyedi szoftvernél az ár a funkcióktól függ. Az igényfelmérés után részletes, szakaszolt ajánlatot adunk.",
                factors: [
                    "A funkciók köre és összetettsége",
                    "A felhasználók és jogosultsági szintek száma",
                    "Integrációk más rendszerekkel",
                    "Adatátvitel a meglévő rendszerekből",
                    "Üzemeltetési és támogatási igény",
                ],
                note: "Szakaszolt fejlesztésnél minden szakasz ára előre ismert.",
            },
            faq: {
                tag: "06 // GYIK",
                headlineStart: "Kérdések az",
                headlineAccent: "egyedi szoftverről",
                subtitle: "A leggyakoribb kérdések, röviden.",
                items: [
                    {
                        question: "Miért jobb egy egyedi CRM egy dobozos megoldásnál?",
                        answer: "A dobozos CRM-hez a cégnek kell alkalmazkodnia, és sokszor olyan funkciókért is fizetsz, amiket nem használsz. Egyedi rendszernél csak az készül el, amire szükséged van, a te folyamataid szerint.",
                    },
                    {
                        question: "Mennyi ideig tart a fejlesztés?",
                        answer: "A terjedelemtől függ. Szakaszokban dolgozunk, így az első használható verzió hamarabb elkészül, és utána bővítjük. A pontos ütemtervet a specifikáció után adjuk meg.",
                    },
                    {
                        question: "Kié lesz a szoftver és az adatok?",
                        answer: "Az adatok a te tulajdonodban vannak. A forráskód és a felhasználási jogok részleteit a szerződésben rögzítjük.",
                    },
                    {
                        question: "Át tudjátok hozni az adatokat Excelből vagy a régi rendszerből?",
                        answer: "Igen, az adatátvitelt a bevezetés részeként megtervezzük és elvégezzük.",
                    },
                    {
                        question: "Hol fut a rendszer, és mennyire biztonságos?",
                        answer: "Megbízható felhőszolgáltatónál üzemeltetjük, titkosított kapcsolattal, jogosultságkezeléssel és rendszeres biztonsági mentéssel.",
                    },
                    {
                        question: "Mi van, ha később új funkció kell?",
                        answer: "A rendszert bővíthetőre tervezzük, így később is hozzá tudunk adni új modulokat vagy integrációkat.",
                    },
                ],
                missingAnswer: "Nem találtad meg a választ?",
                contactLink: "Írj nekünk, és válaszolunk!",
            },
            cta: {
                headlineStart: "Beszéljük át, milyen",
                headlineAccent: "rendszer kell neked",
                text: "Egy ingyenes konzultáción átnézzük a mostani működésedet, és javaslatot teszünk, mit érdemes egyedi rendszerre bízni.",
                button: "Ingyenes konzultáció",
            },
        },
    },
};
