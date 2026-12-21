# Lipový Brod vo WJ Elements 0.13.1

[Všetky ukážky](https://lencys.github.io/wj-elements-idsk/#katalog) · [Komponenty](https://lencys.github.io/wj-elements-idsk/#komponenty) · [Vzory](https://lencys.github.io/wj-elements-idsk/#vzory) · [Šablóny](https://lencys.github.io/wj-elements-idsk/#sablony) · [Rozdiely](https://lencys.github.io/wj-elements-idsk/#rozdiely)

Katalóg má 32 komponentov, 16 vzorov a 10 šablón podľa [IDSK 3.2.0 vo Figme](https://www.figma.com/community/file/1715011944034601606/idsk-3-2-0). Každá položka sa dá otvoriť samostatne. Prejdite napríklad z [portálu](https://lencys.github.io/wj-elements-idsk/#idsk-3-09) na [rezerváciu](https://lencys.github.io/wj-elements-idsk/#idsk-3-06) a odošlite prázdny formulár. Kliknutím na chybu sa vrátite na príslušné pole. Prepínač v hlavičke zachová rozpracované údaje pri zmene témy.

## Čo by pomohlo doplniť do WJ Elements

Uvedené úpravy sú návrhy pre ďalšiu verziu. Predvolené hodnoty WJ by mali zostať zachované. Bez zásahu do vnútra komponentov sa dajú vyskladať všetky stránky. Pri týchto detailoch sme cez verejné tokeny, sloty a CSS časti nedosiahli rovnaký výsledok.

| Kde | Čo je viditeľné | Najmenšia navrhovaná zmena |
| --- | --- | --- |
| [1.07 Výber](https://lencys.github.io/wj-elements-idsk/#idsk-1-07), 2.06, 2.07, 3.02, 3.06 | Hodnota a zástupný text majú 14 px s `!important`. IDSK má 19 px na počítači a 16 px na mobile. | Sprístupniť spoločný token veľkosti písma hodnoty a zástupného textu. Zachovať miesto pre stavovú ikonu pri šípke. |
| [1.08 Zaškrtávanie](https://lencys.github.io/wj-elements-idsk/#idsk-1-08), 2.05, 2.16 | Políčko má okraj 1 px, vzor 2 px. Dlhý popis ho centruje. IDSK ho zarovnáva k prvému riadku. | Pridať hrúbku okraja a zarovnanie ovládača. Sprístupniť samostatnú časť políčka pre obrys fokusu. |
| [1.09 Rádio](https://lencys.github.io/wj-elements-idsk/#idsk-1-09), 2.04 | Rozmery aj typografiu možno zmeniť. Pri výbere má WJ hrubý prstenec, IDSK má stredovú bodku. | Voliteľný indikátor s vlastným rozmerom a farbou. Na obrys sprístupniť samostatný kruh. |
| [1.06 Viacriadkové pole](https://lencys.github.io/wj-elements-idsk/#idsk-1-06), 2.06 | Počítadlo je pod poľom. V predlohe je vpravo dole vnútri. Pri chybe chýba miesto pre ikonu. | Voliteľná poloha počítadla s rezervou pre text a slot pre stavovú ikonu. Limit funguje cez vlastnosť `maxLength` pred prvým vykreslením. |
| [1.11 Súbory](https://lencys.github.io/wj-elements-idsk/#idsk-1-11) | Vnorené tlačidlo si pri zameraní ponecháva natívny obrys. Chýba jednotný stav `disabled`. | Preniesť zakázanie na výber, pretiahnutie aj klávesnicu. Sprístupniť ovládanie fokusu tlačidla. Pridávanie a odoberanie už funguje. |
| [1.23 Záložky](https://lencys.github.io/wj-elements-idsk/#idsk-1-23) | Pri nedostatku miesta sa zobrazí ponuka s tromi bodkami. IDSK má názov a šípku. | Voliteľný slot alebo atribút pre názov a ikonu ponuky. |
| [1.29 Stránkovanie](https://lencys.github.io/wj-elements-idsk/#idsk-1-29) | Odlišné symboly a skracovanie dlhých radov strán. | Sloty pre predchádzajúcu a ďalšiu stranu, prípadne počet susedných strán. |
| [1.20 Vysvetlivka](https://lencys.github.io/wj-elements-idsk/#idsk-1-20) | Kliknutie a dotyk fungujú cez tlačidlo a `wje-popup`. Tvar hrotu sa líši. | Voliteľné nastavenie tvaru hrotu má nižšiu prioritu. |

## Čo funguje už dnes

- [light.css](../light.css) obsahuje farby, písmo, rozostupy a predvolené tokeny komponentov WJ Elements. [styles.css](../styles.css) upravuje HTML a rozloženie stránky. [custom.css](../custom.css) nastavuje tokeny pre konkrétne komponenty a ich varianty. [Štýly a ikony](../index.html#styly) zobrazujú aktuálne hodnoty vrátane všetkých siedmich farebných stupníc.
- Základné farby pochádzajú z IDSK 3.2.0. Medzistupne v `light.css` sme pre túto šablónu vypočítali lineárnou interpoláciou v priestore OKLab. Stupnice Primary a Complete používajú rovnakých šesť modrých odtieňov na rôznych pozíciách. Info kombinuje na každom stupni 85 % farby Contrast a 15 % farby Primary.
- V hlavnej navigácii má sivý obrys pri ukázaní myšou 5 px a farbu `#757575`. Oranžový fokus má 3 px, farbu `#d96e00` a posun 2 px. Pri súčasnom stave ostáva viditeľná sivá aj oranžová. Otvorená položka má modrú spodnú čiaru. V podmenu má položka modrý vnútorný obrys a podčiarknutie. Chybné pole si ponechá červený okraj `#c3112b` aj pri fokuse.
- `idsk-error-summary` prijíma zoznam dvojíc poľa a správy. Zameria súhrn a každý odkaz presunie fokus na neplatný prvok. Používa ho podnet aj rezervácia.
- `idsk-title-fields` spája `wje-select` a `wje-button`. Atribút `position` vyberie tituly pred menom alebo za ním. Obe vlastné značky sú v `examples/idsk-elements.js`.
- Krokovník skladá ukazovateľ priebehu, akordeón a odkazy. Informačné lišty skladajú trvalo otvorený `wje-toast` s ikonou, nadpisom a obsahom. Oznamovacia lišta používa kartu. Tabuľka používa sémantické HTML a ovládanie WJ. Rozloženie sekcií zabezpečuje CSS.
- Ilustrácie a texty sú mestské. Štátny znak aj logo MIRRI SR pochádzajú z predlohy IDSK. Ide o neoficiálnu ukážku. Identita, e-mail, podnety, súhlasy, rezervácia aj zmena zastupovania sú simulované. Fotografie zostanú v prehliadači.

## Spoločná hlavička a päta

Hlavička `idsk-header-bar` uvádza, že ide o ukážku. Z ponuky možno zmeniť jazyk jej informačného textu. Téma IDSK je zapnutá stále. Na konci stránky je jedna akcia **Späť hore** s ikonou, lišta `idsk-feedback-bar` a päta. Horný okraj lišty aj horný okraj päty tvoria samostatné čiary s hrúbkou 1 px a farbou `#bdbdbd`. Pri šírke 1 420 px má tlačidlo rozmer 127 × 45 px, lišta výšku 88 px a päta bez navigačných skupín 224 px. Pri 320 px má lišta výšku 207 px a päta 616 px.

Technický blok s názvom, zoznamom prvkov a odkazmi je na samostatnom riadku pod obsahom. Ak v súbore [index.html](../index.html) vynecháte riadok s `<aside id="example-notes" …></aside>`, zmizne aj jeho okraj a odsadenie. [Ukážka 404](404.png) a [rovnaká stránka po vynechaní bloku](404-clean.png).

## Ako čítať kontrolu

V exporte 58 stránok z Figmy bolo samostatne spracovaných 767 definícií vrátane vnorených prvkov a 31 inštancií šablón a ich častí. V počte sú aj opakované stavy, časti a varianty. Súbory s názvami komponentov, rozmermi a štýlmi sa porovnávali spolu s náhľadmi z lokálneho vykreslenia cez OpenPencil. Pri písme, prekrytí a vnorených inštanciách sa môže náhľad líšiť od Figmy.

Pri 1.05, 1.06 a 1.07 sme v Chrome samostatne preverili 100 kombinácií textu, dostupnosti, zamerania, otvorenia ponuky, chyby a polohy kurzora. V ôsmich prípadoch sa po začatí písania stratila chyba prázdneho poľa. Predloha zobrazuje aj chybu pri rozpracovanom texte. V ukážke je po vložení textu pravidlo povinnosti splnené. Iný výsledok môže poskytnúť formulár s ďalším pravidlom validácie.

Rozloženie každej stránky sme preverili v Chrome a WebKite pri šírkach 320, 390, 768, 1 024 a 1 420 px. Kontrola zahŕňala pretečenie stránky, načítanie značiek WJ, hlavný nadpis a ciele vnútorných odkazov. Testy mobilného zobrazenia prebehli v prehliadači so zmenšenou šírkou. Pri každej položke uvádzame konkrétne interakcie. Kontrola nepokrýva všetky kombinácie udalostí, fyzických zariadení ani opakovaných ukážok v návode. Doklad o zhode s IDSK alebo WCAG by vyžadoval samostatný audit.

## 1. Komponenty

### [1.01 Hlavička](https://lencys.github.io/wj-elements-idsk/#idsk-1-01)

Počet podkladov z Figmy – 67

- **Pred úpravou** — Ukážka len odkazovala na spoločnú hlavičku mesta. Chýbal variant elektronickej služby.
- **Po úprave** — Hlavička služby má hornú lištu s informáciou a jazykom SK/EN/DE, vyhľadávanie, správy, zvonček, profil s vysúvacím panelom aj menu WJ s podmenu. V tmavom menu má položka pri hover a focus oba obrysy súčasne.
- **Kontrola** — Chrome a WebKit, 320 – 1 440 px. Horná lišta má 121 alebo 49 px. Overené rozbalenie, výber jazyka klávesnicou aj kliknutím, Escape, správy, profil a podmenu. Súčasne nameraný sivý vonkajší tieň 5 px a oranžový obrys 3 px s odstupom 2 px.
- **Odlišnosť** — Jazyk sa mení len na hornej lište. Ukážkový profil používa iniciály, bez fotografie a skutočného prihlásenia.

### [1.02 Päta](https://lencys.github.io/wj-elements-idsk/#idsk-1-02)

Počet podkladov z Figmy – 8

- **Pred úpravou** — Bol k dispozícii iba presun na spoločnú pätu. Chýbali stĺpcové varianty navigácie.
- **Po úprave** — Pribudla zjednodušená päta aj navigácia v dvoch, troch a štyroch stĺpcoch s odkazmi a identitou mesta. Na mobile je predvolene zjednodušená.
- **Kontrola** — V oboch prehliadačoch sa pri každej z piatich volieb zobrazil správny počet skupín. Presun na pätu nastavil fokus na jej prvý odkaz.
- **Odlišnosť** — Päta používa logo MIRRI SR z predlohy, názvy prevádzkovateľa a správcu sú ukážkové.

### [1.03 Tlačidlo](https://lencys.github.io/wj-elements-idsk/#idsk-1-03)

Počet podkladov z Figmy – 66

- **Pred úpravou** — Niekoľko odkazových tlačidiel nepokrývalo farebné schémy, veľkosti ani stav pri stlačení.
- **Po úprave** — 13 textových a 5 ikonových tlačidiel ukazuje plné, obrysové a odkazové varianty vrátane kompaktných a bielych. Prepína sa rozmer aj dostupnosť. Stlačenie využíva natívny stav :active. Biele odkazy zostávajú pri hover čitateľné na tmavomodrom podklade.
- **Kontrola** — Chrome aj WebKit. Namerané rozmery všetkých piatich ikonových tlačidiel 49 × 49, 41 × 41 a 35 × 35 px. Overené popisy, zmena farby počas stlačenia a zakázanie tlačidiel. Pri hover ostal text oboch bielych tlačidiel biely na #072c66, pri stlačení modrý na #eff5fe.
- **Odlišnosť** — Ikony vychádzajú zo sady WJ. Na malej obrazovke sa textové varianty ukladajú pod seba.

### [1.04 Oznámenie o používaní cookies](https://lencys.github.io/wj-elements-idsk/#idsk-1-04)

Počet podkladov z Figmy – 8

- **Pred úpravou** — Prijatie bolo zvýraznené oproti odmietnutiu. Chýbal samostatný variant iba s nevyhnutnými cookies a zatvárateľné potvrdenia.
- **Po úprave** — Obe voľby majú rovnocenné obrysové tlačidlá. Súčasťou sú stav po prijatí a odmietnutí, nevyhnutné cookies, nastavenia aj vysúvacia lišta s prekrytím.
- **Kontrola** — Prijatie zmenilo obe voľby na true. Po zatvorení, znovuotvorení a odmietnutí v paneli boli obe false. Escape panel zavrel v oboch prehliadačoch.
- **Odlišnosť** — Voľba sa drží v pamäti ukážky. Prehliadač neukladá skutočný súhlas.

### [1.05 Textové pole](https://lencys.github.io/wj-elements-idsk/#idsk-1-05)

Počet podkladov z Figmy – 38

- **Pred úpravou** — Chýbala kombinácia povinného poľa, vysvetlivky, doplnkového textu a validácie.
- **Po úprave** — Popis s hviezdičkou a nápovedou, pokyny nad aj pod poľom, validácia s ikonou v slote end, náhľad adresy a zakázané pole mesta.
- **Kontrola** — V oboch prehliadačoch som overil prázdny vstup, návrat fokusu, chybu v slovenčine, vyplnenie adresy, náhľad a reset. Ďalšia kontrola v Chrome zahŕňala 38 stavov poľa podľa predlohy na šírkach 320 a 1 420 px.
- **Odlišnosť** — Popis a pomocný text sa skladajú cez label a wje-tooltip. WJ zobrazuje chybu pri poli pred doplnkovým textom. Pri vypĺňaní povinného poľa zanikne chyba hneď po vložení platného textu. Vo Figme sú aj varianty s chybou počas písania.

### [1.06 Viacriadkové textové pole](https://lencys.github.io/wj-elements-idsk/#idsk-1-06)

Počet podkladov z Figmy – 38

- **Pred úpravou** — Chýbal celý príklad s vysvetlivkou, chybou a neprístupnou poznámkou.
- **Po úprave** — Povinný opis poruchy, popis, nápoveda, texty k poľu, počítadlo, limit 100 znakov cez vlastnosť maxLength, validácia, náhľad a zakázaný variant.
- **Kontrola** — Chrome aj WebKit zobrazili chybu, náhľad a vymazanie. Pri vložení 101 znakov sa vložilo 100 a reset vrátil počítadlo na 0/100. Ďalšia kontrola v Chrome zahŕňala 38 stavov poľa podľa predlohy na šírkach 320 a 1 420 px.
- **Odlišnosť** — WJ zobrazuje počítadlo pod poľom a nemá slot na chybovú ikonu vnútri poľa. Pri vypĺňaní povinného poľa zanikne chyba hneď po vložení platného textu. Vo Figme sú aj varianty s chybou počas písania.

### [1.07 Rozbaľovací zoznam](https://lencys.github.io/wj-elements-idsk/#idsk-1-07)

Počet podkladov z Figmy – 34

- **Pred úpravou** — Výber dňa nemal príklad povinnej voľby, chyby a zakázaného poľa.
- **Po úprave** — Pribudli nápoveda, pomocné texty, kontrola povinnej hodnoty, nedostupný deň, reakcia na výber, vymazanie a zakázané pracovisko.
- **Kontrola** — V oboch prehliadačoch som overil chybu prázdnej voľby, otvorenie ponuky, stredu s údajom 8.00 – 17.00 a reset na prázdny výber. Ďalšia kontrola v Chrome zahŕňala 24 stavov poľa podľa predlohy na šírkach 320 a 1 420 px.
- **Odlišnosť** — WJ má hodnotu a zástupný text pevne nastavené na 14 px s !important. IDSK používa 16 alebo 19 px. Chýba samostatný slot na chybovú ikonu vedľa šípky.

### [1.08 Zaškrtávacie pole](https://lencys.github.io/wj-elements-idsk/#idsk-1-08)

Počet podkladov z Figmy – 14

- **Pred úpravou** — Jednoduchý zoznam bez opisov nepokrýval zakázané začiarknuté ani nezačiarknuté možnosti.
- **Po úprave** — Ku každej voliteľnej téme pribudol pomocný text. Doplnené sú oba zakázané stavy a prehľad vybraných tém.
- **Kontrola** — Začiarknutie prvej témy, náhľad a vymazanie fungovali v Chrome aj WebKite. Vizuálne overené obe zakázané možnosti a kombinácia hover a focus na štvorčeku.
- **Odlišnosť** — Štvorček WJ má pevný okraj 1 px oproti 2 px v predlohe.

### [1.09 Prepínacie pole](https://lencys.github.io/wj-elements-idsk/#idsk-1-09)

Počet podkladov z Figmy – 14

- **Pred úpravou** — Chýbali doplnkové texty a statické príklady oboch zakázaných stavov.
- **Po úprave** — Voľby spôsobu dopravy majú pomocné texty. Výber zobrazí pokyn k návšteve. Ukážka obsahuje zakázanú možnosť s výberom aj bez neho.
- **Kontrola** — Overený výber Pešo, výsledný pokyn a vymazanie v oboch prehliadačoch. Vizuálne overené oba zakázané stavy aj kombinácia hover a focus na krúžku.
- **Odlišnosť** — WJ kreslí vybranú možnosť hrubším prstencom. IDSK má samostatnú stredovú bodku.

### [1.10 Prehľad s chybovými hláseniami](https://lencys.github.io/wj-elements-idsk/#idsk-1-10)

Počet podkladov z Figmy – 2

- **Pred úpravou** — Súhrn s ružovým pozadím a ľavým pásom nezodpovedal bielej karte s červeným rámom, ikonou a odkazmi.
- **Po úprave** — Ukážka využíva spoločný idsk-error-summary s hrubšou ľavou hranou, ikonou a tromi odkazmi na nevyplnené WJ polia. Na mobile je ikona nad nadpisom.
- **Kontrola** — Prázdny formulár vytvoril tri odkazy. Prvý preniesol fokus na názov. Po doplnení troch polí sa v oboch prehliadačoch súhrn skryl a zobrazilo sa potvrdenie.
- **Odlišnosť** — Tvar výstražnej ikony vychádza z dostupnej sady WJ.

### [1.11 Pole na nahratie súboru](https://lencys.github.io/wj-elements-idsk/#idsk-1-11)

Počet podkladov z Figmy – 23

- **Pred úpravou** — Ukážka zobrazovala názov fotografie a jej odstránenie. Chýbalo odlíšenie plochy na presun súboru od jednoduchého výberu a náhľad.
- **Po úprave** — Jednoduchý výber aj plocha na presun súborov umožňujú pridať tri fotografie. Každá má náhľad, priebeh čítania a samostatné odstránenie. Rezervácia využíva rovnakú ukážku s jednou prílohou.
- **Kontrola** — Chrome a WebKit. Dve PNG a jeden odmietnutý TXT, prekročenie limitu, tretí súbor, odstránenie prostredného a doplnenie ďalšieho. V 3.06 – 3.08 overená jedna príloha, jej názov v súhrne aj odstránenie.
- **Odlišnosť** — Súbory zostávajú v prehliadači. Priebeh ukazuje ich čítanie. WJ neposkytuje stav disabled ani vlastný obsah tlačidla. Vnorené tlačidlo si zachováva aj natívny fokus.

### [1.12 Akordeón](https://lencys.github.io/wj-elements-idsk/#idsk-1-12)

Počet podkladov z Figmy – 8

- **Pred úpravou** — Akordeón obsahoval len titulky a odpovede bez opisov a štítkov.
- **Po úprave** — Pribudla položka s dvoma štítkami a opisom, druhá s opisom a tretia len s titulkom. WJ podporuje nezávislé otvorenie viacerých položiek.
- **Kontrola** — Enter otvoril a medzerník zatvoril prvú položku. Aria-expanded sa v Chrome aj WebKite zmenilo z true na false. Na mobile som overil zalomenie štítkov.
- **Odlišnosť** — Štítky využívajú dostupné varianty WJ. Rozloženie šípky a obsahu riadi wje-accordion-item.

### [1.13 Omrvinková navigácia](https://lencys.github.io/wj-elements-idsk/#idsk-1-13)

Počet podkladov z Figmy – 4

- **Pred úpravou** — Krátka cesta na mobile ustúpila tlačidlu späť, hoci IDSK používa viacriadkovú cestu.
- **Po úprave** — Päť úrovní s oddelenými odkazmi sa v téme IDSK zalamuje. Mimo témy zostáva spoločný mobilný návrat.
- **Kontrola** — Chrome aj WebKit zobrazili päť úrovní. Výber Šablóny stránok otvoril #sablony.
- **Odlišnosť** — Oddeľovač vychádza z ikony WJ.

### [1.14 Informačná lišta](https://lencys.github.io/wj-elements-idsk/#idsk-1-14)

Počet podkladov z Figmy – 8

- **Pred úpravou** — Lišty mali iný pomer hrúbok okrajov a ikona zostávala naľavo aj na úzkej obrazovke.
- **Po úprave** — Doplnená paleta štyroch stavov, rámy so silnejšou ľavou hranou, rozostupy, šírka do 740 px a presun ikony nad nadpis na mobile.
- **Kontrola** — V oboch prehliadačoch som vizuálne porovnal štyri stavy a overil odkaz z informácie o zbere na #odpad.
- **Odlišnosť** — Plné ikony zo sady WJ majú mierne odlišné tvary ako v predlohe.

### [1.15 Lišta spätnej väzby](https://lencys.github.io/wj-elements-idsk/#idsk-1-15)

Počet podkladov z Figmy – 4

- **Pred úpravou** — Voľba Nie otvárala formulár. Chýbalo samostatné hlásenie chyby a odoslaný stav s ikonou.
- **Po úprave** — Obe voľby vedú na poďakovanie so zelenou ikonou. Akcia Oznámte chybu otvára nezávislý formulár. Spoločná lišta patrí všetkým stránkam. Pri otvorení inej stránky sa jej stav resetuje.
- **Kontrola** — V oboch prehliadačoch som vyskúšal Nie, návrat k výberu, Áno, formulár a potvrdenie hlásenia. Stav po hodnotení som overil aj v 3.06.
- **Odlišnosť** — Spätná väzba a oznámenie zostávajú v prehliadači bez prenosu na server.

### [1.16 Oznamovacia lišta](https://lencys.github.io/wj-elements-idsk/#idsk-1-16)

Počet podkladov z Figmy – 8

- **Pred úpravou** — Dostupný bol len jeden modrý oznam so zatváraním.
- **Po úprave** — Chyba, upozornenie, úspech a informácia majú farebne odlíšené pozadia, ikony, odkazy, zatvorenie a obnovenie. Na mobile je obsah pod ikonou a krížikom.
- **Kontrola** — V oboch prehliadačoch som zatvoril jednotlivo všetky štyri lišty a overil ich hromadné obnovenie.
- **Odlišnosť** — Ikony sú zo sady WJ. Oznamy v katalógu sú obmedzené na šírku obsahového stĺpca.

### [1.17 Kartička](https://lencys.github.io/wj-elements-idsk/#idsk-1-17)

Počet podkladov z Figmy – 6

- **Pred úpravou** — Na jedinej vodorovnej karte bol odkazom iba nadpis. Chýbal dátum aj odznaky.
- **Po úprave** — Dve zvislé a jedna vodorovná karta obsahujú obrázok, dátum a odznaky. Celá plocha je odkaz s výrazným hoverom a fokusom. Na mobile je obrázok hore.
- **Kontrola** — V Chrome aj WebKite som aktivoval kartu klávesom Enter a overil prechod na Parkovanie. Skontroloval som skladanie kariet od 320 do 1 380 px.

### [1.18 Rázcestník](https://lencys.github.io/wj-elements-idsk/#idsk-1-18)

Počet podkladov z Figmy – 20

- **Pred úpravou** — Štyri interné odkazy mali iba hornú ikonu.
- **Po úprave** — Šesť rázcestníkov ukazuje interný aj externý cieľ, ikonu hore, vľavo aj variant bez ikony. Úzky displej presunie bočnú ikonu nad názov.
- **Kontrola** — Na dvoch susedných kartách som skontroloval sivý hover aj oranžový fokus po Tab. Enter otvoril Trvalý pobyt.

### [1.19 Dátová lišta](https://lencys.github.io/wj-elements-idsk/#idsk-1-19)

Počet podkladov z Figmy – 4

- **Pred úpravou** — Dva riadky upraviteľnej adresy neukazovali popis ani údaje bez možnosti úprav.
- **Po úprave** — Dátová lišta má modrý ľavý okraj, ikonu, popis a tri riadky adresy. Akcie sa na mobile presunú pod údaje. Druhá lišta je len na čítanie.
- **Kontrola** — Prázdne povinné pole vyvolalo chybu. Po oprave som uložil novú ulicu, odstránil adresu a obnovil ju so zmenenou ulicou.
- **Odlišnosť** — Ukážka neobsahuje odoslanie hlásenia chyby správcovi externého registra.

### [1.20 Vysvetlivka](https://lencys.github.io/wj-elements-idsk/#idsk-1-20)

Počet podkladov z Figmy – 12

- **Pred úpravou** — Vysvetlenie sa ukazovalo iba pod odkazom. Dotyk mohol aktivovať aj navigáciu.
- **Po úprave** — Samostatná ikona otvára wje-popup v štyroch smeroch. Na mobile sa bublina prispôsobí šírke displeja a voľnému miestu. Sezónna karta má neaktívnu ikonu.
- **Kontrola** — Overil som zákaz aktivácie piatej ikony, pri štyroch polohách otvorenie, okraje displeja a Escape. Pri 390 px som overil aj opakovaný dotyk a medzerník.
- **Odlišnosť** — Otvorenie kliknutím a dotykom zabezpečuje kombinácia wje-button a wje-popup. Tvar šípky sa mierne líši.

### [1.21 Oddeľovač](https://lencys.github.io/wj-elements-idsk/#idsk-1-21)

Počet podkladov z Figmy – 2

- **Pred úpravou** — Čiary hrubé 1 a 3 px nerozlišovali význam predelu.
- **Po úprave** — Tematický predel hr má hrúbku 2 px a farbu #757575. Dekoratívny wje-divider má 1 px, farbu #bdbdbd a je skrytý pre čítačky.
- **Kontrola** — Chrome aj WebKit potvrdili vypočítané výšky 2 a 1 px aj obe farby.

### [1.22 Vysvetlivka označenia povinných polí](https://lencys.github.io/wj-elements-idsk/#idsk-1-22)

Počet podkladov z Figmy – 7

- **Pred úpravou** — Čierna hviezdička legendy sa nezhodovala s červenou pri poli. Chýbalo slovné označenie.
- **Po úprave** — Legenda aj povinné pole majú červenú hviezdičku. Prepínač ju nahradí slovom „povinné“ a skryje legendu. Mesto a mestská časť ukazujú sivé povinné aj nepovinné označenie zakázaných polí.
- **Kontrola** — Overil som farbu #c3112b, odmietnutie prázdneho e-mailu, prijatie platného e-mailu, dve zakázané polia a zmenu označenia pri e-maile aj meste.

### [1.23 Záložky](https://lencys.github.io/wj-elements-idsk/#idsk-1-23)

Počet podkladov z Figmy – 44

- **Pred úpravou** — Tri krátke záložky neukazovali pretečenie ani orámovanie aktívneho panelu.
- **Po úprave** — Štyri aktívne možnosti a zakázaná záložka Rezervácie majú orámovanie, zvýraznenie výberu, hover a fokus. Pri nedostatku miesta sa ďalšie položky presúvajú do menu.
- **Kontrola** — Overil som zmenu panelu klikom, šípkou, Home a End. Rezervácie nešlo aktivovať ani klikom ani cez End. Na 320 px som cez menu otvoril Bezbariérový prístup.
- **Odlišnosť** — WJ označuje menu tromi bodkami. IDSK má rozbaľovaciu záložku s textom a šípkou.

### [1.24 Modálne okno](https://lencys.github.io/wj-elements-idsk/#idsk-1-24)

Počet podkladov z Figmy – 11

- **Pred úpravou** — Jednoduché informačné okno nemalo vstupy, dlhý obsah ani viacero akcií.
- **Po úprave** — Krátky formulár e-mailu aj dlhší formulár adresy majú vysvetlivku, slovenské zatvorenie, vymazanie, zrušenie a uloženie až po validácii.
- **Kontrola** — Po vyplnení e-mailu som uložil údaje a overil výpis. Dlhý formulár som otvoril na mobile aj desktope a zavrel cez Escape.
- **Odlišnosť** — Posuvník a prechod pri otvorení zostávajú štandardné pre WJ a daný prehliadač.

### [1.25 Štítok a odznak](https://lencys.github.io/wj-elements-idsk/#idsk-1-25)

Počet podkladov z Figmy – 38

- **Pred úpravou** — Tri statické štítky a tri základné odznaky neukazovali výber ani zakázaný stav.
- **Po úprave** — Deväť farebných tém filtruje zoznam služieb. Prepínacie wje-button menia krúžok na zaškrtnutie, wje-badge označujú výsledky a Archív je zakázaný. Výber S, M a L mení veľkosť štítkov aj odznakov.
- **Kontrola** — Po výbere jednej témy zostala jedna služba. Opakovaným dotykom som obnovil všetkých deväť. V oboch prehliadačoch som zmeral zhodné výšky štítka aj odznaku 25, 28 a 36 px.

### [1.26 Krokovník](https://lencys.github.io/wj-elements-idsk/#idsk-1-26)

Počet podkladov z Figmy – 26

- **Pred úpravou** — Tri nezávislé rozbaľovacie popisy sa nesprávali ako navigácia vo formulári.
- **Po úprave** — Jeden rozbaľovací krokovník zobrazuje postup, aktuálny krok, dokončené polia a zhrnutie. Päť vstupov zachová hodnoty pri preskakovaní. Šesť krokov je na širokom displeji v dvoch stĺpcoch.
- **Kontrola** — Po prechode na druhý krok ukazoval pruh 33 %. Po zadaní adresy a priamom prechode na zhrnutie zostala hodnota zachovaná aj pôvodná adresa stránky.
- **Odlišnosť** — V tejto ukážke sa kroky menia lokálne bez obnovy stránky. Každý krok nemá vlastnú adresu URL.

### [1.27 Odkaz](https://lencys.github.io/wj-elements-idsk/#idsk-1-27)

Počet podkladov z Figmy – 56

- **Pred úpravou** — Ukážka mala jednoduchý interný a externý odkaz bez sťahovania či tmavého pozadia.
- **Po úprave** — Tri veľkosti a farebné kontexty ukazujú interné aj externé odkazy, otvorenie súboru, stiahnutie SVG s veľkosťou a živé vysielanie s ikonou.
- **Kontrola** — V oboch prehliadačoch som cez lokálny HTTP server overil stiahnutie radnica.svg. Pri priamom otvorení HTML zo súboru prehliadače SVG namiesto stiahnutia otvorili.
- **Odlišnosť** — Ukážka nekombinuje každý typ odkazu so všetkými veľkosťami a pozadiami. Prehrávanie na externej stránke nebolo testované.

### [1.28 Tabuľka](https://lencys.github.io/wj-elements-idsk/#idsk-1-28)

Počet podkladov z Figmy – 39

- **Pred úpravou** — Statická tabuľka dní a hodín mala iba dva stĺpce, bez triedenia a detailu.
- **Po úprave** — Tri stĺpce majú hlavičky s triedením, smerové značky a vpravo zarovnané časy. Rozbaľovacie riadky dopĺňa obyčajný riadok pre nestránkový deň.
- **Kontrola** — Dvakrát som zmenil poradie podľa času zatvorenia, overil aria-sort a rozbalil detail prvého riadka. Ani pri 320 px nebolo treba vodorovne rolovať.
- **Odlišnosť** — Použitá je sémantická HTML tabuľka s ovládaním cez wje-button. Neobsahuje všetky kombinácie stavov jednotlivých buniek.

### [1.29 Paginácia](https://lencys.github.io/wj-elements-idsk/#idsk-1-29)

Počet podkladov z Figmy – 62

- **Pred úpravou** — Krátky zoznam bez priamej voľby strany a veľkosti dávky po zmene strany strácal fokus.
- **Po úprave** — Na 120 termínoch funguje číslovanie, preskočenie na zvolenú stranu, chyba pri neplatnom čísle a voľba počtu položiek. Fokus po zmene prejde na nadpis výsledkov.
- **Kontrola** — Overil som druhú aj poslednú stranu, odmietnutie strany 17 z 12 a zmenu z 10 na 20 položiek. Enter v poli na 390 px otvoril štvrtú stranu s termínmi 31 až 40.
- **Odlišnosť** — WJ používa symboly ‹ a › namiesto šípok ← a → a inak skracuje dlhý rad strán. Aktuálna strana sa neukladá do URL.

### [1.30 Tlačidlo Späť hore](https://lencys.github.io/wj-elements-idsk/#idsk-1-30)

Počet podkladov z Figmy – 3

- **Pred úpravou** — Obrysové tlačidlo bolo zarovnané vľavo.
- **Po úprave** — Plné tmavomodré tlačidlo so šípkou a zaoblenými hornými rohmi je na pravom okraji pod obsahom.
- **Kontrola** — Kliknutím som na mobile aj desktope overil návrat na začiatok stránky so scrollY rovným nule.

### [1.31 Preskočiť na hlavný obsah](https://lencys.github.io/wj-elements-idsk/#idsk-1-31)

Počet podkladov z Figmy – 4

- **Pred úpravou** — V ukážke bol odkaz stále viditeľný a preskakoval iba lokálne skratky.
- **Po úprave** — Ukážka zameria skutočný prvý odkaz v hlavičke. Pri fokuse sa zobrazí svetlomodrý pruh a oranžový obrys textu. Enter preskočí hlavičku a navigáciu.
- **Kontrola** — Po zobrazení odkazu som stlačil Enter a overil fokus na hlavnom obsahu aj zachovanie pôvodnej trasy v oboch prehliadačoch.

### [1.32 Bočný obsah](https://lencys.github.io/wj-elements-idsk/#idsk-1-32)

Počet podkladov z Figmy – 15

- **Pred úpravou** — Tri statické odkazy sa na mobile iba presunuli nad obsah. Aktuálna kapitola nebola viditeľná.
- **Po úprave** — Prichytený bočný obsah zvýrazňuje aktuálnu kapitolu modrou čiarou a aria-current. Na mobile sa rozbalí zoznam s aktuálnym názvom a po výbere sa zatvorí.
- **Kontrola** — Na desktope aj cez rozbaľovacie menu pri 320 px som vybral druhú kapitolu a overil fokus jej nadpisu aj zachovanie adresy ukážky.
- **Odlišnosť** — Príklad demonštruje správanie obsahu bez súčasného skrývania spoločnej hlavičky. Všetky tri kapitoly sú dostupné.

## 2. Vzory

### [2.01 Obal stránky](https://lencys.github.io/wj-elements-idsk/#idsk-2-01)

Počet podkladov z Figmy – 2

- **Pred úpravou** — Za obsahom chýbala spoločná výzva na hodnotenie pred pätou.
- **Po úprave** — Obal stránky používa hlavičku mesta, obsah klientskeho centra, návrat hore, spätnú väzbu a pätu. Na mobile je kontakt pod textom.
- **Kontrola** — Chrome a WebKit, 320 až 1 420 px. Overené hodnotenie Áno aj Nie a návrat hore.
- **Odlišnosť** — Veľká predloha zobrazuje prihláseného používateľa. Ukážka mesta začína ako verejný portál s vlastnou identitou a navigáciou katalógu.

### [2.02 Základná sekcia](https://lencys.github.io/wj-elements-idsk/#idsk-2-02)

Počet podkladov z Figmy – 2

- **Pred úpravou** — Nadpis, obyčajný odsek a zoznam rozdeľovala čiara s rovnakými medzerami.
- **Po úprave** — Nadpis a úvod sú v samostatnom bloku do 740 px. Obsah oddeľuje medzera 40 px na počítači a 30 px na mobile.
- **Kontrola** — Na šírkach 320, 390, 768, 1 024 a 1 420 px bez pretekania. Tlačidlo otvorilo nový podnet.
- **Odlišnosť** — Výšku pôvodného prázdneho bloku určuje skutočný zoznam a akcie.

### [2.03 Navigácia formulárovými krokmi](https://lencys.github.io/wj-elements-idsk/#idsk-2-03)

Počet podkladov z Figmy – 4

- **Pred úpravou** — Vstavaný krokovník dopĺňal indikátory a používal odlišné tlačidlá i poradie.
- **Po úprave** — Dvojica WJ tlačidiel Späť a Pokračovať sa v závere zmení na Späť a Odoslať. Na mobile je primárna akcia hore.
- **Kontrola** — Chrome a WebKit. Výška akcií 49 px, na mobile šírka 290 px a medzera 15 px. Overené výber, návrat, odoslanie, sivý hover aj oranžový fokus.
- **Odlišnosť** — Ikony sú zo sady WJ. Šírky na počítači vychádzajú zo skutočných popisov a ikon.

### [2.04 Výberová otázka](https://lencys.github.io/wj-elements-idsk/#idsk-2-04)

Počet podkladov z Figmy – 4

- **Pred úpravou** — Chýbal popis, vysvetlivky a chybový stav celej otázky.
- **Po úprave** — Dve voľby, popis, povinná hviezdička a ikony pomoci. Pri chybe je pri otázke červený pás a správa pod možnosťami.
- **Kontrola** — Prázdne odoslanie, voľba pošty, reset, pomoc a Escape. V oboch prehliadačoch priemer 40 a 24 px, hover 5 px a fokus 3 px.
- **Odlišnosť** — WJ zobrazuje vlastný tvar označeného rádia a bublinu s vysvetlením.

### [2.05 Zaškrtávacia otázka](https://lencys.github.io/wj-elements-idsk/#idsk-2-05)

Počet podkladov z Figmy – 4

- **Pred úpravou** — Tri možnosti nemali označenie povinnosti, vysvetlivky ani skupinovú chybu.
- **Po úprave** — Dve nezávislé políčka so spoločným nadpisom, popisom, pomocou a hlásením pri prázdnom výbere.
- **Kontrola** — Prázdny a dvojitý výber, reset, otvorenie a zatvorenie pomoci. V Chrome a WebKite rozmer 40 a 24 px, overený hover aj fokus.
- **Odlišnosť** — Políčko WJ má pevný okraj 1 px. IDSK má 2 px.

### [2.06 Skupina vstupných polí](https://lencys.github.io/wj-elements-idsk/#idsk-2-06)

Počet podkladov z Figmy – 2

- **Pred úpravou** — Príklad obsahoval iba tri krátke polia na meno a titul.
- **Po úprave** — Skupina obsahuje miesto, viacriadkový opis a výber oblasti. Popisy, pomôcky, doplnkové texty a limit 100 znakov zodpovedajú skladbe predlohy.
- **Kontrola** — Polia široké 400, 640 a 400 px, na mobile 290 px. V Chrome aj WebKite zadaných 115 znakov, prijatých 100, po resete 0/100. Overená kontrola a výsledok.
- **Odlišnosť** — Počítadlo WJ je pod poľom namiesto pravého dolného rohu v poli. Výber používa pevnú veľkosť textu 14 px.

### [2.07 Adresa](https://lencys.github.io/wj-elements-idsk/#idsk-2-07)

Počet podkladov z Figmy – 4

- **Pred úpravou** — Chýbala krajina, výber obce, dve čísla domu a režim bez ulice.
- **Po úprave** — Krajina a obec používajú wje-select. Bez ulice sa skryje ulica aj orientačné číslo a súpisné číslo sa stane povinné.
- **Kontrola** — Oba režimy, skryté polia vo FormData, nesprávne PSČ a reset. Súpisné číslo 199 alebo 400 px, orientačné 181 px. Na mobile polia po 290 px.
- **Odlišnosť** — Vybraná hodnota aj zástupný text vo wje-select majú pevných 14 px. Zoznam ukazuje Slovensko a tri vzorové obce.

### [2.08 Kontaktné informácie](https://lencys.github.io/wj-elements-idsk/#idsk-2-08)

Počet podkladov z Figmy – 2

- **Pred úpravou** — E-mail bol prvý, telefón nepovinný a pri poliach chýbali pokyny k formátu.
- **Po úprave** — Telefón aj e-mail sú povinné, so samostatným popisom formátu medzi názvom a poľom.
- **Kontrola** — Obe polia široké 400 a 290 px. Overené povinné údaje, chybný e-mail, platná dvojica, reset, hover a fokus.
- **Odlišnosť** — Ukážka používa slovenskú predvoľbu +421. Neoveruje existenciu telefónu ani adresy.

### [2.09 Akordeónový zoznam](https://lencys.github.io/wj-elements-idsk/#idsk-2-09)

Počet podkladov z Figmy – 6

- **Pred úpravou** — Tri krátke otázky a dve samostatné tlačidlá nahrádzali zoznam s jedným prepínačom.
- **Po úprave** — Dve sekcie majú nadpis, odznaky, popis a obsah. Jedno tlačidlo otvorí alebo zatvorí všetko a reaguje aj na jednotlivé zmeny.
- **Kontrola** — V Chrome a WebKite otvorenie a zatvorenie oboch sekcií, individuálny Enter a zmena popisu tlačidla. Na mobile je tlačidlo pod úvodom.
- **Odlišnosť** — Odznaky a počet odsekov sa riadia obsahom mesta, preto sa výšky líšia.

### [2.10 Hlavná sekcia](https://lencys.github.io/wj-elements-idsk/#idsk-2-10)

Počet podkladov z Figmy – 2

- **Pred úpravou** — Hlavná sekcia mala iba jeden text a obrázok na mobile nasledoval za akciami.
- **Po úprave** — Úvod, sprievodný text a dve WJ akcie. Na veľkej obrazovke je ilustrácia vpravo, na malej nad nadpisom.
- **Kontrola** — Chrome a WebKit. Sekcia na počítači vysoká 512 px, obrázok 451 × 392 px, na mobile 290 × 260 px. Overený odkaz na pobyt.
- **Odlišnosť** — Mestská ilustrácia nahrádza zástupný obrázok. Dĺžka slovenského textu ovplyvňuje výšku na mobile.

### [2.11 Obsahová sekcia](https://lencys.github.io/wj-elements-idsk/#idsk-2-11)

Počet podkladov z Figmy – 6

- **Pred úpravou** — Namiesto párov textu s obrázkom bola len trasa so zoznamom a bočnou kartou.
- **Po úprave** — Dve sekcie ukazujú odkaz aj dvojicu sekundárnych akcií. Výmena strán na počítači sprístupní obe orientácie. Na mobile je vždy prvý obrázok.
- **Kontrola** — Na počítači overené obe orientácie pre oba typy akcie, na mobile oba zvislé varianty. Tlačidlo otvorilo parkovanie.
- **Odlišnosť** — V oboch variantoch sú ilustrácie mesta a ikony WJ.

### [2.12 Odkazová sekcia](https://lencys.github.io/wj-elements-idsk/#idsk-2-12)

Počet podkladov z Figmy – 2

- **Pred úpravou** — Jeden stĺpec s tromi odkazmi a šípkami nemal samostatný úvod.
- **Po úprave** — Vľavo je nadpis, úvod a väčší odkaz. Vpravo je päť externých odkazov s ikonou. Na mobile sú pod úvodom.
- **Kontrola** — Chrome a WebKit. Overených päť cieľov v značkách, hover a fokus odkazu aj prechod k štýlom. Externé stránky sa pri teste neotvárali.
- **Odlišnosť** — Použité sú existujúce odkazy na dokumentáciu, návrh a zdrojové súbory projektu.

### [2.13 Kartová mriežka](https://lencys.github.io/wj-elements-idsk/#idsk-2-13)

Počet podkladov z Figmy – 7

- **Pred úpravou** — Tri jednoduché karty nemali ilustráciu, dátum, horizontálny variant ani stránkovanie.
- **Po úprave** — Na počítači je jedna vodorovná karta a dve trojice zvislých. Na mobile začína zoznam tromi kartami. Pridané vodorovné riadky, Zobraziť viac a stránkovanie.
- **Kontrola** — Chrome a WebKit. Overené rozbalenie, zbalenie, prepínanie riadkov na počítači, ďalšia strana, zmena počtu kariet, hover a fokus.
- **Odlišnosť** — Ukážka má 10 oznamov. Počet strán a voľby veľkosti strany vychádzajú z údajov. Šípky stránkovania používa WJ.

### [2.14 Rázcestníková mriežka](https://lencys.github.io/wj-elements-idsk/#idsk-2-14)

Počet podkladov z Figmy – 7

- **Pred úpravou** — Jediný rad štyroch služieb mal rovnakú ikonu aj na mobile. Chýbali ďalšie riadky a stránkovanie.
- **Po úprave** — Dva rady po štyri služby, voliteľné dlhé riadky a mobilný zoznam bez úvodnej ikony. Pod mriežkou je prepínateľný odkaz alebo stránkovanie.
- **Kontrola** — Prvý pohľad so 8 alebo 4 položkami. Overené stránkovanie, zmena veľkosti strany, vodorovný variant, hover, fokus a lokálne ciele.
- **Odlišnosť** — Počet strán vychádza z 12 ukážkových služieb. Rozmery kariet sa prispôsobujú dĺžke popisov.

### [2.15 Sekcia zhrnutie](https://lencys.github.io/wj-elements-idsk/#idsk-2-15)

Počet podkladov z Figmy – 6

- **Pred úpravou** — Kontaktné údaje sa dali upraviť, ale bez samostatného kroku príloh a riadkov na sťahovanie.
- **Po úprave** — Dve upraviteľné časti s tromi riadkami, oddeľovačmi a stiahnuteľnými súbormi. Na mobile sa odkazy zalomia v druhom stĺpci.
- **Kontrola** — Chybný a platný e-mail, uloženie aj zrušenie zmien, odobratie a obnovenie príloh. Chrome a WebKit stiahli radnica.svg.
- **Odlišnosť** — Prílohy sa vyberajú zo vzorových súborov. Stiahnutie je overené cez HTTP, pri otvorení cez file:// môže prehliadač obrázok zobraziť.

### [2.16 Vyhlásenie](https://lencys.github.io/wj-elements-idsk/#idsk-2-16)

Počet podkladov z Figmy – 2

- **Pred úpravou** — Okolo jedného políčka boli ďalšie nadpisy a samostatný blok chyby.
- **Po úprave** — Viacriadkové vyhlásenie s povinnou hviezdičkou a jednou chybou pod ním. Pri chybe pribúda ľavý pás a celkové odsadenie 25 px.
- **Kontrola** — Prázdne odoslanie, potvrdenie, reset a kláves medzera. V Chrome a WebKite bol obrys na strede textu aj pri chybe a šírke 320 px.
- **Odlišnosť** — WJ zarovnáva políčko na stred textu namiesto prvého riadka. Bez CSS anchor má pri chybe obrys celá skupina. Tento náhradný stav sa v testovaných prehliadačoch neuplatnil.

## 3. Šablóny

### [3.01 Bočné menu hlavičky](https://lencys.github.io/wj-elements-idsk/#idsk-3-01)

Počet podkladov z Figmy – 8

- **Pred úpravou** — Bočný panel mal len navigáciu a stručný profil.
- **Po úprave** — Panel má šírku do 320 px. Dá sa otvoriť pre návštevníka aj s profilom, zmeniť zastupovanie, odhlásiť sa a hľadať služby.
- **Kontrola** — Otvorenie oboch variantov, prepnutie zastupovania, odhlásenie, Escape, návrat fokusu a vyhľadanie parkovania cez Enter.
- **Odlišnosť** — Prihlásenie a zmena zastupovania sú simulované. Obsah ponuky je mestský.

### [3.02 Pridávanie a odoberanie polí](https://lencys.github.io/wj-elements-idsk/#idsk-3-02)

Počet podkladov z Figmy – 16

- **Pred úpravou** — Titul sa zadával do textového poľa. V návrhu je samostatný výber pred menom a za menom.
- **Po úprave** — Dva idsk-title-fields skladajú wje-select a tlačidlá. Riadky možno pridávať a odoberať. Odstránenie sa zobrazí až pri viacerých riadkoch.
- **Kontrola** — Výber Ing. a PhD., pridanie riadkov na oboch stranách, odstránenie titulu a kontrola výsledného mena.
- **Odlišnosť** — Zoznam titulov je ilustračný. Platí rovnaké obmedzenie typografie výberu ako pri 1.07.

### [3.03 Nastavenia cookies](https://lencys.github.io/wj-elements-idsk/#idsk-3-03)

Počet podkladov z Figmy – 2

- **Pred úpravou** — Chýbalo vysvetlenie povinnosti pri voľbe nevyhnutných cookies.
- **Po úprave** — Tri kategórie majú popisy, povinná je označená a zablokovaná. Nepovinné voľby sa zdieľajú s lištou 1.04.
- **Kontrola** — Zmena analytickej voľby, uloženie, otvorenie lišty a návrat do nastavení.
- **Odlišnosť** — Súhlas sa drží len do obnovenia stránky. Ukážka nič nemeria.

### [3.04 Chyba 404](https://lencys.github.io/wj-elements-idsk/#idsk-3-04)

Počet podkladov z Figmy – 4

- **Pred úpravou** — Portál a služba mali veľmi podobný obsah aj akcie.
- **Po úprave** — [Portál](https://lencys.github.io/wj-elements-idsk/#idsk-3-04) má päť odporúčaní a tri akcie. [Služba](https://lencys.github.io/wj-elements-idsk/#idsk-3-04-sluzba) používa na veľkej obrazovke hlavičku s profilom a tie isté tri akcie. Na mobile obsahuje tri odporúčania, návrat ku kroku a nový začiatok. Mobilná akcia Nahlásiť problém otvorí formulár spätnej väzby.
- **Kontrola** — Na šírke 1 420 px má lišta Odporúčané akcie 1 120 × 225 px. Na 320 px má [portál](404-mobile.png) 290 × 351 px a služba 290 × 255 px. Overené s technickým blokom aj po odstránení jeho riadka z HTML.
- **Odlišnosť** — Oproti rámom 3.04 je tu navyše pás s tlačidlom Späť hore podľa 1.30, vysoký 50 px. Obe odpovede v lište sú aktívne. Texty sú určené pre fiktívne mesto a WJ používa ikony Tabler. Pri neznámom fragmente URL sa zobrazí portálová ukážka. HTTP stav určuje hosting.

### [3.05 Úspešné odoslanie](https://lencys.github.io/wj-elements-idsk/#idsk-3-05)

Počet podkladov z Figmy – 2

- **Pred úpravou** — Potvrdenie obsahovalo stručný zoznam súvisiacich služieb.
- **Po úprave** — Zelený kruh s potvrdením má 125 alebo 64 px. Pod ním sú tri súvisiace služby s obrázkami, kontaktná karta a nová rezervácia.
- **Kontrola** — Dokončenie krokov 3.06 – 3.08 a začatie novej rezervácie s prázdnymi údajmi.
- **Odlišnosť** — Ide o potvrdenie cvičnej rezervácie. Neodosiela e-mail ani žiadosť mestu.

### [3.06 Formulárová strana](https://lencys.github.io/wj-elements-idsk/#idsk-3-06)

Počet podkladov z Figmy – 2

- **Pred úpravou** — Skupinám chýbalo členenie podľa formulárovej stránky. Vyhlásenie bolo až v súhrne.
- **Po úprave** — Formulár zdieľa krokovník, označovanie povinných polí, nápovedu, výber termínu, prílohu a vyhlásenie. idsk-error-summary vracia používateľa na chybné pole.
- **Kontrola** — Štyri povinné údaje, odkaz na chybné meno, výber termínu, zmena prílohy a návrat zo súhrnu.
- **Odlišnosť** — Preberá rozdiely WJ pri výbere, rádiu, zaškrtávaní, počítadle a nahrávaní. Príloha je jedna fotografia.

### [3.07 Dynamický krok bez obsahu](https://lencys.github.io/wj-elements-idsk/#idsk-3-07)

Počet podkladov z Figmy – 2

- **Pred úpravou** — Prázdny krok a jeho ovládanie sa líšili od ostatných krokov.
- **Po úprave** — Pri návšteve bez sprievodu sa zobrazí vysvetlenie a možnosť pokračovať. Po voľbe sprievodu sa vyžaduje meno. Na mobile je primárna akcia prvá.
- **Kontrola** — Obidve vetvy, chyba pri chýbajúcom mene a prenos mena do súhrnu.

### [3.08 Zhrnutie](https://lencys.github.io/wj-elements-idsk/#idsk-3-08)

Počet podkladov z Figmy – 2

- **Pred úpravou** — Riadky súhrnu používali samostatné rozloženie a vyhlásenie sa opakovalo v závere.
- **Po úprave** — Sekcie zdieľajú vzor 2.15 s pomerom stĺpcov 40 ku 60. Na mobile sa údaje zoradia pod seba. Krok obsahuje úpravy, stiahnutie prílohy a odoslanie.
- **Kontrola** — Návrat k úpravám, zachovanie hodnôt, zobrazenie špeciálnych znakov ako textu, porovnanie obsahu stiahnutého súboru a dokončenie.
- **Odlišnosť** — Uloženie je len v pamäti aktuálnej stránky. Pri samostatnom otvorení vidno označené vzorové údaje.

### [3.09 Domovská stránka](https://lencys.github.io/wj-elements-idsk/#idsk-3-09)

Počet podkladov z Figmy – 3

- **Pred úpravou** — Úvod mal menej sekcií, krátky zoznam aktualít a jeden typ mobilných kariet.
- **Po úprave** — Sedem častí zahŕňa úvod, rozšíriteľný rázcestník, dve opačne orientované obsahové sekcie, akordeón, aktuality a súvisiace odkazy. Mobil umožňuje zobraziť aktuality bez obrázkov. Popisy služieb ostávajú zobrazené.
- **Kontrola** — Úvodných 8 alebo 4 položky podľa šírky, rozšírenie na 12, zjednodušenie kariet na mobile a otvorenie Matriky.
- **Odlišnosť** — Ilustrácie, ikony a poradie služieb sú prispôsobené Lipovému Brodu.

### [3.10 Vyhlásenie o prístupnosti](https://lencys.github.io/wj-elements-idsk/#idsk-3-10)

Počet podkladov z Figmy – 2

- **Pred úpravou** — Časti vzoru vyhlásenia mali všeobecné rozloženie katalógu a stručný záver.
- **Po úprave** — Čitateľný stĺpec s nadpismi pre stav súladu, vypracovanie vyhlásenia, spätnú väzbu a vynucovacie konanie.
- **Kontrola** — Zobrazenie úvodného textu, častí vyhlásenia, odkazu na kontakt a spoločnej spätnej väzby.
- **Odlišnosť** — Vzor fiktívneho mesta bez právneho hodnotenia alebo certifikácie prístupnosti.
