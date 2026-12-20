# WJ Elements with an IDSK 3.2.0 theme

[**Live demo**](https://lencys.github.io/wj-elements-idsk/) · [**Download ZIP**](https://github.com/lencys/wj-elements-idsk/archive/refs/heads/main.zip) · [Theme CSS](idsk.css) · [Mobile screenshot](docs/phone.png)

Explore eight municipal services in Lipový Brod, a fictional Slovak town. **Unzip and open `index.html`.** The page loads [WJ Elements](https://github.com/lencys/wj-elements) 0.12.0 from jsDelivr. You need internet access. There is no package installation, build step or local server.

This is an independent theming experiment based on selected patterns from [IDSK](https://idsk.gov.sk/) and the [3.2.0 Figma library](https://www.figma.com/community/file/1715011944034601606/idsk-3-2-0). It has no government affiliation and makes no claim of IDSK or accessibility compliance.

[![Directory of municipal services in Lipový Brod with the IDSK theme enabled](docs/idsk.png)](https://lencys.github.io/wj-elements-idsk/)

## Compare the same elements

1. Type `rodny list` in the search box. **Matrika** matches the accented Slovak words.
2. Switch **Téma IDSK 3.2.0** off and on. The field keeps your text and the result stays filtered. [View the base theme](docs/default.png).
3. Select **Matrika** and follow **Späť na služby** to return to the result. **Zobraziť všetky služby** clears the search. Direct links like [parking](https://lencys.github.io/wj-elements-idsk/#parkovanie) also work.

## How to reuse it

[HTML](index.html) contains the content and the WJ components. [Page CSS](page.css) defines the common layout. [Theme CSS](idsk.css) maps colors, spacing and typography to custom properties. It also styles the surrounding HTML headings, links and navigation. [JavaScript](page.js) handles local search, menu state and fragment navigation. The only theme change is the value of `data-theme` on the root element.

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
| `wje-input` | 40 px field, 2 px border, 5 px corners and 19 px label | Typed text stays at 14 px with 8 px horizontal padding. The field needs independent font, height and padding tokens. |
| `wje-button` | 40 px search button with Source Sans 3 at 16 px and a blue background | The label renders at weight 400. The design calls for 700 and a 24 px line height. |
| `wje-card` and `wje-card-content` | 2 px border, 10 px corners, 20 px content padding, no shadow | The internal panel has no fill-height option. Cards with longer copy can differ in height. |
| `wje-accordion-item` | Border, background and content color follow the theme | The headline color and spacing have internal rules that limit theming. |

The header uses demo identification instead of official branding. The mobile menu expands inline. The compact breadcrumbs and toggle need further keyboard and accessibility review. For example, axe reports nested interactive controls on the switch. Treat this as a starting point for design work.

## Credits

The [WJ Elements](https://github.com/lencys/wj-elements) runtime is [MIT licensed](assets/WJ-Elements-LICENSE.txt). [Source Sans 3](https://fontsource.org/fonts/source-sans-3) comes from Fontsource Variable 5.3.2, with [SIL Open Font License 1.1](assets/Source-Sans-3-OFL.txt). The illustration was generated for this example with AI. The demo code is available under the [MIT license](LICENSE).
