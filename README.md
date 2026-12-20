# WJ Elements with an IDSK 3.2.0 theme

[**Live demo**](https://lencys.github.io/wj-elements-idsk/) · [Download ZIP](https://github.com/lencys/wj-elements-idsk/archive/refs/heads/main.zip) · [Theme CSS](idsk.css) · [Mobile screenshot](docs/phone.png)

Explore eight services in Lipový Brod, a fictional Slovak town. [Report a broken streetlight](https://lencys.github.io/wj-elements-idsk/#podnet) with a sample photo, then find your report in the list. Switch **Téma IDSK 3.2.0** off and on to compare the same WJ components while keeping your draft.

## Run it without a build step

Download and extract the ZIP, then open `index.html` in your browser. The page loads **WJ Elements 0.13.1** from jsDelivr, so you need an internet connection. You can edit the HTML and CSS and refresh the page directly.

This is an independent theming experiment based on selected patterns from [IDSK](https://idsk.gov.sk/) and the [3.2.0 Figma library](https://www.figma.com/community/file/1715011944034601606/idsk-3-2-0). It has no government affiliation and makes no claim of IDSK or accessibility compliance.

[![Directory of municipal services in Lipový Brod with the IDSK theme enabled](docs/idsk.png)](https://lencys.github.io/wj-elements-idsk/)

## Compare the same elements

1. Type `rodny list` in the search box. **Matrika** matches the accented Slovak words.
2. Switch **Téma IDSK 3.2.0** off and on. The field keeps your text and the result stays filtered. [View the base theme](docs/default.png).
3. Select **Matrika** and follow **Späť na služby** to return to the result. **Zobraziť všetky služby** clears the search. Direct links like [parking](https://lencys.github.io/wj-elements-idsk/#parkovanie) also work.

## Try the report form

1. Open **Podnety → Pridať podnet**. Give the issue a title, choose a category and add the location and a description. Leave a field empty to try the Slovak validation messages.
2. Select or drop one optional JPEG or PNG up to 5 MB. Switch themes while editing. You can remove the file and choose another one.
3. Choose **Pridať do zoznamu**. Your report appears at the top of **Podnety pre mesto**. Try **Len moje podnety**, filter by status or search for `lavicka` in the sample records.
4. Reload to return to the five examples. Reports and attachments live only in the open page. The file picker uses `auto-process-files="false"` and the page never calls the upload method. There is no backend or browser storage for reports. Use sample data.

[Desktop form](docs/report.png) · [Mobile form](docs/mobile-report.png) · [Filtered list interface](docs/reports.png)

## How navigation works

The [IDSK 3.2.0 reference](https://www.npmjs.com/package/@id-sk/react/v/3.2.0) combines direct links and dropdowns in `WebsiteNavigation` and uses `HeaderDrawer` on small screens. This demo uses WJ Elements throughout the page. It does not load React or IDSK scripts.

The [desktop menu](docs/menu.png) uses `wje-menu variant="megamenu"`. Each dropdown is a `wje-menu-item` with a nested menu in the `submenu` slot. Each `wje-menu-item href` renders a native link. The menu handles arrow keys, Home, End, Enter, Space and Escape. The theme sets the chevron angles with `--wje-menu-item-submenu-rotation` and `--wje-menu-item-submenu-rotation-expanded`. At 520 px and below, the [mobile panel](docs/mobile-menu.png) opens a vertical `wje-menu` in a `wje-sliding-container`. It lists the destinations directly.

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
    --wje-button-font-weight: 700;
    --wje-button-line-height: 24px;
    --wje-padding-start: 12px;
    --wje-padding-end: 12px;
}
```

Some components declare their own defaults on the host. Set the button padding on `wje-button` and the accordion variables on `wje-accordion-item`. The WJ bundle stays unchanged. The demo uses neither Shadow DOM injection nor `::part()` overrides.

## What the token API covers

| Element | Result at a 1420 px viewport | Notes for reuse |
| --- | --- | --- |
| `wje-input` | 48 px height, 19 px value, 15 px horizontal padding, 3 px orange focus outline | Height follows line height and border width. Use the paired required symbol properties to move the asterisk to the label. |
| `wje-button` | 48 px submit button with Source Sans 3 at 16 px, weight 700 and line height 24 px | Inline padding of 15 px gives the submit button a width of 164 px. |
| `wje-card` and `wje-card-content` | 2 px border, 10 px corners, 20 px content padding, no shadow | The internal panel has no fill-height option. Cards with longer copy can differ in height. |
| `wje-accordion-item` | Border, background and content color follow the theme | The headline color and spacing have internal rules that limit theming. |
| `wje-menu` and `wje-menu-item` | The panel opens 5 px below the trigger. The 25 px chevron rotates upwards. | Set `--wje-menu-margin-top: 5px` on the nested menu. The gap stays inside the popup so the pointer can reach the links. The orange outline is applied to the open trigger itself. |
| `wje-radio-group` and `wje-radio` | 40 px radio buttons, 2 px unselected border and a 24 px bold heading | The selected indicator uses the WJ ring. The reference uses a center dot. |
| `wje-select` and `wje-checkbox` | 48 px status selector and 40 px checkbox | Check keyboard behavior and focus before reuse. |

The page keeps one form and one picker. After a successful submission, `form.reset()` restores the fields without replacing their DOM nodes. The reset listener also calls `removeFile(file)` for the pending attachment. The report retains the original File in memory for the download link.

The header identifies this as a demo. The compact breadcrumbs and toggle still need keyboard and accessibility review. For example, axe reports nested interactive controls on the switch.

## Credits

The [WJ Elements](https://github.com/lencys/wj-elements) runtime is [MIT licensed](assets/WJ-Elements-LICENSE.txt). [Source Sans 3](https://fontsource.org/fonts/source-sans-3) comes from Fontsource Variable 5.3.2, with [SIL Open Font License 1.1](assets/Source-Sans-3-OFL.txt). The illustration was generated for this example with AI. The demo code is available under the [MIT license](LICENSE).
