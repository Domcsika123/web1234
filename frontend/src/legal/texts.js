// Jogi szövegek (csak magyarul). Formátum a LegalPage-hez:
//   "1. Cím"     -> fejezetcím (h2)      "1.1. Cím" -> alcím (h3)
//   "- tétel"    -> felsorolás           üres sor   -> új bekezdés
// Az egymást követő sima sorok egy bekezdésen belül, külön sorban jelennek meg.

export const LEGAL_UPDATED = '2026. 12. 06.';

export const privacyText = `1. Általános rendelkezések
Az AuraCode (a továbbiakban: Szolgáltató) elkötelezett a felhasználók személyes adatainak védelme iránt. Jelen adatvédelmi tájékoztató célja, hogy ismertesse a Szolgáltató által kezelt személyes adatok körét, az adatkezelés célját, jogalapját, időtartamát, valamint a felhasználók adatkezeléssel kapcsolatos jogait.

2. Az adatkezelő adatai
Név: AuraCode
Üzemeltető: Zsarnóci Benedek
Székhely: 2098 Pilisszentkereszt, Erdősor utca 32.
Adószám: 91782809-1-33
E-mail: info@auracode.hu
Telefon: +36 30 648 9678

3. Kezelt adatok köre és célja

3.1. Kapcsolatfelvételi űrlap, e-mail és telefon
Kezelt adatok: név, e-mail cím, telefonszám, az érdeklődés tárgya (kiválasztott szolgáltatások), üzenet tartalma
Cél: kapcsolatfelvétel, ajánlatkérés kezelése, ügyfélszolgálat biztosítása
Jogalap: az érintett hozzájárulása (GDPR 6. cikk (1) bekezdés a) pont)

3.2. A weboldal technikai működése
Kezelt adatok: IP-cím, böngésző típusa, operációs rendszer, a látogatás időpontja
Cél: a weboldal kiszolgálása és biztonságos működése. Ezeket az adatokat a tárhelyszolgáltató (GitHub) naplózza a saját szabályai szerint.
Jogalap: a Szolgáltató jogos érdeke (GDPR 6. cikk (1) bekezdés f) pont)

3.3. Betűtípusok
A weboldal betűtípusai a Google Fonts szolgáltatásból töltődnek be. Ehhez a böngésződ kapcsolódik a Google szervereihez, így a Google megkapja az IP-címedet.
Cél: az oldal egységes, olvasható megjelenítése
Jogalap: a Szolgáltató jogos érdeke (GDPR 6. cikk (1) bekezdés f) pont)

3.4. Látogatottsági statisztika
Csak a hozzájárulásoddal, részletesen a 9. pontban.

4. Adatkezelés időtartama
Kapcsolatfelvételi adatok: az ajánlat elkészítéséig, vagy az érintett törlési kérelméig, de legfeljebb 2 év
Szerződéses adatok: a szerződés teljesítését követően 5 év (számviteli kötelezettség miatt)
Technikai adatok: a tárhelyszolgáltató (GitHub) adatkezelési szabályai szerint
Statisztikai adatok: a hozzájárulás visszavonásáig, de legfeljebb 1 év

5. Adattovábbítás, adatfeldolgozók
A Szolgáltató a következő adatfeldolgozókat veszi igénybe:
- Formspree, Inc. (USA): a kapcsolatfelvételi űrlap üzeneteinek továbbítása
- GitHub, Inc. (USA): a weboldal tárhelye (GitHub Pages)
- Google (Google Fonts): a betűtípusok kiszolgálása
- PostHog, Inc. (USA): látogatottsági statisztika, kizárólag hozzájárulás esetén

Az Európai Gazdasági Térségen kívülre (USA) történő adattovábbítás esetén a Szolgáltató gondoskodik a megfelelő garanciákról (például az EU–USA adatvédelmi keretrendszer vagy az Európai Bizottság által elfogadott általános szerződési feltételek).

6. Az érintettek jogai
- Hozzáférés joga: tájékoztatás kérése a kezelt személyes adatokról
- Helyesbítés joga: pontatlan adatok helyesbítésének kérése
- Törlés joga: az „elfeledtetéshez való jog” gyakorlása
- Korlátozás joga: az adatkezelés korlátozásának kérése
- Tiltakozás joga: tiltakozás a jogos érdeken alapuló adatkezelés ellen
- Adathordozhatóság joga: adatok strukturált, géppel olvasható formátumban történő kérése
- Hozzájárulás visszavonása: a hozzájárulás bármikor visszavonható, ez nem érinti a visszavonás előtti adatkezelés jogszerűségét

Kérelmedet az info@auracode.hu címre küldheted. A Szolgáltató a kérelemre indokolatlan késedelem nélkül, de legfeljebb egy hónapon belül, díjmentesen válaszol.

7. Jogorvoslat
Panasz esetén az érintett a következő hatósághoz fordulhat:
Nemzeti Adatvédelmi és Információszabadság Hatóság
Székhely: 1055 Budapest, Falk Miksa utca 9-11.
Levelezési cím: 1363 Budapest, Pf. 9.
Telefon: +36-1-391-1400
E-mail: ugyfelszolgalat@naih.hu
Honlap: www.naih.hu

Az érintett jogai megsértése esetén bírósághoz is fordulhat; a pert a lakóhelye vagy tartózkodási helye szerinti törvényszék előtt is megindíthatja.

8. Adatbiztonság
A Szolgáltató a személyes adatok biztonságát korszerű technikai és szervezési intézkedésekkel védi. Az adatokat titkosított (HTTPS) kapcsolaton keresztül továbbítjuk, és biztonságos szervereken tároljuk.

9. Sütik (cookie-k) és a böngészőben tárolt adatok
A weboldal az alábbi adatokat tárolja a böngésződben.

Szükséges (ezek nélkül az oldal nem működik megfelelően, ezért hozzájárulás nélkül is használjuk őket):
- auracode-lang (localStorage): a választott nyelv megjegyzése.
- auracode-consent (localStorage): a sütikkel kapcsolatos döntésed (engedélyezted vagy elutasítottad a statisztikát) és annak időpontja.

Ezek nem tartalmaznak személyes adatot, és addig maradnak meg, amíg a böngészőben nem törlöd őket.

Statisztika (csak a hozzájárulásoddal):
- PostHog (ph_ kezdetű süti és localStorage-kulcsok; szolgáltató: PostHog, Inc., USA): névtelen használati statisztika és munkamenet-felvétel arról, hogyan használják a látogatók az oldalt. Az űrlapmezők tartalma nem kerül rögzítésre. Célja, hogy lássuk, mi működik jól az oldalon. Jogalap: az érintett hozzájárulása (GDPR 6. cikk (1) bekezdés a) pont). A PostHog sütije legfeljebb 1 évig marad meg. Hozzájárulás nélkül a PostHog be sem töltődik.

A hozzájárulásodat bármikor megadhatod vagy visszavonhatod az oldal alján (a láblécben) található „Süti-beállítások” linkkel. Visszavonáskor a PostHog sütijeit és tárolt adatait töröljük a böngésződből.

10. Módosítások
A Szolgáltató fenntartja a jogot jelen adatvédelmi tájékoztató módosítására. A módosításokról a weboldalon történő közzététellel értesítjük a felhasználókat.`;

