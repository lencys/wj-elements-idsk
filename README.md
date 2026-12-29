# WJ Elements with an IDSK 3.2.0 theme

[**Live demo**](https://lencys.github.io/wj-elements-idsk/) · [Download ZIP](https://github.com/lencys/wj-elements-idsk/archive/refs/heads/main.zip) · [Theme CSS](css/light.css) · [Mobile screenshot](docs/phone.png)

Explore eight services in Lipový Brod, a fictional Slovak town. [Report a broken streetlight](https://lencys.github.io/wj-elements-idsk/pages/podnet.html) with a sample photo, then find your report in the list.

## Explore IDSK in the town navigation

Open **Ukážky IDSK → Všetky ukážky**. [Search the catalogue](https://lencys.github.io/wj-elements-idsk/pages/katalog.html) by a Slovak name or a number from the Figma library, such as `1.12`. The 58 numbered entries cover [32 components](https://lencys.github.io/wj-elements-idsk/pages/komponenty.html), [16 patterns](https://lencys.github.io/wj-elements-idsk/pages/vzory.html) and [10 templates](https://lencys.github.io/wj-elements-idsk/pages/sablony.html). The examples adapt the designs to a fictional town and use WJ icons. Use the controls inside each example to explore its variants. The [review by page](docs/idsk.md) records the interactions tested and remaining differences from the design.

- Start with the [portal home page](https://lencys.github.io/wj-elements-idsk/pages/portal.html), a [service detail](https://lencys.github.io/wj-elements-idsk/pages/matrika.html) or the [portal 404](https://lencys.github.io/wj-elements-idsk/pages/chyba-404.html) and [service 404](https://lencys.github.io/wj-elements-idsk/pages/chyba-sluzby.html).
- [Book a sample visit](https://lencys.github.io/wj-elements-idsk/pages/rezervacia.html). Try the empty second step, then go back and select **Prídem so sprievodom**. Edit the summary, download your sample attachment or start again. The reservation stays in the current tab. Start again to clear it.
- Open the [service header](https://lencys.github.io/wj-elements-idsk/pages/hlavicka.html) to change the language of its information bar, show a profile and open the drawer. Try [button sizes](https://lencys.github.io/wj-elements-idsk/pages/tlacidlo.html) and [multiple attachments](https://lencys.github.io/wj-elements-idsk/pages/subory.html).
- Try [linked errors](https://lencys.github.io/wj-elements-idsk/pages/chyby.html), [four notifications](https://lencys.github.io/wj-elements-idsk/pages/informacna-lista.html), [accordion controls](https://lencys.github.io/wj-elements-idsk/pages/akordeonovy-zoznam.html) and [an editable data panel](https://lencys.github.io/wj-elements-idsk/pages/datova-lista.html). The [cookie settings](https://lencys.github.io/wj-elements-idsk/pages/cookies.html) simulate consent without setting cookies or running analytics.

The separate notes below each example list its building blocks and link to related pages. The [comparison notes](docs/idsk.md) document remaining differences and the public APIs used. For the visual foundations, open [Štýly a ikony](https://lencys.github.io/wj-elements-idsk/pages/styly.html).

[![IDSK catalogue inside Lipový Brod](docs/catalog.png)](https://lencys.github.io/wj-elements-idsk/pages/katalog.html)

## Run it without a build step

Download and extract the ZIP, then open `index.html` in your browser. The page loads **WJ Elements 0.14.3** from jsDelivr, so you need an internet connection. You can edit the HTML and CSS and refresh the page directly.

This is an independent theming experiment based on selected patterns from [IDSK](https://idsk.gov.sk/) and the [3.2.0 Figma library](https://www.figma.com/community/file/1715011944034601606/idsk-3-2-0). It has no government affiliation and makes no claim of IDSK or accessibility compliance.

[![Directory of municipal services in Lipový Brod with the IDSK theme enabled](docs/idsk.png)](https://lencys.github.io/wj-elements-idsk/)

## Use a template without the catalogue notes

Open the HTML file you want to reuse, for example [pages/chyba-404.html](pages/chyba-404.html). Remove the entire optional block below, including its contents. Its spacing and separator will disappear with it.

```html
<aside id="example-notes" class="wrap" aria-label="Technické údaje ukážky">…</aside>
```

[Desktop 404](docs/404.png) · [Mobile 404](docs/404-mobile.png) · [Desktop 404 without notes](docs/404-clean.png)

[The information banner](components/idsk-notification-banner/notification-banner.js) uses an inline `wje-toast` with `open` and `duration="0"` so its recommendations stay visible. [The feedback bar](components/idsk-feedback-bar/feedback-bar.js) combines WJ buttons and a text area. Try **Áno**, **Nie** or **Oznámte chybu**. The answers stay in this example. The shared [header](components/idsk-header-bar/header-bar.js) labels the fictional site and offers language choices for its information bar.

## Find a service

Type `rodny list` in the search box. **Matrika** matches the accented Slovak words. Select **Matrika** and follow **Späť na služby** to return to the result. **Zobraziť všetky služby** clears the search.

## Try the report form

1. Open **Podnety → Pridať podnet**. Give the issue a title, choose a category and add the location and a description. Leave a field empty to try the Slovak validation messages.
2. Select or drop one optional JPEG or PNG up to 5 MB. You can remove the file and choose another one.
3. Choose **Pridať do zoznamu**. Your report appears at the top of **Podnety pre mesto**. Try **Len moje podnety**, filter by status or search for `lavicka` in the sample records.
4. Close the tab to clear the demo data. The file picker uses `auto-process-files="false"`. Reports, bookings, their attachments and simulated preferences use `sessionStorage` so they survive a page change or refresh in this tab. The browser’s storage quota may limit large attachments. Use small sample files and fictional details.

[Desktop form](docs/report.png) · [Mobile form](docs/mobile-report.png) · [Filtered list interface](docs/reports.png)

## How navigation works

The [IDSK 3.2.0 reference](https://www.npmjs.com/package/@id-sk/react/v/3.2.0) combines direct links and dropdowns in `WebsiteNavigation` and uses `HeaderDrawer` on small screens. This demo uses WJ Elements throughout the page. It does not load React or IDSK scripts.

The [desktop menu](docs/menu.png) uses `wje-menu variant="megamenu"`. Each dropdown is a `wje-menu-item` with a nested menu in the `submenu` slot. Each `wje-menu-item href` renders a native link. The menu handles arrow keys, Home, End, Enter, Space and Escape. The theme sets the chevron angles with `--wje-menu-item-submenu-rotation` and `--wje-menu-item-submenu-rotation-expanded`. At 760 px and below, the [mobile panel](docs/mobile-menu.png) opens a vertical `wje-menu` in a `wje-sliding-container`. It lists the destinations directly.

When you open the ZIP from disk, [wj.js](components/wj.js) enables local links to `index.html` and `pages/*.html` and loads the three bundled illustrations. On a web server the components handle these URLs directly.

## How to reuse it

[HTML](index.html) contains the content and WJ components. Load the base stylesheet from WJ Elements first, then the local stylesheets in the order shown in the HTML. Keep the font files next to [fonts.css](assets/fonts.css).

- [light.css](css/light.css) adapts the WJ Elements 0.14.3 light theme. Edit colors, typography, spacing, responsive sizes and component defaults here. This local file replaces the CDN light theme.
- [styles.css](css/styles.css) applies these tokens to the document, headings, links and page layout.
- [element-controls.css](css/element-controls.css) applies the same WJ button and field rules to the document and to the IDSK components that use them.
- [custom.css](css/custom.css) sets scoped tokens for WJ variants on the page. Each custom element loads its own layout and interaction styles inside its shadow root.

Open [Štýly a ikony](pages/styly.html) to inspect the seven color scales, token values, samples and icons. The inline script reads CSS values from the page and the relevant components. Resize the window to see the responsive values change.

For example, the primary button uses the theme color and a few host-specific settings.

```html
<wje-button color="primary">Hľadať</wje-button>
```

```css
/* light.css */
:root {
    --wje-color-primary-9: #126dff;
    --wje-button-border-radius: var(--wje-border-radius-medium);
}

/* css/element-controls.css */
wje-button {
    --wje-font-size: var(--wje-font-size-medium);
    --wje-button-font-weight: var(--wje-font-weight-bold);
    --wje-button-line-height: 24px;
    --wje-padding-start: var(--wje-spacing-small);
    --wje-padding-end: var(--wje-spacing-small);
}
```

### Editing a page

Each file in [pages/](pages/) contains its own headings, text, controls and links. Start with [a card](pages/karticka.html) for a page that needs only the components. Copy it into the same folder, change the title and main content, then link to the new file with a normal `href`. No page registry or build step is required.

```html
<idsk-header active="komponenty.html"></idsk-header>
<main id="obsah" tabindex="-1">
    <article class="wrap">
        <h1>Mestský úrad</h1>
        <wje-button color="primary" href="rezervacia.html">Rezervovať termín</wje-button>
    </article>
</main>
<idsk-footer></idsk-footer>
```

[The catalogue](pages/katalog.html) contains the links to the examples. [Its script](scripts/catalog.js) filters the list. Old bookmarks such as `#idsk-3-09` still work from the home page. The browser opens [the portal](pages/portal.html) directly.

Each interactive page keeps its own code in a `<script type="module">` at the end of the HTML. The first line, `await wjReady;`, waits for WJ Elements and the initial IDSK render. See [reservation validation](pages/rezervacia.html) or [report submission](pages/podnet.html). Repeated rows such as attachments use HTML `<template>` elements.

The [scripts folder](scripts/) contains only functions used by multiple pages. Pages load these helpers with `defer` and call them explicitly. The [home page](index.html) also handles old bookmarks in its head so redirects happen before the components load.

### Using the IDSK elements

Load [WJ Elements](components/wj.js), [the shared CSS and menu helpers](components/base.js) and the component scripts with `defer` in the order shown in [index.html](index.html). The [header](components/idsk-header/header.js) includes `idsk-header-bar`. The [footer](components/idsk-footer/footer.js) includes `idsk-feedback-bar`. Include additional components only where needed.

Preload each page’s component stylesheets and their shared CSS imports in the document head with `<link rel="preload" as="style">`. This lets the browser fetch the files while WJ Elements loads. The shadow roots still apply their own stylesheets. The module preload and the import in `components/wj.js` must reference the same WJ Elements version. The template displays ordinary HTML immediately. It hides unregistered controls while the module loads and reveals each IDSK component when its stylesheet finishes loading. While the header is waiting, its visible rows determine the reserved space. Once styled, it grows with its content.

All eight [IDSK components](components/) extend `WJElement` from the same CDN module as the standard controls. Each component registers with `WJElement.define()`, requests an open shadow root in `setupAttributes()` and returns a fragment from `draw()`. The fragment includes a link to the component’s local `styles.css`, so editing CSS also works when opening the files directly. The page’s WJ tokens cascade into the shadow root. For a small example, see [the notification banner](components/idsk-notification-banner/notification-banner.js).

Use `afterDraw()` for handlers that need the rendered controls and `beforeDisconnect()` to release observers or global listeners. Page scripts can wait for `wjReady` before using component methods. For a newly inserted component, wait for its `updateComplete` promise.

Give `idsk-stepper` one link per step, ending with the summary. Set `current` to the step number, starting at 1. Add `expanded` to open the list. The component renders the WJ accordion, progress bar and step markers in its shadow root. The links keep their native navigation and click handlers.

```html
<idsk-stepper current="2" expanded>
    <a href="rezervacia.html">Údaje o návšteve</a>
    <a href="sprievod.html">Sprievod na úrade</a>
    <a href="kontrola.html">Zhrnutie</a>
</idsk-stepper>
```

By default, earlier steps are marked complete. For a form that allows skipping steps, set the element's `completed` property to an array of booleans in step order, as in the [six-step example](pages/krokovnik.html).

Use the default slot of `idsk-notification-banner` for the heading, description and optional link or list. The component renders the persistent WJ toast and icon internally. Set `type` to `info`, `success`, `warning` or `error`.

```html
<idsk-notification-banner type="success">
    <h2>Rezerváciu sme prijali</h2>
    <p>Príďte päť minút pred termínom.</p>
    <a href="../index.html#kontakt">Kontakt na mestský úrad</a>
</idsk-notification-banner>
```

Open the feedback form with `showReport()`. Use `reset()` to restore the initial state or `reset({ focus: true })` to focus the first response.

Use `idsk-title-fields` with `position="pred"` or `position="za"` for repeatable [titles before or after a name](https://lencys.github.io/wj-elements-idsk/pages/tituly.html). Read its `value` array. The [error summary](https://lencys.github.io/wj-elements-idsk/pages/chyby.html) takes field and message pairs and moves focus back to the selected field.

```html
<idsk-error-summary role="alert" hidden tabindex="-1"></idsk-error-summary>
<wje-input id="street" variant="standard" label="Ulica" required></wje-input>
```

```js
const street = document.querySelector('#street');
const errors = document.querySelector('idsk-error-summary');
errors.show(street.value.trim() ? [] : [[street, 'Zadajte ulicu.']]);
```

Some components declare their own defaults on the host. Set the button padding on `wje-button` and the accordion variables on `wje-accordion-item`. The WJ bundle stays unchanged. The theme uses public `::part()` selectors for details such as the focus target and card sizing. The IDSK elements manage their own shadow roots and use the public WJ APIs.

## What the token API covers

| Element | Result at a 1420 px viewport | Notes for reuse |
| --- | --- | --- |
| `wje-input` | 48 px height, 19 px value, 15 px horizontal padding, 3 px orange focus outline | Height follows line height and border width. Use the paired required symbol properties to move the asterisk to the label. |
| [`wje-textarea` with `counter`](https://lencys.github.io/wj-elements-idsk/pages/viacriadkove-pole.html) | 100 px minimum height, 16 px counter inside the bottom right corner | The wrapper resizes vertically. The text scrolls above the WJ counter. Below 730 px the minimum height is 110 px and the counter uses 14 px text. |
| `wje-button` | 48 px submit button with Source Sans 3 at 16 px, weight 700 and line height 24 px | Inline padding of 15 px gives the submit button a width of 164 px. |
| `wje-card` and `wje-card-content` | 2 px border, 10 px corners, 20 px content padding, no shadow | Set the host and its `::part(native)` to 100% height to align the signposts. |
| `wje-accordion-item` | Border, background and content color follow the theme | The headline part sets padding and the slotted heading supplies typography. |
| `wje-menu` and `wje-menu-item` | The panel opens 5 px below the trigger. The 25 px chevron rotates upwards. | Set `--wje-menu-margin-top: 5px` on the nested menu. The gap stays inside the popup so the pointer can reach the links. Hover adds a 5 px grey outer shadow. The 3 px orange focus outline starts 2 px outside the trigger. Both are visible when the menu opens under the pointer. The submenu has a blue inset focus outline. |
| `wje-radio-group` and `wje-radio` | 40 px radio buttons, 2 px unselected border and a 24 px bold heading | The theme draws a 20 px center dot on desktop and a 10 px dot on mobile. |
| [`wje-select`](https://lencys.github.io/wj-elements-idsk/pages/vyber.html) | 48 px field with 19 px text | Set `--wje-select-font-size` to `var(--wje-font-size)` to scale the value and placeholder to 16 px on mobile. Required fields use the `status-icon` slot for an error icon beside the arrow. |
| `wje-checkbox` | 40 px checkbox | The checkbox shrinks to 24 px below 768 px. |
| [`wje-file-upload`](https://lencys.github.io/wj-elements-idsk/pages/subory.html) | File picker with an icon and label | The `button` slot supplies the content. Style keyboard focus with `::part(upload-button-native):focus-visible`. At the file limit, `disabled` blocks new selections and drops until you remove a file. |
| [`wje-tab-group`](https://lencys.github.io/wj-elements-idsk/pages/zalozky.html) | Tabs for municipal services | When space runs out, the `more-trigger` slot displays **Ďalšie** and a down arrow on the menu button. |
| [`wje-pagination`](https://lencys.github.io/wj-elements-idsk/pages/strankovanie.html) | Left and right arrows with two page numbers on each side of the current page | Use `previous-icon` and `next-icon` for the arrows. The template reduces `sibling-count` from 2 to 1 on mobile and keeps the first and last pages visible. |

The [report list](pages/podnety.html) includes five sample records and a template for new entries. The inline filters operate on both. The page creates a local download link for each attachment.

The header labels the demo. Long breadcrumbs wrap on mobile. The examples share one back-to-top button, one feedback bar and one footer.

## Checking component changes

The optional [browser tests](tests/components.test.cjs) verify all eight WJ subclasses, their shadow roots, the stepper links, notification icon and footer layout. With Node.js, Playwright and its Chromium and WebKit browsers installed, run `node --test tests/components.test.cjs`. The tests use the same jsDelivr assets as the demo.

## Credits

The header and footer share the same state emblem from the [IDSK 3.2.0 Figma Community file](https://www.figma.com/community/file/1715011944034601606/idsk-3-2-0), section 1.01. The code license excludes this emblem. Use your own identity when adapting this example.

The [WJ Elements](https://github.com/lencys/wj-elements) runtime is [MIT licensed](assets/WJ-Elements-LICENSE.txt). [Source Sans 3](https://fontsource.org/fonts/source-sans-3) comes from Fontsource Variable 5.3.2, with [SIL Open Font License 1.1](assets/Source-Sans-3-OFL.txt). The main illustration was generated for this example with AI. The two SVG landscapes were drawn for the portal template. The demo code is available under the [MIT license](LICENSE).
