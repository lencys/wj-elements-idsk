# Lipový Brod vo WJ Elements 0.13.1

[Všetky ukážky](https://lencys.github.io/wj-elements-idsk/#katalog) · [Komponenty](https://lencys.github.io/wj-elements-idsk/#komponenty) · [Vzory](https://lencys.github.io/wj-elements-idsk/#vzory) · [Šablóny](https://lencys.github.io/wj-elements-idsk/#sablony) · [Rozdiely](https://lencys.github.io/wj-elements-idsk/#rozdiely)

Katalóg obsahuje všetkých 58 číslovaných položiek z [knižnice IDSK 3.2.0](https://www.figma.com/community/file/1715011944034601606/idsk-3-2-0). Každá položka má funkčný príklad s obsahom fiktívneho mesta. Ukážky pokrývajú vybrané varianty, bez záruky zhody každej vrstvy a každého stavu s Figmou. Archív, návody na prácu vo Figme a história verzií nie sú súčasťou mestského portálu. [Štýly a ikony](https://lencys.github.io/wj-elements-idsk/#styly) ukazujú použité hodnoty a mestskú identitu. Štátne logá ani celý pôvodný súbor ikon sa nekopírujú.

## Ako porovnať správanie

- Prejdite myšou cez **Podnety**, potom na rovnakú položku prejdite klávesom Tab. Sivý vnútorný obrys má 5 px, oranžový vonkajší obrys má 3 px s odstupom 2 px. Otvorené menu má modrú čiaru a svetlomodrý podklad. Vnorené odkazy majú pri výbere sivé pozadie a podčiarknutie. Kláves Escape vráti fokus.
- V [rezervácii](https://lencys.github.io/wj-elements-idsk/#idsk-3-06) skúste prázdny formulár. Vyplňte vymyslené údaje, pridajte skúšobnú fotografiu a pokračujte bez sprievodu. Zo zhrnutia sa vráťte a zvoľte sprievod. V druhom kroku pribudne pole pre meno. Odošlite ukážku alebo začnite odznova. Priložený súbor je dostupný v zhrnutí. Údaje zostávajú v pamäti otvorenej stránky.
- Prepínač v hlavičke mení tému bez opätovného vytvárania formulára. [Stránka 404](https://lencys.github.io/wj-elements-idsk/#idsk-3-04) ukazuje variant pre portál aj elektronickú službu. HTTP stav určuje hosting.

## Čo by sa oplatilo upraviť vo WJ Elements

Tieto štyri konkrétne rozdiely zostávajú aj po použití verejných vlastností. Zmeny sú návrhy pre budúcu verziu. Existujúci vzhľad knižnice by mal zostať predvolený.

| Ukážka | Dnešné obmedzenie | Návrh pri zachovaní starých štýlov |
| --- | --- | --- |
| [1.07 Rozbaľovací zoznam](https://lencys.github.io/wj-elements-idsk/#idsk-1-07) | Vybraná hodnota a zástupný text majú vnútri WJ pevne nastavených 14 px s !important. IDSK používa 16 alebo 19 px podľa šírky obrazovky. Cez part selected-text sa veľkosť nezmení. [Zdroj WJ](https://github.com/lencys/wj-elements/blob/v0.13.1/packages/wje-select/styles/styles.css#L147-L160) | Použiť token pre veľkosť hodnoty s predvolenými 14 px. Odstrániť pevné interné pravidlo s `!important` na zobrazenom texte. |
| [1.08 Zaškrtávacie pole](https://lencys.github.io/wj-elements-idsk/#idsk-1-08) | Štvorček má vnútri WJ pevný okraj 1 px. IDSK má 2 px. Veľkosť, zaoblenie a vonkajšie zvýraznenie fungujú samostatne. [Zdroj WJ](https://github.com/lencys/wj-elements/blob/v0.13.1/packages/wje-checkbox/styles/styles.css#L21-L33) | Sprístupniť hrúbku čiary indikátora cez token s predvolenou hodnotou 1 px. IDSK by nastavilo 2 px. |
| [1.09 Prepínacie pole](https://lencys.github.io/wj-elements-idsk/#idsk-1-09) | WJ označuje výber hrubším prstencom. IDSK má v strede samostatnú bodku. [Zdroj WJ](https://github.com/lencys/wj-elements/blob/v0.13.1/packages/wje-radio/styles/styles.css#L43-L60) | Umožniť voliteľný štýl s vnútornou bodkou a nezávislou hrúbkou obvodu. Existujúci prstenec ponechať ako predvolený. |
| [1.11 Pole na nahratie súboru](https://lencys.github.io/wj-elements-idsk/#idsk-1-11) | Pri výbere súboru zostáva vnútri oranžového obrysu aj natívny fokus prehliadača. Verejný part upload-button sprístupňuje len obal vnoreného tlačidla. [Zdroj WJ](https://github.com/lencys/wj-elements/blob/v0.13.1/packages/wje-file-upload/file-upload.element.js#L311-L318) | Sprístupniť natívne tlačidlo cez exportparts alebo zdedený token pre fokus. Nepotláčať fokus bez viditeľnej náhrady. |

## Čo funguje skladaním

| Príklad | Riešenie |
| --- | --- |
| 1.01, 3.01 | Vodorovné menu s položkami `href` a podmenu. Na úzkej obrazovke sa zvislé menu otvorí vo `wje-sliding-container`. Profil je ukážkový. |
| 1.04, 3.03 | Karta, tlačidlá a voliteľný spodný panel. Nastavenia sú len v pamäti, meranie návštevnosti sa nespúšťa. |
| 1.10, 1.14 až 1.16 | Sémantická oblasť chýb s odkazmi na polia. Hlásenia sú zložené z kariet, ikon a akcií. |
| 1.13 | Desktopové omrvinky a mobilné tlačidlo s ikonou čítajú rovnaký cieľ. Tým sa dá použiť slovenský názov aj farebný fokus bez zmien v kompaktnom variante. |
| 1.17 až 1.19 | Verejný `::part(native)` zarovnáva výšku kariet. Dátová lišta používa formulár a umožňuje upraviť aj odstrániť údaje. |
| 1.20, 1.23, 1.24 | Vysvetlivka reaguje na fokus a Escape. Záložky používajú udalosti pre šípky a zachovanie adresy stránky. Slovenské zatvorenie dialógu používa slot hlavičky. |
| 1.26, 2.03 | Rozbaľovací krokovník skladá priebeh a akordeón. Samostatná navigácia medzi krokmi používa `wje-stepper`. |
| 1.27, 1.28, 1.31, 1.32 | Na odkazy, tabuľku, preskočenie na obsah a bočnú navigáciu slúži aj sémantické HTML. |
| 3.06 až 3.08 | Formulár, podmienený krok, zhrnutie s úpravami, miestna príloha a potvrdenie používajú ten istý rozpracovaný príklad. |

### Overenie

V Chrome a WebKite sa kontrolovalo otvorenie každej položky, platnosť interných odkazov, registrácia použitých WJ prvkov a šírka stránky pri 320, 390, 768 a 1 420 px. Samostatné testy overili navigáciu klávesnicou, výber a odstránenie prílohy, validáciu, reset podnetov, zmeny rezervácie a vybrané interakcie komponentov. Rozmery polí a stavy menu sa porovnávali aj s `@id-sk/react` 3.2.0. Táto referencia sa v deme nenačítava. Kontrola nepokrýva všetky kombinácie stavov ani úplný audit prístupnosti. Pri prepínači témy ostáva na preverenie vnorenie interaktívnych prvkov.

## Šablóny

| Ukážka v Lipovom Brode | Použité prvky |
| --- | --- |
| [3.01 Bočné menu hlavičky](https://lencys.github.io/wj-elements-idsk/#idsk-3-01) | wje-sliding-container, wje-menu, wje-button |
| [3.02 Pridávanie a odoberanie polí](https://lencys.github.io/wj-elements-idsk/#idsk-3-02) | wje-input, wje-button |
| [3.03 Nastavenia cookies](https://lencys.github.io/wj-elements-idsk/#idsk-3-03) | wje-checkbox, wje-button |
| [3.04 Chyba 404](https://lencys.github.io/wj-elements-idsk/#idsk-3-04) | wje-icon, wje-card, wje-button |
| [3.05 Úspešné odoslanie](https://lencys.github.io/wj-elements-idsk/#idsk-3-05) | wje-icon, wje-card, wje-button |
| [3.06 Formulárová strana](https://lencys.github.io/wj-elements-idsk/#idsk-3-06) | wje-accordion, wje-progress-bar, wje-radio-group, wje-input, wje-checkbox, wje-select, wje-textarea, wje-file-upload |
| [3.07 Dynamický krok bez obsahu](https://lencys.github.io/wj-elements-idsk/#idsk-3-07) | wje-progress-bar, wje-accordion, wje-input, wje-card, wje-button |
| [3.08 Zhrnutie](https://lencys.github.io/wj-elements-idsk/#idsk-3-08) | wje-accordion, wje-progress-bar, wje-button, wje-checkbox |
| [3.09 Domovská stránka](https://lencys.github.io/wj-elements-idsk/#idsk-3-09) | wje-img, wje-button, wje-card, wje-accordion, wje-icon |
| [3.10 Vyhlásenie o prístupnosti](https://lencys.github.io/wj-elements-idsk/#idsk-3-10) | wje-breadcrumbs, wje-button, wje-card |

## Vzory

| Ukážka v Lipovom Brode | Použité prvky |
| --- | --- |
| [2.01 Obal stránky](https://lencys.github.io/wj-elements-idsk/#idsk-2-01) | wje-menu, wje-menu-item, wje-breadcrumbs, wje-card, wje-button |
| [2.02 Základná sekcia](https://lencys.github.io/wj-elements-idsk/#idsk-2-02) | wje-divider, wje-button, wje-icon |
| [2.03 Navigácia formulárovými krokmi](https://lencys.github.io/wj-elements-idsk/#idsk-2-03) | wje-stepper, wje-step, wje-radio-group, wje-radio, wje-button |
| [2.04 Výberová otázka](https://lencys.github.io/wj-elements-idsk/#idsk-2-04) | wje-radio-group, wje-radio, wje-button |
| [2.05 Zaškrtávacia otázka](https://lencys.github.io/wj-elements-idsk/#idsk-2-05) | wje-checkbox, wje-button |
| [2.06 Skupina vstupných polí](https://lencys.github.io/wj-elements-idsk/#idsk-2-06) | wje-input, wje-button |
| [2.07 Adresa](https://lencys.github.io/wj-elements-idsk/#idsk-2-07) | wje-input, wje-button |
| [2.08 Kontaktné informácie](https://lencys.github.io/wj-elements-idsk/#idsk-2-08) | wje-input, wje-button |
| [2.09 Akordeónový zoznam](https://lencys.github.io/wj-elements-idsk/#idsk-2-09) | wje-accordion, wje-accordion-item, wje-button |
| [2.10 Hlavná sekcia](https://lencys.github.io/wj-elements-idsk/#idsk-2-10) | wje-img, wje-button, wje-icon |
| [2.11 Obsahová sekcia](https://lencys.github.io/wj-elements-idsk/#idsk-2-11) | wje-card, wje-card-content, wje-icon |
| [2.12 Odkazová sekcia](https://lencys.github.io/wj-elements-idsk/#idsk-2-12) | wje-list, wje-item, wje-icon |
| [2.13 Kartová mriežka](https://lencys.github.io/wj-elements-idsk/#idsk-2-13) | wje-card, wje-card-content, wje-badge |
| [2.14 Rázcestníková mriežka](https://lencys.github.io/wj-elements-idsk/#idsk-2-14) | wje-card, wje-card-content, wje-icon |
| [2.15 Sekcia zhrnutie](https://lencys.github.io/wj-elements-idsk/#idsk-2-15) | wje-divider, wje-input, wje-button |
| [2.16 Vyhlásenie](https://lencys.github.io/wj-elements-idsk/#idsk-2-16) | wje-checkbox, wje-button |

## Komponenty

| Ukážka v Lipovom Brode | Použité prvky |
| --- | --- |
| [1.01 Hlavička](https://lencys.github.io/wj-elements-idsk/#idsk-1-01) | wje-menu, wje-menu-item, wje-sliding-container, wje-button, wje-icon |
| [1.02 Päta](https://lencys.github.io/wj-elements-idsk/#idsk-1-02) | wje-button, wje-icon |
| [1.03 Tlačidlo](https://lencys.github.io/wj-elements-idsk/#idsk-1-03) | wje-button, wje-icon |
| [1.04 Oznámenie o používaní cookies](https://lencys.github.io/wj-elements-idsk/#idsk-1-04) | wje-card, wje-card-content, wje-button, wje-sliding-container |
| [1.05 Textové pole](https://lencys.github.io/wj-elements-idsk/#idsk-1-05) | wje-input, wje-button |
| [1.06 Viacriadkové textové pole](https://lencys.github.io/wj-elements-idsk/#idsk-1-06) | wje-textarea, wje-button |
| [1.07 Rozbaľovací zoznam](https://lencys.github.io/wj-elements-idsk/#idsk-1-07) | wje-select, wje-option |
| [1.08 Zaškrtávacie pole](https://lencys.github.io/wj-elements-idsk/#idsk-1-08) | wje-checkbox, wje-button |
| [1.09 Prepínacie pole](https://lencys.github.io/wj-elements-idsk/#idsk-1-09) | wje-radio-group, wje-radio, wje-button |
| [1.10 Prehľad s chybovými hláseniami](https://lencys.github.io/wj-elements-idsk/#idsk-1-10) | wje-input, wje-button |
| [1.11 Pole na nahratie súboru](https://lencys.github.io/wj-elements-idsk/#idsk-1-11) | wje-file-upload, wje-button |
| [1.12 Akordeón](https://lencys.github.io/wj-elements-idsk/#idsk-1-12) | wje-accordion, wje-accordion-item |
| [1.13 Omrvinková navigácia](https://lencys.github.io/wj-elements-idsk/#idsk-1-13) | wje-breadcrumbs, wje-breadcrumb, wje-button |
| [1.14 Informačná lišta](https://lencys.github.io/wj-elements-idsk/#idsk-1-14) | wje-card, wje-card-content, wje-icon |
| [1.15 Lišta spätnej väzby](https://lencys.github.io/wj-elements-idsk/#idsk-1-15) | wje-card, wje-card-content, wje-button, wje-textarea |
| [1.16 Oznamovacia lišta](https://lencys.github.io/wj-elements-idsk/#idsk-1-16) | wje-card, wje-card-content, wje-icon, wje-button |
| [1.17 Kartička](https://lencys.github.io/wj-elements-idsk/#idsk-1-17) | wje-card, wje-card-content, wje-img |
| [1.18 Rázcestník](https://lencys.github.io/wj-elements-idsk/#idsk-1-18) | wje-card, wje-card-content, wje-icon |
| [1.19 Dátová lišta](https://lencys.github.io/wj-elements-idsk/#idsk-1-19) | wje-card, wje-card-content, wje-input, wje-button, wje-icon |
| [1.20 Vysvetlivka](https://lencys.github.io/wj-elements-idsk/#idsk-1-20) | wje-tooltip, wje-icon |
| [1.21 Oddeľovač](https://lencys.github.io/wj-elements-idsk/#idsk-1-21) | wje-divider |
| [1.22 Vysvetlivka označenia povinných polí](https://lencys.github.io/wj-elements-idsk/#idsk-1-22) | wje-input, wje-button |
| [1.23 Záložky](https://lencys.github.io/wj-elements-idsk/#idsk-1-23) | wje-tab-group, wje-tab, wje-tab-panel |
| [1.24 Modálne okno](https://lencys.github.io/wj-elements-idsk/#idsk-1-24) | wje-dialog, wje-button, wje-icon |
| [1.25 Štítok a odznak](https://lencys.github.io/wj-elements-idsk/#idsk-1-25) | wje-chip, wje-badge |
| [1.26 Krokovník](https://lencys.github.io/wj-elements-idsk/#idsk-1-26) | wje-progress-bar, wje-accordion, wje-accordion-item |
| [1.27 Odkaz](https://lencys.github.io/wj-elements-idsk/#idsk-1-27) | wje-icon |
| [1.28 Tabuľka](https://lencys.github.io/wj-elements-idsk/#idsk-1-28) | wje-icon, HTML table |
| [1.29 Paginácia](https://lencys.github.io/wj-elements-idsk/#idsk-1-29) | wje-pagination |
| [1.30 Tlačidlo Späť hore](https://lencys.github.io/wj-elements-idsk/#idsk-1-30) | wje-button, wje-icon |
| [1.31 Preskočiť na hlavný obsah](https://lencys.github.io/wj-elements-idsk/#idsk-1-31) | wje-divider, HTML a |
| [1.32 Bočný obsah](https://lencys.github.io/wj-elements-idsk/#idsk-1-32) | wje-divider, HTML nav |