export const termsText = `1. Általános rendelkezések
Jelen Általános Szerződési Feltételek (továbbiakban: ÁSZF) tartalmazzák az AuraCode (továbbiakban: Szolgáltató) által nyújtott webfejlesztési, hirdetéskezelési, automatizálási, szoftverfejlesztési és kapcsolódó szolgáltatások igénybevételének feltételeit.

A szolgáltatás igénybevételével az Ügyfél elfogadja jelen ÁSZF-ben foglalt feltételeket.

A szolgáltatások elsősorban vállalkozásoknak szólnak. Ha az Ügyfél fogyasztó, a fogyasztóvédelmi jogszabályok (különösen a 45/2014. (II. 26.) Korm. rendelet) eltérést nem engedő rendelkezései az ÁSZF-fel szemben is irányadók.

2. A Szolgáltató adatai
Név: AuraCode
Üzemeltető: Zsarnóci Benedek
Székhely: 2098 Pilisszentkereszt, Erdősor utca 32.
Adószám: 91782809-1-33
E-mail: info@auracode.hu
Telefon: +36 30 648 9678

Tárhelyszolgáltató: GitHub, Inc. (GitHub Pages)
Cím: 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA
Elérhetőség: https://support.github.com

3. Szolgáltatások
A Szolgáltató az alábbi szolgáltatásokat nyújtja:
- Weboldal és webshop tervezés és fejlesztés, reszponzív (mobilbarát) kialakítással
- Keresőoptimalizálási (SEO) alapok és teljesítményoptimalizálás
- Hirdetéskezelés (Meta: Facebook és Instagram, valamint Google Ads)
- Üzleti folyamatok automatizálása
- Egyedi CRM és szoftverfejlesztés
- Weboldal karbantartás és frissítés
- Domain és tárhely beállításának segítése

4. Megrendelési folyamat

4.1. Ajánlatkérés
Az Ügyfél a weboldalon található űrlap kitöltésével, e-mailben vagy telefonon kérhet ajánlatot. Az ajánlatkérés nem jelent szerződéses kötelezettséget.

4.2. Ajánlat
A Szolgáltató az ajánlatkérés beérkezésétől számított 3-5 munkanapon belül egyedi ajánlatot küld, amely tartalmazza a szolgáltatás részletes leírását, az árat és a teljesítési határidőt.

Weboldal esetén a Szolgáltató ingyenes demó oldalt készíthet. A demó oldal nem keletkeztet fizetési vagy megrendelési kötelezettséget.

4.3. Szerződéskötés
A szerződés az ajánlat Ügyfél általi írásbeli elfogadásával és az előleg befizetésével jön létre.

5. Árak és fizetési feltételek

5.1. Árak
A weboldalon feltüntetett árak kiinduló („-tól”) árak; a végleges árat a projekt terjedelme alapján az egyedi ajánlat tartalmazza. Az árak magyar forintban (HUF) értendők. A Szolgáltató alanyi adómentes, ezért az árak végleges összegek, ÁFA-t nem tartalmaznak.

Hirdetéskezelés esetén a hirdetési keret (a hirdetési platformoknak fizetett összeg) nem része a kezelési díjnak; azt az Ügyfél közvetlenül a platformnak fizeti.

5.2. Fizetési ütemezés
- Előleg: a teljes összeg 50%-a a szerződéskötéskor
- Kisebb projekteknél: a fennmaradó 50% a projekt átadásakor
- Nagyobb projekteknél: 30% a fejlesztés közbenső mérföldkövénél, 20% a projekt átadásakor

5.3. Fizetési módok
Banki átutalás, azonnali banki átutalás, online bankkártyás fizetés.

5.4. Késedelmes fizetés
Késedelmes fizetés esetén a Szolgáltató jogosult a munkát felfüggeszteni és a Ptk. szerinti késedelmi kamatot felszámítani.

6. Teljesítési határidő
A teljesítési határidőt az egyedi ajánlat tartalmazza. A határidő akkor kezdődik, amikor:
- Az előleg beérkezett a Szolgáltató számlájára
- Az Ügyfél minden szükséges tartalmat és anyagot átadott
- A projekt részletei véglegesítésre kerültek

Az Ügyfél általi késedelmes anyagátadás vagy döntéshozatal esetén a határidő arányosan meghosszabbodik.

7. Az Ügyfél kötelezettségei
- Időben biztosítja a szükséges tartalmakat, logókat, képeket és egyéb anyagokat
- Egyértelmű és részletes visszajelzéseket ad a munka során
- Biztosítja, hogy a rendelkezésre bocsátott anyagok nem sértik harmadik felek jogait
- Időben fizeti a megállapított díjakat

8. Szerzői jogok

8.1. Tulajdonjog
A kész weboldal forráskódja és design elemei a teljes vételár kiegyenlítését követően az Ügyfél tulajdonába kerülnek. Addig a Szolgáltató tulajdona.

8.2. Portfólió használat
A Szolgáltató jogosult a létrehozott weboldalt portfóliójában bemutatni és marketingcélokra felhasználni, kivéve, ha az Ügyfél ezt írásban megtiltja.

8.3. Harmadik féltől származó elemek
A weboldalon használt stock fotók, ikonok, betűtípusok és egyéb harmadik féltől származó elemek licencdíjai az Ügyfelet terhelik.

9. Módosítások és kiegészítések

9.1. Ingyenes módosítások
A fejlesztési folyamat során legfeljebb 3 körös visszajelzés és módosítás díjmentesen biztosított.

9.2. További módosítások
A harmadik kör utáni módosítások vagy a projekt lényeges átalakítása külön megállapodás és díjazás alapján történik.

9.3. Átadás utáni módosítások
Az átadást követő módosítások óradíjas alapon vagy karbantartási csomagok keretében igényelhetők.

10. Garancia és karbantartás

10.1. Garancia
A Szolgáltató 30 napos garanciát vállal az átadástól számítva a programhibák javítására.

10.2. Karbantartás
A rendszeres karbantartás, frissítések és támogatás külön megállapodás alapján vehető igénybe.

11. Felelősség korlátozása
- A Szolgáltató nem felel az Ügyfél által szolgáltatott tartalmak jogszerűségéért
- Nem felel harmadik felek (pl. tárhelyszolgáltató, hirdetési platformok) működési zavaraiért
- Nem felel az Ügyfél által telepített harmadik féltől származó kódok hibáiért
- Nem vállal garanciát konkrét keresőhelyezésre, hirdetési vagy üzleti eredményre
- Kártérítési felelőssége a szerződés értékére korlátozódik

12. Szerződés megszüntetése

12.1. Közös megegyezéssel
A szerződés bármikor megszüntethető közös megegyezéssel. Az addig elvégzett munkát ki kell fizetni.

12.2. Ügyfél általi felmondás
Az Ügyfél írásban felmondhatja a szerződést. Az előleg nem kerül visszatérítésre.

12.3. Szolgáltató általi felmondás
Szolgáltató azonnali hatállyal felmondhatja a szerződést, ha az Ügyfél fizetési kötelezettségének 30 napon túl nem tesz eleget.

13. Egyéb rendelkezések
- A felek közötti kommunikáció e-mailben vagy telefonon történik
- A szerződésre a magyar jog az irányadó
- Vitás esetben a felek elsősorban békés megegyezésre törekszenek
- Megegyezés hiányában a Pesti Központi Kerületi Bíróság illetékes

14. Hatálybalépés
Jelen ÁSZF 2026. 12. 06. napján lép hatályba, és visszavonásig érvényes. Az előző változat 2026. 03. 01. és 2026. 12. 05. között volt hatályos.

15. Módosítás joga
A Szolgáltató fenntartja a jogot az ÁSZF egyoldalú módosítására. A módosításokról a weboldalon történő közzététellel értesíti az ügyfeleket.`;

// Splits a document into sections (h2) with their blocks
export const parseLegal = (text) => {
  const sections = [];
  let current = null;
  let para = null;
  let list = null;
  const flush = () => { para = null; list = null; };
  for (const raw of text.split('\n')) {
    const line = raw.trim();
    if (!line) { flush(); continue; }
    const h3 = line.match(/^(\d+\.\d+\.)\s+(.*)$/);
    const h2 = !h3 && line.match(/^(\d+)\.\s+(.*)$/);
    if (h2) {
      current = { id: `pont-${h2[1]}`, number: `${h2[1]}.`, title: h2[2], blocks: [] };
      sections.push(current);
      flush();
    } else if (h3) {
      current.blocks.push({ type: 'h3', number: h3[1], text: h3[2] });
      flush();
    } else if (line.startsWith('- ')) {
      if (!list) { list = { type: 'ul', items: [] }; current.blocks.push(list); para = null; }
      list.items.push(line.slice(2));
    } else {
      if (!para) { para = { type: 'p', lines: [] }; current.blocks.push(para); list = null; }
      para.lines.push(line);
    }
  }
  return sections;
};
