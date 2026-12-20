# WJ Elements with an IDSK 3.2.0 theme

[**Live demo**](https://lencys.github.io/wj-elements-idsk/) · [**Download ZIP**](https://github.com/lencys/wj-elements-idsk/archive/refs/heads/main.zip) · [Theme CSS](idsk.css) · [Mobile screenshot](docs/phone.png)

Explore eight services in Lipový Brod, a fictional Slovak town. Report a broken streetlight with a photo, then find your report in the list. **Unzip and open `index.html`.** The page loads [WJ Elements](https://github.com/lencys/wj-elements) 0.12.0 from jsDelivr. You need internet access. There is no package installation, build step or local server.

This is an independent theming experiment based on selected patterns from [IDSK](https://idsk.gov.sk/) and the [3.2.0 Figma library](https://www.figma.com/community/file/1715011944034601606/idsk-3-2-0). It has no government affiliation and makes no claim of IDSK or accessibility compliance.

[![Directory of municipal services in Lipový Brod with the IDSK theme enabled](docs/idsk.png)](https://lencys.github.io/wj-elements-idsk/)

## Compare the same elements

1. Type `rodny list` in the search box. **Matrika** matches the accented Slovak words.
2. Switch **Téma IDSK 3.2.0** off and on. The field keeps your text and the result stays filtered. [View the base theme](docs/default.png).
3. Select **Matrika** and follow **Späť na služby** to return to the result. **Zobraziť všetky služby** clears the search. Direct links like [parking](https://lencys.github.io/wj-elements-idsk/#parkovanie) also work.

## Try the report form

1. Open **Podnety → [Pridať podnet](https://lencys.github.io/wj-elements-idsk/#podnet)**. Give the issue a title, choose a category and add the location and a description. Leave a field empty to try the Slovak validation messages.
2. Select or drop one optional JPEG or PNG up to 5 MB. Switch themes while editing. You can remove the file and choose another one.
3. Choose **Pridať do zoznamu**. Your report appears at the top of [Podnety pre mesto](https://lencys.github.io/wj-elements-idsk/#podnety). Try **Len moje podnety**, filter by status or search for `lavicka` in the sample records.
4. Reload to return to the five examples. Reports and attachments live only in the open page. The file picker uses `auto-process-files="false"` and the page never calls the upload method. There is no backend or browser storage for reports. Use sample data.

[Desktop form](docs/report.png) · [Mobile form](docs/mobile-report.png) · [Filtered list interface](docs/reports.png)

## How navigation works

The [IDSK 3.2.0 reference](https://www.npmjs.com/package/@id-sk/react/v/3.2.0) combines direct links and dropdowns in `WebsiteNavigation` and uses `HeaderDrawer` on small screens. This demo uses WJ Elements throughout the page. It does not load React or IDSK scripts.

The [desktop menu](docs/menu.png) uses `wje-menu variant="megamenu"`. Each dropdown is a `wje-menu-item` with a nested menu in the `submenu` slot. Direct destinations are HTML links so visitors can copy a URL or open a page in another tab. The page handles arrow keys, Home, End, Enter, Space and Escape. At 520 px and below, the [mobile panel](docs/mobile-menu.png) opens a vertical `wje-menu` in a `wje-sliding-container`. It lists the destinations directly.

## How to reuse it

[HTML](index.html) contains the content and the WJ components. [Page CSS](page.css) defines the common layout. [Theme CSS](idsk.css) maps colors, spacing and typography to custom properties. It also styles the surrounding HTML headings, links and navigation. [JavaScript](page.js) handles local search, menu state and fragment navigation. [report.js](report.js) handles a draft and its attachment. [reports.js](reports.js) renders the list and manages the filters. The theme switch changes only the value of `data-theme` on the root element.

Load the linked WJ styles first, then [the font declarations](assets/fonts.css) and `idsk.css`. Keep the font files next to `fonts.css` and set `<html data-theme="idsk">`. To reuse a smaller piece in an existing project, copy just the variables that component consumes.

```html
<wje-button color="primary">Hľadať</wje-button>
```

```css
:root[data-theme="idsk"] {
    --page-primary: #126dff;
    --wje-color-primary-9: var(--page-primary);
}

[data-theme="idsk"] wje-button {
    --wje-font-size: 1rem;
    --wje-button-border-radius: 5px;
    --wje-padding-start: 12px;
    --wje-padding-end: 12px;
}
```

Some components declare their own defaults on the host. Set the button padding on `wje-button` and the accordion variables on `wje-accordion-item`. The WJ bundle stays unchanged. The demo uses neither Shadow DOM injection nor `::part()` overrides.

## What the token API covers

| Element | Result at a 1420 px viewport | Remaining limit in 0.12.0 |
| --- | --- | --- |
| `wje-input` | 48 px field, 2 px border, 5 px corners and 19 px label | Typed text stays at 14 px with 8 px horizontal padding. The height follows line height. Font and padding controls for the typed value are limited. |
| `wje-button` | 48 px search button with Source Sans 3 at 16 px and a blue background | The label renders at weight 400. The design calls for 700 and a 24 px line height. |
| `wje-card` and `wje-card-content` | 2 px border, 10 px corners, 20 px content padding, no shadow | The internal panel has no fill-height option. Cards with longer copy can differ in height. |
| `wje-accordion-item` | Border, background and content color follow the theme | The headline color and spacing have internal rules that limit theming. |
| `wje-menu-item` | Opens the nested menu below its trigger | The chevron points right. The reference rotates it. A 5 px gap closed the menu on slow pointer movement, so the demo uses the default zero offset. |
| `wje-radio-group` and `wje-radio` | Required category with a visible group label | Radio circles stay at 16 px. The IDSK reference uses 40 px. |
| `wje-select` and `wje-checkbox` | 48 px status selector and 40 px checkbox | Check keyboard behavior and focus before reuse. |

A draft uses a fresh form from an HTML template. In 0.12.0 a native form reset left `undefined` in the textarea and caused an error in the radio group. A new attachment starts with its own picker because the upload queue has no public clear method. The demo uses public component APIs and never reads or changes private state.

The header identifies this as a demo. The compact breadcrumbs and toggle still need keyboard and accessibility review. For example, axe reports nested interactive controls on the switch.

## Credits

The [WJ Elements](https://github.com/lencys/wj-elements) runtime is [MIT licensed](assets/WJ-Elements-LICENSE.txt). [Source Sans 3](https://fontsource.org/fonts/source-sans-3) comes from Fontsource Variable 5.3.2, with [SIL Open Font License 1.1](assets/Source-Sans-3-OFL.txt). The illustration was generated for this example with AI. The demo code is available under the [MIT license](LICENSE).
