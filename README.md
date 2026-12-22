# WJ Elements with an IDSK 3.2.0 theme

[**Live demo**](https://lencys.github.io/wj-elements-idsk/) · [Download ZIP](https://github.com/lencys/wj-elements-idsk/archive/refs/heads/main.zip) · [Theme CSS](light.css) · [Mobile screenshot](docs/phone.png)

Explore eight services in Lipový Brod, a fictional Slovak town. [Report a broken streetlight](https://lencys.github.io/wj-elements-idsk/#podnet) with a sample photo, then find your report in the list.

## Explore IDSK in the town navigation

Open **Ukážky IDSK → Všetky ukážky**. [Search the catalogue](https://lencys.github.io/wj-elements-idsk/#katalog) by a Slovak name or a number from the Figma library, such as `1.12`. The 58 numbered entries cover [32 components](https://lencys.github.io/wj-elements-idsk/#komponenty), [16 patterns](https://lencys.github.io/wj-elements-idsk/#vzory) and [10 templates](https://lencys.github.io/wj-elements-idsk/#sablony). The examples adapt the designs to a fictional town and use WJ icons. Use the controls inside each example to explore its variants. The [review by page](docs/idsk.md) records the interactions tested and remaining differences from the design.

- Start with the [portal home page](https://lencys.github.io/wj-elements-idsk/#idsk-3-09), a [service detail](https://lencys.github.io/wj-elements-idsk/#matrika) or the [portal 404](https://lencys.github.io/wj-elements-idsk/#idsk-3-04) and [service 404](https://lencys.github.io/wj-elements-idsk/#idsk-3-04-sluzba).
- [Book a sample visit](https://lencys.github.io/wj-elements-idsk/#idsk-3-06). Try the empty second step, then go back and select **Prídem so sprievodom**. Edit the summary, download your sample attachment or start again. Data stays in memory. Refresh to clear it.
- Open the [service header](https://lencys.github.io/wj-elements-idsk/#idsk-1-01) to change the language of its information bar, show a profile and open the drawer. Try [button sizes](https://lencys.github.io/wj-elements-idsk/#idsk-1-03) and [multiple attachments](https://lencys.github.io/wj-elements-idsk/#idsk-1-11).
- Try [linked errors](https://lencys.github.io/wj-elements-idsk/#idsk-1-10), [four notifications](https://lencys.github.io/wj-elements-idsk/#idsk-1-14), [accordion controls](https://lencys.github.io/wj-elements-idsk/#idsk-2-09) and [an editable data panel](https://lencys.github.io/wj-elements-idsk/#idsk-1-19). The [cookie settings](https://lencys.github.io/wj-elements-idsk/#idsk-3-03) simulate consent without setting cookies or running analytics.

The separate notes below each example list its building blocks and link to related pages. The [comparison notes](docs/idsk.md) document remaining differences and the public APIs used. For the visual foundations, open [Štýly a ikony](https://lencys.github.io/wj-elements-idsk/#styly).

[![IDSK catalogue inside Lipový Brod](docs/catalog.png)](https://lencys.github.io/wj-elements-idsk/#katalog)

## Run it without a build step

Download and extract the ZIP, then open `index.html` in your browser. The page loads **WJ Elements 0.14.0** from jsDelivr, so you need an internet connection. You can edit the HTML and CSS and refresh the page directly.

This is an independent theming experiment based on selected patterns from [IDSK](https://idsk.gov.sk/) and the [3.2.0 Figma library](https://www.figma.com/community/file/1715011944034601606/idsk-3-2-0). It has no government affiliation and makes no claim of IDSK or accessibility compliance.

[![Directory of municipal services in Lipový Brod with the IDSK theme enabled](docs/idsk.png)](https://lencys.github.io/wj-elements-idsk/)

## Use a template without the catalogue notes

Remove this one line from [index.html](index.html) to drop the optional notes from every example. All of their spacing and the separator belong to this block.

```html
<aside id="example-notes" class="wrap" aria-label="Technické údaje ukážky" hidden></aside>
```

[Desktop 404](docs/404.png) · [Mobile 404](docs/404-mobile.png) · [Desktop 404 without notes](docs/404-clean.png)

[The information banner](examples/notification.js) uses an inline `wje-toast` with `open` and `duration="0"` so its recommendations stay visible. [The feedback bar](examples/feedback.js) combines WJ buttons and a text area. Try **Áno**, **Nie** or **Oznámte chybu**. The answers stay in this example. The shared [header](examples/header-bar.js) labels the fictional site and offers language choices for its information bar.

## Find a service

Type `rodny list` in the search box. **Matrika** matches the accented Slovak words. Select **Matrika** and follow **Späť na služby** to return to the result. **Zobraziť všetky služby** clears the search.

## Try the report form

1. Open **Podnety → Pridať podnet**. Give the issue a title, choose a category and add the location and a description. Leave a field empty to try the Slovak validation messages.
2. Select or drop one optional JPEG or PNG up to 5 MB. You can remove the file and choose another one.
3. Choose **Pridať do zoznamu**. Your report appears at the top of **Podnety pre mesto**. Try **Len moje podnety**, filter by status or search for `lavicka` in the sample records.
4. Reload to return to the five examples. Reports and attachments live only in the open page. The file picker uses `auto-process-files="false"` and the page never calls the upload method. There is no backend or browser storage for reports. Use sample data.

[Desktop form](docs/report.png) · [Mobile form](docs/mobile-report.png) · [Filtered list interface](docs/reports.png)

## How navigation works

The [IDSK 3.2.0 reference](https://www.npmjs.com/package/@id-sk/react/v/3.2.0) combines direct links and dropdowns in `WebsiteNavigation` and uses `HeaderDrawer` on small screens. This demo uses WJ Elements throughout the page. It does not load React or IDSK scripts.

The [desktop menu](docs/menu.png) uses `wje-menu variant="megamenu"`. Each dropdown is a `wje-menu-item` with a nested menu in the `submenu` slot. Each `wje-menu-item href` renders a native link. The menu handles arrow keys, Home, End, Enter, Space and Escape. The theme sets the chevron angles with `--wje-menu-item-submenu-rotation` and `--wje-menu-item-submenu-rotation-expanded`. At 760 px and below, the [mobile panel](docs/mobile-menu.png) opens a vertical `wje-menu` in a `wje-sliding-container`. It lists the destinations directly.

## How to reuse it

[HTML](index.html) contains the content and WJ components. Load the base stylesheet from WJ Elements first, then the local stylesheets in the order shown in the HTML. Keep the font files next to [fonts.css](assets/fonts.css) and set `<html data-theme="idsk">`.

- [light.css](light.css) adapts the WJ Elements 0.14.0 light theme. Edit colors, typography, spacing, responsive sizes and component defaults here. This local file replaces the CDN light theme.
- [styles.css](styles.css) applies these tokens to the document, headings, links and page layout.
- [element-controls.css](examples/element-controls.css) applies the same WJ button and field rules to the document and to the IDSK components that use them.
- [custom.css](custom.css) sets scoped tokens for WJ variants on the page. Each custom element loads its own layout and interaction styles inside its shadow root.

Open [Štýly a ikony](index.html#styly) to inspect the seven color scales, token values, samples and icons. [The guide](examples/styles.js) reads CSS values from the page and the relevant components. Resize the window to see the responsive values change.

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

/* examples/element-controls.css */
:is([data-theme="idsk"], :host) wje-button {
    --wje-font-size: var(--wje-font-size-medium);
    --wje-button-font-weight: var(--wje-font-weight-bold);
    --wje-button-line-height: 24px;
    --wje-padding-start: var(--wje-spacing-small);
    --wje-padding-end: var(--wje-spacing-small);
}
```

[JavaScript](page.js) handles local search, menu state and fragment navigation. [report.js](report.js) handles a draft and its attachment. [reports.js](reports.js) renders the list and manages the filters.

[The catalogue](examples/catalog.js) mounts one example at a time. Its plain scripts register examples for [controls](examples/controls.js), [other components](examples/components.js), [patterns](examples/patterns.js) and [templates](examples/templates.js). The corresponding CSS files sit next to the scripts. A fragment such as `#idsk-3-09` works from a ZIP and on GitHub Pages. Unknown fragments display a sample 404 view. A static host still determines the HTTP status.

### Using the IDSK elements

Load [idsk-elements.js](examples/idsk-elements.js) before the scripts for the [header bar](examples/header-bar.js), [feedback bar](examples/feedback.js), [notification banner](examples/notification.js) and [stepper](examples/stepper.js). It registers the error summary and title fields and resolves the local styles relative to the script URL. All six elements use open shadow roots and inherit the WJ tokens from the page.

Give `idsk-stepper` one link per step, ending with the summary. Set `current` to the step number, starting at 1. Add `expanded` to open the list. The component renders the WJ accordion, progress bar and step markers in its shadow root. The links keep their native navigation and click handlers.

```html
<idsk-stepper current="2" expanded>
    <a href="#idsk-3-06">Údaje o návšteve</a>
    <a href="#idsk-3-07">Sprievod na úrade</a>
    <a href="#idsk-3-08">Zhrnutie</a>
</idsk-stepper>
```

By default, earlier steps are marked complete. For a form that allows skipping steps, set the element's `completed` property to an array of booleans in step order, as in the [six-step example](examples/components.js).

Use the default slot of `idsk-notification-banner` for the heading, description and optional link or list. The component renders the persistent WJ toast and icon internally. Set `type` to `info`, `success`, `warning` or `error`.

```html
<idsk-notification-banner type="success">
    <h2>Rezerváciu sme prijali</h2>
    <p>Príďte päť minút pred termínom.</p>
    <a href="#kontakt">Kontakt na mestský úrad</a>
</idsk-notification-banner>
```

Open the feedback form with `showReport()`. Use `reset()` to restore the initial state or `reset({ focus: true })` to focus the first response.

Use `idsk-title-fields` with `position="pred"` or `position="za"` for repeatable [titles before or after a name](https://lencys.github.io/wj-elements-idsk/#idsk-3-02). Read its `value` array. The [error summary](https://lencys.github.io/wj-elements-idsk/#idsk-1-10) takes field and message pairs and moves focus back to the selected field.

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
| [`wje-textarea` with `counter`](https://lencys.github.io/wj-elements-idsk/#idsk-1-06) | 100 px minimum height, 16 px counter inside the bottom right corner | The wrapper resizes vertically. The text scrolls above the WJ counter. Below 730 px the minimum height is 110 px and the counter uses 14 px text. |
| `wje-button` | 48 px submit button with Source Sans 3 at 16 px, weight 700 and line height 24 px | Inline padding of 15 px gives the submit button a width of 164 px. |
| `wje-card` and `wje-card-content` | 2 px border, 10 px corners, 20 px content padding, no shadow | Set the host and its `::part(native)` to 100% height to align the signposts. |
| `wje-accordion-item` | Border, background and content color follow the theme | The headline part sets padding and the slotted heading supplies typography. |
| `wje-menu` and `wje-menu-item` | The panel opens 5 px below the trigger. The 25 px chevron rotates upwards. | Set `--wje-menu-margin-top: 5px` on the nested menu. The gap stays inside the popup so the pointer can reach the links. Hover adds a 5 px grey outer shadow. The 3 px orange focus outline starts 2 px outside the trigger. Both are visible when the menu opens under the pointer. The submenu has a blue inset focus outline. |
| `wje-radio-group` and `wje-radio` | 40 px radio buttons, 2 px unselected border and a 24 px bold heading | The theme draws a 20 px center dot on desktop and a 10 px dot on mobile. |
| [`wje-select`](https://lencys.github.io/wj-elements-idsk/#idsk-1-07) | 48 px field with 19 px text | Set `--wje-select-font-size` to `var(--wje-font-size)` to scale the value and placeholder to 16 px on mobile. Required fields use the `status-icon` slot for an error icon beside the arrow. |
| `wje-checkbox` | 40 px checkbox | The checkbox shrinks to 24 px below 768 px. |
| [`wje-file-upload`](https://lencys.github.io/wj-elements-idsk/#idsk-1-11) | File picker with an icon and label | The `button` slot supplies the content. Style keyboard focus with `::part(upload-button-native):focus-visible`. At the file limit, `disabled` blocks new selections and drops until you remove a file. |
| [`wje-tab-group`](https://lencys.github.io/wj-elements-idsk/#idsk-1-23) | Tabs for municipal services | When space runs out, the `more-trigger` slot displays **Ďalšie** and a down arrow on the menu button. |
| [`wje-pagination`](https://lencys.github.io/wj-elements-idsk/#idsk-1-29) | Left and right arrows with two page numbers on each side of the current page | Use `previous-icon` and `next-icon` for the arrows. The template reduces `sibling-count` from 2 to 1 on mobile and keeps the first and last pages visible. |

The report page keeps one form and one picker. After a successful submission, `form.reset()` restores the fields without replacing their DOM nodes. The reset listener also calls `removeFile(file)` for the pending attachment. The report retains the original File in memory for the download link.

The header labels the demo. Long breadcrumbs wrap on mobile. The examples share one back-to-top button, one feedback bar and one footer.

## Credits

The header and footer share the same state emblem from the [IDSK 3.2.0 Figma Community file](https://www.figma.com/community/file/1715011944034601606/idsk-3-2-0), section 1.01. The code license excludes this emblem. Use your own identity when adapting this example.

The [WJ Elements](https://github.com/lencys/wj-elements) runtime is [MIT licensed](assets/WJ-Elements-LICENSE.txt). [Source Sans 3](https://fontsource.org/fonts/source-sans-3) comes from Fontsource Variable 5.3.2, with [SIL Open Font License 1.1](assets/Source-Sans-3-OFL.txt). The main illustration was generated for this example with AI. The two SVG landscapes were drawn for the portal template. The demo code is available under the [MIT license](LICENSE).
